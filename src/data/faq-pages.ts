// Une seule source par page pour les questions affichées (FaqPage.astro) et le JSON-LD FAQPage.
// Une question n'apparaît que sur une page (scripts/check_seo_pages.mjs) ; celles de l'accueil sont dans faq-accueil.ts.
export interface QuestionPage {
  question: string;
  court: string;
  detail?: string;
  points?: { nom: string; texte: string }[];
  lien?: { href: string; texte: string };
  source?: { href: string; texte: string };
}

export const FAQ_PME: QuestionPage[] = [
  {
    question: "Comment se passe l'accompagnement\u00a0? La méthode APOCES",
    court: "Nous suivons une méthode en 4 étapes, APOCES\u00a0: Audit, POC (la preuve sur un cas réel), Évolution, Suivi. Chaque étape produit un résultat concret et se décide séparément. Vous ne vous engagez pas sur la suite avant d'avoir vu ce que la précédente apporte.",
    points: [
      { nom: "Audit", texte: "une demi-journée dans vos locaux, sur vos tâches, vos documents et vos usages actuels. Vous repartez avec un rapport de pistes classées." },
      { nom: "POC, la preuve", texte: "nous testons la piste retenue sur un vrai dossier de votre entreprise, pour vérifier ce que l'IA apporte avant d'investir." },
      { nom: "Évolution", texte: "nous déployons l'outil (par exemple un assistant sur vos documents, avec des accès selon les droits de chacun) et nous formons vos équipes." },
      { nom: "Suivi", texte: "chaque mois, nous surveillons, testons et mettons à jour, puis nous faisons le point avec vos équipes." },
    ],
    lien: { href: "/contact/", texte: "Réserver le diagnostic offert de 30\u00a0min" },
  },
  {
    question: "Combien de temps dure un diagnostic\u00a0?",
    court: "Le diagnostic offert dure 30\u00a0min, en visio ou par téléphone. Si vous voulez aller plus loin, l'audit, première étape de notre méthode APOCES, dure une demi-journée dans vos locaux. Il part de vos tâches et de vos documents, et se conclut par un rapport de pistes.",
    detail: "Les deux ne servent pas à la même chose. Le diagnostic de 30\u00a0min sert à voir s'il y a un sujet\u00a0: vos tâches récurrentes, vos documents, vos usages actuels. Il est offert et sans engagement. L'audit, sur devis, classe les pistes et choisit celle qui sera testée ensuite sur un vrai dossier (le POC). Vous gardez le rapport, et vous décidez de la suite, étape par étape.",
    lien: { href: "/contact/", texte: "Réserver le diagnostic" },
  },
  {
    question: "Faut-il des compétences en IA en interne\u00a0?",
    court: "Non, aucune. Les formations repartent de zéro et sont appliquées à votre métier. Chaque livrable est pensé pour être utilisé par vos équipes sans bagage technique.",
  },
  {
    question: "Mon entreprise n'est pas très numérisée\u00a0: est-ce trop tôt\u00a0?",
    court: "Non. Beaucoup de PME ont des documents dispersés entre un serveur, des messageries et des classeurs. C'est justement par là que nous commençons\u00a0: mettre les documents au propre. Une IA ne répond bien que si elle s'appuie sur des documents à jour et rangés.",
    detail: "Selon l'Insee, parmi les entreprises de 10 salariés ou plus qui n'utilisent pas l'IA, 71\u00a0% disent ne pas en voir l'utilité et 54\u00a0% évoquent un manque d'expertise. Partir d'un cas utile et se faire accompagner répond aux deux. Le niveau d'équipement compte moins que l'ordre des étapes\u00a0: inventaire des documents, tri des doublons et des versions périmées, une version de référence par document, des droits d'accès posés dès le départ. Ensuite seulement, l'assistant.",
    lien: { href: "/ia-privee/", texte: "Mettre vos documents au propre" },
    source: { href: "https://www.insee.fr/fr/statistiques/9025878", texte: "Insee Première n°\u00a02120, 21/07/2026" },
  },
  {
    question: "Combien de temps avant de voir un résultat\u00a0?",
    court: "Cela dépend du cas choisi, et nous ne promettons pas de délai avant de l'avoir vu. Nous commençons volontairement par un cas réel et limité\u00a0: une tâche, une équipe, des documents identifiés. Le résultat se juge sur ce cas, avec vos équipes, avant d'étendre.",
    detail: "Avant de démarrer, nous fixons avec vous ce que nous mesurerons\u00a0: le temps passé sur une tâche récurrente, le nombre de recherches de documents, la part de l'équipe qui utilise l'outil. Nous le relevons avant, puis après. Si le cas ne tient pas, vous le savez vite, et vous n'avez pas engagé le reste. C'est aussi pour cela que chaque étape se décide séparément.",
    lien: { href: "/accompagnement/", texte: "Ce que nous mesurons avec vous" },
  },
  {
    question: "L'IA est-elle rentable pour une PME\u00a0?",
    court: "Elle peut l'être sur des tâches précises et répétitives, pas en général. La bonne question est\u00a0: combien de temps votre équipe passe-t-elle chaque semaine sur cette tâche, et combien coûte l'outil qui la reprend en partie\u00a0? Nous faisons ce calcul avec vous, sur votre cas.",
    detail: "Un projet IA a des coûts visibles (mise en place, abonnements) et des coûts qu'on oublie (mise au propre des documents, formation, suivi). Nous les posons tous sur la table avant de commencer. Nous mesurons ensuite le temps réellement repris, avec vos chiffres, pas les nôtres. Et nous suivons chaque mois la facture des fournisseurs d'IA\u00a0: une consommation qui dérive se voit tôt.",
    lien: { href: "/offres/#suivi", texte: "Le suivi mensuel" },
  },
  {
    question: "ChatGPT, Copilot ou Mistral\u00a0: lequel choisir\u00a0?",
    court: "Il n'y a pas de meilleur outil en général. Le choix dépend de vos logiciels actuels, de la sensibilité de vos documents et de l'usage visé. Les outils grand public conviennent aux documents courants\u00a0; pour les documents internes ou sensibles, il faut une offre professionnelle ou une IA qui tourne chez vous.",
    detail: "Nous trions vos documents en trois familles\u00a0: courant, interne, très sensible. Pour chacune, nous choisissons où l'IA doit tourner\u00a0: un outil professionnel sous contrat, un hébergeur européen, ou un modèle installé sur votre propre matériel. Nous regardons aussi ce que vos logiciels intègrent déjà, pour éviter de payer deux fois. Vous gardez la main sur le choix\u00a0: nous expliquons les écarts, vous décidez.",
    lien: { href: "/ia-privee/", texte: "Choisir où tourne l'IA" },
  },
  {
    question: "Où sont traités mes documents\u00a0?",
    court: "Vos données restent sous votre contrôle, selon l'architecture retenue (sur vos serveurs, ou chez un hébergeur européen sous contrat). L'assistant ne consulte que les documents autorisés et cite ses sources. Information générale, pas un conseil juridique.",
  },
  {
    question: "Former ses salariés à l'IA est-il obligatoire\u00a0?",
    court: "Aucun stage n'est imposé, mais vous devez agir. Depuis le 2 février 2025, l'article 4 de l'AI Act demande aux entreprises qui utilisent l'IA de prendre des mesures pour que leurs équipes la maîtrisent. Aucun certificat n'est exigé\u00a0: vous pouvez garder une trace interne des formations. Les autorités nationales contrôlent depuis le 2 août 2026.",
    detail: "Le texte a été modifié mi-2026 (Digital Omnibus)\u00a0: l'obligation reste, mais aucun niveau précis n'est imposé. La formation dépend donc de vos usages\u00a0: un salarié qui rédige des mails avec un assistant n'a pas les mêmes besoins qu'un service qui trie des candidatures. Nous adaptons la formation à vos outils et à vos dossiers, et nous vous laissons une trace de ce qui a été fait. Information générale, pas un conseil juridique.",
    lien: { href: "/formations/", texte: "Nos formations" },
    source: { href: "https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers", texte: "Commission européenne, questions-réponses sur la maîtrise de l'IA, mise à jour du 26/11/2026" },
  },
  {
    question: "Faut-il une charte IA, et consulter le CSE\u00a0?",
    court: "Une charte d'usage n'est pas imposée par un texte, mais c'est le moyen le plus simple de dire ce qui est permis. Dans les entreprises d'au moins 50 salariés, l'introduction d'une nouvelle technologie relève en principe de la consultation du CSE.",
    detail: "Une charte utile tient sur deux pages\u00a0: les outils autorisés, les documents qu'on n'y met jamais, qui valide une réponse avant qu'elle parte chez un client, à qui signaler une erreur. Elle peut être annexée au règlement intérieur. Nous la rédigeons avec vous à partir de vos usages réels, puis nous la présentons à vos équipes. Pour le CSE, voyez avec votre conseil\u00a0: le texte de référence est l'article L2312-8 du Code du travail. Information générale, pas un conseil juridique.",
    lien: { href: "/accompagnement/", texte: "Notre accompagnement" },
  },
  {
    question: "Comment faire adopter l'IA par mes équipes\u00a0?",
    court: "En partant de leurs tâches, pas de l'outil. Une équipe adopte un outil qui lui épargne une recherche ou un brouillon dès la première semaine. Nous formons sur vos propres dossiers, puis nous faisons un point chaque mois pour voir qui s'en sert, et pourquoi les autres ne s'en servent pas.",
    detail: "Le sondage OpinionWay pour Cegid (2026) relève que 63\u00a0% des salariés de bureau interrogés en France disent que leur entreprise n'a mis en place aucune formation aux outils d'IA. La formation seule ne suffit pas non plus\u00a0: ce qui compte, c'est l'usage un mois plus tard. Le point mensuel sert à lever les blocages (un accès manquant, une réponse fausse non signalée, une règle mal comprise) et à ajuster l'outil.",
    lien: { href: "/offres/#suivi", texte: "Le suivi mensuel" },
    source: { href: "https://www.cegid.com/fr/wp-content/uploads/sites/7/2026/09/cegid-sondage-opinionway-ia-en-entreprise.pdf", texte: "OpinionWay pour Cegid, 500 salariés de bureau en France, 22/05 au 04/06/2026" },
  },
  {
    question: "Ça concerne quelles entreprises\u00a0?",
    court: "Toute PME avec salariés en Sarthe et dans les départements voisins\u00a0: artisans du BTP, commerces, professions libérales, santé, immobilier, restauration, transport… Si vous avez des tâches répétitives, nous pouvons les automatiser.",
  },
  {
    question: "Et si le résultat ne me convient pas\u00a0?",
    court: "Chaque étape se décide et se facture séparément. Après le diagnostic, vous repartez avec des pistes, sans engagement. Après l'audit, vous gardez le rapport\u00a0; après le POC, le prototype. Vous choisissez ou non la suite.",
  },
];

