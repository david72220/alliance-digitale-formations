// Logique de la fonction Vercel api/contact : valide le parcours « on vous rappelle » et le relaie vers n8n.
// Aucune donnée personnelle ni le jeton ne doivent apparaître dans les journaux.

// Sans JavaScript, un caractère accentué pèse 6 octets (%C3%A9) : 1000 caractères dépassent 4 Ko.
const TAILLE_MAX = 10240;
const MESSAGE_MAX = 1000;
const DUREE_MIN_MS = 3000;
const LIMITE = { envois: 5, fenetreMs: 10 * 60 * 1000, ipsMax: 1000 };
const ORIGINES_PROD = ['https://www.alliance-digitale.fr', 'https://alliance-digitale.fr'];

const compteurs = new Map();
export function viderCompteurs() { compteurs.clear(); }

function limiteAtteinte(ip, maintenant) {
  const recents = (compteurs.get(ip) || []).filter((t) => maintenant - t < LIMITE.fenetreMs);
  if (recents.length >= LIMITE.envois) { compteurs.set(ip, recents); return true; }
  recents.push(maintenant);
  if (!compteurs.has(ip) && compteurs.size >= LIMITE.ipsMax) compteurs.delete(compteurs.keys().next().value);
  compteurs.set(ip, recents);
  return false;
}

const json = (statut, corps, entetes = {}) => new Response(JSON.stringify(corps), {
  status: statut,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...entetes },
});

function originesPermises(env) {
  const liste = [...ORIGINES_PROD];
  for (const v of [env.VERCEL_URL, env.VERCEL_BRANCH_URL]) if (v) liste.push(`https://${v}`);
  return liste;
}

const CONTROLE = /[\u0000-\u001f\u007f]/;
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;

function lireContact(brut) {
  if (typeof brut !== 'string') return null;
  const v = brut.trim();
  if (!v || v.length > 120 || CONTROLE.test(v)) return null;
  if (EMAIL.test(v)) return { contact: v.toLowerCase(), type_contact: 'email' };
  const chiffres = v.replace(/[\s.\-()]/g, '');
  if (/^(?:\+33|0033)[1-9]\d{8}$/.test(chiffres)) return { contact: `0${chiffres.slice(-9)}`, type_contact: 'telephone' };
  if (/^0[1-9]\d{8}$/.test(chiffres)) return { contact: chiffres, type_contact: 'telephone' };
  return null;
}

function valider(d) {
  if (!d || typeof d !== 'object') return { erreur: 'corps' };
  if (typeof d.site_web === 'string' && d.site_web.trim() !== '') return { erreur: 'refus' };
  if (d.duree_ms !== undefined && d.duree_ms !== '') {
    const duree = Number(d.duree_ms);
    if (!Number.isFinite(duree) || duree < DUREE_MIN_MS) return { erreur: 'refus' };
  }
  if (!['pme', 'tpe', 'autre'].includes(d.taille)) return { erreur: 'taille' };
  if (!['oui', 'info'].includes(d.accompagnement)) return { erreur: 'accompagnement' };
  const joignable = lireContact(d.contact);
  if (!joignable) return { erreur: 'contact' };
  let message = '';
  if (d.message !== undefined && d.message !== null) {
    if (typeof d.message !== 'string') return { erreur: 'message' };
    message = d.message.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '').trim();
    if (message.length > MESSAGE_MAX) return { erreur: 'message' };
  }
  return { donnees: { taille: d.taille, accompagnement: d.accompagnement, ...joignable, message } };
}

async function lireCorps(requete, type) {
  const texte = await requete.text();
  if (new TextEncoder().encode(texte).length > TAILLE_MAX) return { tropGros: true };
  if (type.startsWith('application/json')) {
    try { return { donnees: JSON.parse(texte) }; } catch { return { donnees: null }; }
  }
  if (type.startsWith('application/x-www-form-urlencoded')) return { donnees: Object.fromEntries(new URLSearchParams(texte)) };
  return { donnees: null };
}

export async function traiterContact(requete, { env = process.env, fetch: relayer = fetch } = {}) {
  if (requete.method !== 'POST') return json(405, { ok: false }, { allow: 'POST' });

  const origine = requete.headers.get('origin');
  if (!origine || !originesPermises(env).includes(origine)) return json(403, { ok: false });

  const longueur = Number(requete.headers.get('content-length') || 0);
  if (longueur > TAILLE_MAX) return json(413, { ok: false });

  const type = (requete.headers.get('content-type') || '').toLowerCase();
  const formulaire = type.startsWith('application/x-www-form-urlencoded');
  const lu = await lireCorps(requete, type);
  if (lu.tropGros) return json(413, { ok: false });

  const { erreur, donnees } = valider(lu.donnees);
  if (erreur) return json(400, { ok: false, champ: erreur === 'refus' || erreur === 'corps' ? undefined : erreur });

  const ip = (requete.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'inconnue';
  if (limiteAtteinte(ip, Date.now())) return json(429, { ok: false }, { 'retry-after': '600' });

  if (!env.N8N_CONTACT_URL || !env.N8N_CONTACT_TOKEN) {
    console.error('contact : configuration absente');
    return json(503, { ok: false });
  }

  try {
    const reponse = await relayer(env.N8N_CONTACT_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-alliance-token': env.N8N_CONTACT_TOKEN },
      body: JSON.stringify({ ...donnees, recu_le: new Date().toISOString(), environnement: env.VERCEL_ENV || 'local' }),
      signal: AbortSignal.timeout(8000),
    });
    // n8n répond 200 quand le workflow plante ; seul le 202 de « Répondre 202 » prouve que le mail est parti.
    if (reponse.status !== 202) {
      console.error(`contact : relais refusé (${reponse.status})`);
      return json(502, { ok: false });
    }
  } catch (e) {
    console.error(`contact : relais en échec (${e?.name || 'erreur'})`);
    return json(502, { ok: false });
  }

  if (formulaire) return new Response(null, { status: 303, headers: { location: '/contact/merci/', 'cache-control': 'no-store' } });
  return json(202, { ok: true });
}
