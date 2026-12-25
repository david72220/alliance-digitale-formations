import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { traiterContact, viderCompteurs } from '../src/lib/contact-serveur.mjs';

const ORIGINE = 'https://www.alliance-digitale.fr';
const ENV = {
  N8N_CONTACT_URL: 'https://n8n.example.test/webhook/contact',
  N8N_CONTACT_TOKEN: 'jeton-de-test',
  VERCEL_ENV: 'preview',
  VERCEL_BRANCH_URL: 'alliance-digitale-formations-git-feat-x-david72220.vercel.app',
};
const VALIDE = { taille: 'pme', accompagnement: 'oui', contact: 'jeanne.test@example.com', message: 'Rappel le matin.', duree_ms: '9000' };

function requete(corps, { methode = 'POST', origine = ORIGINE, type = 'application/json', ip = '203.0.113.1' } = {}) {
  const headers = { 'content-type': type, 'x-forwarded-for': ip };
  if (origine) headers.origin = origine;
  const body = methode === 'POST' ? (typeof corps === 'string' ? corps : JSON.stringify(corps)) : undefined;
  return new Request('https://www.alliance-digitale.fr/api/contact/', { method: methode, headers, body });
}

function relaisFactice(statut = 202) {
  const appels = [];
  const fn = async (url, init) => { appels.push({ url, init }); return new Response('{}', { status: statut }); };
  return { fn, appels };
}

const options = (relais, extra = {}) => ({ env: ENV, fetch: relais.fn, ...extra });

let journal;
beforeEach(() => {
  viderCompteurs();
  journal = [];
  console.error = (...a) => journal.push(a.join(' '));
  console.log = (...a) => journal.push(a.join(' '));
  console.warn = (...a) => journal.push(a.join(' '));
});

test('GET refusé en 405 avec Allow: POST', async () => {
  const r = await traiterContact(requete(null, { methode: 'GET' }), options(relaisFactice()));
  assert.equal(r.status, 405);
  assert.equal(r.headers.get('allow'), 'POST');
});

test('Origin étrangère refusée en 403, sans relais', async () => {
  const relais = relaisFactice();
  const r = await traiterContact(requete(VALIDE, { origine: 'https://pirate.example' }), options(relais));
  assert.equal(r.status, 403);
  assert.equal(relais.appels.length, 0);
});

test("Origin de la preview de la branche acceptée", async () => {
  const relais = relaisFactice();
  const r = await traiterContact(requete(VALIDE, { origine: `https://${ENV.VERCEL_BRANCH_URL}` }), options(relais));
  assert.equal(r.status, 202);
});

test('corps invalide refusé en 400', async () => {
  for (const corps of [
    '{pas du json',
    { ...VALIDE, taille: 'grande' },
    { ...VALIDE, accompagnement: 'peut-être' },
    { ...VALIDE, contact: 'ni mail ni téléphone' },
    { ...VALIDE, contact: '' },
    { ...VALIDE, message: 'x'.repeat(1001) },
  ]) {
    const relais = relaisFactice();
    const r = await traiterContact(requete(corps), options(relais));
    assert.equal(r.status, 400, JSON.stringify(corps).slice(0, 60));
    assert.equal(relais.appels.length, 0);
  }
});

test('corps de plus de 10 Ko refusé en 413', async () => {
  const r = await traiterContact(requete({ ...VALIDE, bourrage: 'x'.repeat(11000) }), options(relaisFactice()));
  assert.equal(r.status, 413);
});

test('taille « autre » acceptée et relayée', async () => {
  const relais = relaisFactice();
  const r = await traiterContact(requete({ ...VALIDE, taille: 'autre' }), options(relais));
  assert.equal(r.status, 202);
  assert.equal(JSON.parse(relais.appels[0].init.body).taille, 'autre');
});

test('message facultatif : absent ou vide accepté', async () => {
  const { message: _absent, ...sans } = VALIDE;
  for (const corps of [sans, { ...VALIDE, message: '' }, { ...VALIDE, message: '  \n ' }]) {
    const relais = relaisFactice();
    const r = await traiterContact(requete(corps), options(relais));
    assert.equal(r.status, 202);
    assert.equal(JSON.parse(relais.appels[0].init.body).message, '');
  }
});

test('message de 1000 caractères accentués accepté sans JS (urlencoded)', async () => {
  const relais = relaisFactice();
  const corps = new URLSearchParams({ taille: 'autre', accompagnement: 'info', message: 'é'.repeat(1000), contact: '06 12 34 56 78' }).toString();
  const r = await traiterContact(requete(corps, { type: 'application/x-www-form-urlencoded' }), options(relais));
  assert.equal(r.status, 303);
  assert.equal(JSON.parse(relais.appels[0].init.body).message.length, 1000);
});