export const FAQ_TPE: QuestionPage[] = [
  {
    question: "Comment l'IA peut-elle aider un artisan\u00a0?",
    court: "Sur ce qui vous prend du temps le soir\u00a0: les devis, les relances, les appels manqués, les papiers. Un assistant peut répondre au téléphone et filtrer les demandes, un site peut prendre les rendez-vous, et vos anciens clients peuvent recevoir un message à votre nom au bon moment.",
    detail: "Dans le BTP, moins de 10\u00a0% des entreprises déclarent utiliser des outils d'IA, et 30\u00a0% des TPE du secteur se disent intéressées (Observatoire des métiers du BTP, 2026). Le plus simple est de commencer par un seul outil, sur le problème qui vous coûte le plus\u00a0: les appels perdus pendant les chantiers, les devis sans réponse ou les papiers. Vous validez chaque message avant qu'il parte.",
    lien: { href: "/nos-solutions/", texte: "Les outils pour artisans et indépendants" },
    source: { href: "https://www.metiers-btp.fr/wp-content/uploads/2026/02/2026.02.10-Constructys-CP-Etude-IA-VF.pdf", texte: "Observatoire des métiers du BTP, communiqué du 10/02/2026" },
  },
  {
    question: "Combien ça coûte pour un artisan ou un indépendant\u00a0?",
    court: "Pour les TPE, chaque outil a un prix affiché sur cette page, avec ou sans abonnement mensuel selon l'outil. Vous savez ce que vous payez avant de commencer. Le Challenge IA 5 jours et l'outil de sécurité des documents sont gratuits, et l'échange de 30\u00a0min est offert.",
    detail: "Nous avons choisi des prix clairs pour les TPE parce que vos besoins sont proches d'un artisan à l'autre\u00a0: un site, un standard, des relances, des comptes tenus. Pour une PME avec une équipe, c'est différent\u00a0: l'organisation et les documents varient trop, donc le prix est sur devis après le diagnostic. Si vous hésitez entre deux outils, l'échange de 30\u00a0min sert à choisir.",
    lien: { href: "#solutions", texte: "Voir les prix des outils" },
  },
  {
    question: "Peut-on faire ses devis et factures avec l'IA\u00a0?",
    court: "L'IA peut préparer un brouillon de devis à partir de vos notes ou d'une photo, et rédiger le message qui l'accompagne. La facture, elle, doit sortir de votre logiciel de facturation, avec sa numérotation et ses mentions obligatoires. L'IA prépare, vous vérifiez et vous envoyez.",
    detail: "Un outil de discussion grand public ne tient pas une numérotation de factures et peut se tromper sur un prix ou une quantité. Il ne remplace donc pas votre logiciel. Là où il aide vraiment\u00a0: reformuler un descriptif clair pour le client, préparer une relance pour un devis resté sans réponse, retrouver un ancien devis. Ne collez pas les coordonnées de vos clients dans un outil grand public sans savoir ce qu'il en fait. Information générale, pas un conseil juridique.",
    lien: { href: "/ressources/ia-devis-bat-professionnels/", texte: "Préparer un devis avec l'IA" },
  },
  {
    question: "Je n'ai pas le temps de me former\u00a0: c'est pour moi\u00a0?",
    court: "Oui, c'est même le point de départ. Nous installons l'outil avec vous, sur vos vrais chantiers ou vos vrais dossiers, et vous montrons l'essentiel en une séance. Pour aller plus loin à votre rythme, le Challenge IA 5 jours est gratuit.",
    detail: "Un outil qui demande une formation longue ne sera pas utilisé par quelqu'un qui finit ses devis à 19\u00a0h. Nous partons donc d'un seul usage, réglé pour vous\u00a0: un standard qui filtre les appels, un site qui prend les rendez-vous ou des relances prêtes à valider. Vous apprenez en vous en servant. Si un réglage ne vous convient pas, on le change.",
    lien: { href: "/challenge/", texte: "Le Challenge IA 5 jours" },
  },
];

export const FAQ_IA_PRIVEE: QuestionPage[] = [
  {
    question: "Peut-on mettre des données clients dans ChatGPT\u00a0?",
    court: "Pas sans précaution. Selon l'offre et les réglages, ce que vous saisissez dans un outil grand public peut être conservé ou servir à améliorer le service. Votre entreprise reste responsable des données de ses clients. Pour ces documents, mieux vaut un outil sous contrat ou une IA qui tourne chez vous.",
    detail: "Avant de confier un document à une IA, posez trois questions\u00a0: contient-il des données personnelles ou sensibles\u00a0? L'outil est-il couvert par un contrat avec votre entreprise\u00a0? Où sont traitées les données\u00a0? Notre outil gratuit de sécurité des documents vous aide à classer un document en quelques minutes. Pour un usage régulier, nous mettons en place un assistant sur vos documents\u00a0: vos données restent sous votre contrôle, selon l'architecture retenue. Information générale, pas un conseil juridique.",
    lien: { href: "/securite-ia/", texte: "Vérifier un document avant de le confier à l'IA" },
  },
  {
    question: "Faut-il une IA installée chez soi pour les documents sensibles\u00a0?",
    court: "Pas pour tout. Nous trions vos documents en trois familles\u00a0: courant, interne, très sensible. Le courant peut passer par un hébergeur européen sous contrat. Le très sensible peut rester sur un modèle installé sur votre propre matériel. Chaque document va là où son niveau de sensibilité le permet.",
    detail: "Un modèle installé chez vous demande du matériel et de l'entretien\u00a0; il est souvent moins puissant qu'un service hébergé. L'installer pour tout serait coûteux et inutile. À l'inverse, envoyer des fiches de paie à un service grand public est un risque. Le tri par sensibilité permet de choisir au cas par cas, et de garder des droits d'accès\u00a0: chacun ne consulte que les documents qui lui sont ouverts.",
    lien: { href: "#mission", texte: "La mission IA privée en 4 étapes" },
  },
  {
    question: "Et si l'IA se trompe\u00a0?",
    court: "Elle peut se tromper, et parfois avec assurance. C'est pour cela que notre assistant cite ses sources\u00a0: chaque réponse renvoie au document d'origine, que vous ouvrez pour vérifier. Un bouton permet de signaler une erreur, et nous corrigeons la cause lors du suivi.",
    detail: "Une IA générale répond à partir de ce qu'elle a appris ailleurs. Un assistant sur vos documents répond à partir de votre base\u00a0: une base propre limite donc les erreurs, une base pleine de versions périmées les multiplie. Nous gardons une validation humaine pour tout ce qui part chez un client ou engage l'entreprise. Et l'historique des questions montre où l'assistant hésite.",
    lien: { href: "/offres/#suivi", texte: "Le suivi mensuel" },
  },
  {
    question: "Quels documents peut-on confier à l'assistant\u00a0?",
    court: "Ceux qui servent au quotidien\u00a0: procédures, fiches techniques, modèles de devis, contrats types, réponses aux questions fréquentes des clients. Nous commençons par un périmètre réduit et utile, puis nous l'élargissons. Les documents très sensibles restent à part, selon l'architecture retenue.",
    detail: "Avant l'import, chaque document passe par un tri\u00a0: garder, corriger ou écarter. Les doublons et les brouillons sont retirés, chaque document a une version de référence et un responsable qui valide son lot. Les droits d'accès sont posés dès le départ\u00a0: un salarié de l'atelier ne voit pas les documents de la comptabilité. C'est ce travail préalable qui rend l'assistant fiable.",
    lien: { href: "/contact/", texte: "Réserver le diagnostic" },
  },
];