test('pot de miel rempli : 400, sans relais', async () => {
  const relais = relaisFactice();
  const r = await traiterContact(requete({ ...VALIDE, site_web: 'http://spam.example' }), options(relais));
  assert.equal(r.status, 400);
  assert.equal(relais.appels.length, 0);
});

test('envoi trop rapide (moins de 3 s après affichage) : 400', async () => {
  const relais = relaisFactice();
  const r = await traiterContact(requete({ ...VALIDE, duree_ms: '1000' }), options(relais));
  assert.equal(r.status, 400);
  assert.equal(relais.appels.length, 0);
});

test('envoi valide : 202 et relais vers n8n avec le jeton en en-tête', async () => {
  const relais = relaisFactice();
  const r = await traiterContact(requete(VALIDE), options(relais));
  assert.equal(r.status, 202);
  assert.equal(relais.appels.length, 1);
  const { url, init } = relais.appels[0];
  assert.equal(url, ENV.N8N_CONTACT_URL);
  assert.equal(init.method, 'POST');
  assert.equal(init.headers['x-alliance-token'], ENV.N8N_CONTACT_TOKEN);
  const envoye = JSON.parse(init.body);
  assert.deepEqual(
    { taille: envoye.taille, accompagnement: envoye.accompagnement, contact: envoye.contact, type_contact: envoye.type_contact, message: envoye.message },
    { taille: 'pme', accompagnement: 'oui', contact: 'jeanne.test@example.com', type_contact: 'email', message: 'Rappel le matin.' },
  );
  assert.equal(envoye.site_web, undefined);
});

test('téléphone français accepté et normalisé', async () => {
  const relais = relaisFactice();
  const r = await traiterContact(requete({ ...VALIDE, contact: '06 12.34-56 78' }), options(relais));
  assert.equal(r.status, 202);
  const envoye = JSON.parse(relais.appels[0].init.body);
  assert.equal(envoye.contact, '0612345678');
  assert.equal(envoye.type_contact, 'telephone');
});

test('formulaire sans JS (urlencoded) : 303 vers la page de remerciement', async () => {
  const relais = relaisFactice();
  const corps = new URLSearchParams({ taille: 'tpe', accompagnement: 'info', contact: '+33 6 12 34 56 78' }).toString();
  const r = await traiterContact(requete(corps, { type: 'application/x-www-form-urlencoded' }), options(relais));
  assert.equal(r.status, 303);
  assert.equal(r.headers.get('location'), '/contact/merci/');
  assert.equal(relais.appels.length, 1);
});

test('caractères de contrôle et retours à la ligne retirés du contact', async () => {
  const relais = relaisFactice();
  await traiterContact(requete({ ...VALIDE, contact: 'jeanne.test@example.com\r\nBcc: x@y.z' }), options(relais));
  assert.equal(relais.appels.length, 0);
});

test('n8n en échec : 502, et aucune donnée personnelle dans les journaux', async () => {
  const relais = relaisFactice(500);
  const r = await traiterContact(requete(VALIDE), options(relais));
  assert.equal(r.status, 502);
  const tout = journal.join('\n');
  assert.ok(!tout.includes('jeanne.test'), 'e-mail dans les journaux');
  assert.ok(!tout.includes('Rappel le matin'), 'message dans les journaux');
  assert.ok(!tout.includes(ENV.N8N_CONTACT_TOKEN), 'jeton dans les journaux');
});

test('n8n répond 200 (erreur du workflow, mail non parti) : 502', async () => {
  const r = await traiterContact(requete(VALIDE), options(relaisFactice(200)));
  assert.equal(r.status, 502);
});

test('configuration absente : 503 sans relais', async () => {
  const relais = relaisFactice();
  const r = await traiterContact(requete(VALIDE), options(relais, { env: { VERCEL_ENV: 'production' } }));
  assert.equal(r.status, 503);
  assert.equal(relais.appels.length, 0);
});

test('plus de 5 envois en 10 min depuis la même IP : 429', async () => {
  const relais = relaisFactice();
  const statuts = [];
  for (let i = 0; i < 6; i++) statuts.push((await traiterContact(requete(VALIDE, { ip: '198.51.100.7' }), options(relais))).status);
  assert.deepEqual(statuts, [202, 202, 202, 202, 202, 429]);
});