export const FAQ_OFFRES: QuestionPage[] = [
  {
    question: "Peut-on automatiser les relances de devis\u00a0?",
    court: "Oui, en partie. Nous repérons dans votre historique les devis restés sans réponse et les clients qui ne sont pas revenus, puis nous préparons pour chacun un message adapté\u00a0: le chantier, le devis, le bon moment. Vous validez avant l'envoi, et vous voyez qui répond.",
    detail: "Ce qui s'automatise\u00a0: le repérage des devis en attente, le rappel au bon moment, le brouillon du message. Ce qui reste à vous\u00a0: le choix d'envoyer, le ton, la suite à donner. Nous ne promettons pas de chiffre d'affaires\u00a0: nous vous donnons une liste de relances prêtes à partir et la vue de qui répond, pour décider. Sur devis, après un diagnostic offert de 30\u00a0min.",
    lien: { href: "/contact/", texte: "Parler de mes devis en attente" },
  },
  {
    question: "A-t-on le droit de relancer d'anciens clients par e-mail\u00a0?",
    court: "Souvent oui, mais les règles changent selon que le client est un particulier ou une entreprise, et selon ce que vous lui proposez. Avant tout envoi, nous vérifions avec vous la base légale de chaque relance. Chaque message permet de s'opposer à la suite.",
    detail: "Relancer un devis que le client vous a demandé n'est pas la même chose qu'écrire à un ancien client pour lui proposer autre chose. Pour un particulier, l'envoi d'une offre commerciale par e-mail suppose en principe son accord, avec des exceptions pour des produits ou services analogues à ce qu'il a déjà acheté. Nous trions votre fichier en conséquence, et nous n'utilisons pas une liste dont la base légale n'est pas claire. Information générale, pas un conseil juridique.",
    lien: { href: "#relances", texte: "L'offre relances" },
    source: { href: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", texte: "RGPD (UE) 2016/679, art. 6 et 21" },
  },
  {
    question: "Une IA mise en place, ça s'entretient\u00a0?",
    court: "Oui. Les modèles changent, les tarifs des fournisseurs aussi, et vos documents vieillissent. Sans suivi, un assistant ou une automatisation peut se dégrader sans que personne ne le voie. Le suivi mensuel sert à surveiller, tester, mettre à jour et faire le point avec vos équipes.",
    detail: "Chaque mois, nous vérifions que vos automatisations tournent, nous testons les réponses de vos assistants sur des questions connues, nous suivons la facture des fournisseurs d'IA et nous mettons à jour les modèles sans casser vos processus. Le point avec vos équipes sert à lever les blocages et à mesurer l'usage réel. Le suivi vaut aussi pour des outils que nous n'avons pas installés. Sur devis, après un diagnostic offert de 30\u00a0min.",
    lien: { href: "/contact/", texte: "Parler du suivi" },
  },
];

export const faqPageLd = (faq: QuestionPage[]) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: [q.court, q.detail, ...(q.points ?? []).map((p) => `${p.nom}\u00a0: ${p.texte}`)].filter(Boolean).join(' '),
    },
  })),
});
