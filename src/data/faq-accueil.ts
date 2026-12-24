// Commune affichée dans la FAQ : à changer ici seulement.
export const LIEU = 'en Sarthe';

// Une seule source pour l'accordéon de l'accueil et le JSON-LD FAQPage.
export const FAQ_ACCUEIL: { question: string; reponse: string }[] = [
  {
    question: "Par où commencer avec l'IA dans une PME\u00a0?",
    reponse: "Commencez par une tâche, pas par un outil. Choisissez ce qui revient chaque semaine et prend du temps à votre équipe\u00a0: chercher un document, répondre aux mêmes questions, relancer un devis. On vérifie sur ce cas réel ce que l'IA apporte, avant d'aller plus loin.",
  },
  {
    question: "L'IA va-t-elle remplacer mes salariés\u00a0?",
    reponse: "Dans une PME, l'IA reprend surtout des morceaux de tâches\u00a0: retrouver une information, préparer un brouillon, trier des demandes. La décision, la relation client et le savoir-faire restent à vos équipes. Notre travail est de les former et de leur donner un outil qu'elles utilisent vraiment.",
  },
  {
    question: "Combien coûte l'IA pour une PME\u00a0?",
    reponse: "Le diagnostic de 30\u00a0min est offert. Nos offres pour les PME sont ensuite sur devis, selon votre situation. Pour les artisans et indépendants, les outils ont des prix affichés sur la page TPE. Le Challenge IA 5 jours et l'outil de sécurité des documents sont gratuits.",
  },
  {
    question: "Mes salariés utilisent ChatGPT sans me le dire\u00a0: que faire\u00a0?",
    reponse: "Ne pas interdire, encadrer. Mieux vaut offrir un outil sûr, des règles simples et une formation courte.",
  },
  {
    question: "Qu'est-ce que l'AI Act change pour ma PME\u00a0?",
    reponse: "L'AI Act est le règlement européen sur l'IA. Depuis le 2\u00a0février 2025, l'entreprise doit prendre des mesures pour que les personnes qui utilisent l'IA la maîtrisent suffisamment. Depuis le 2\u00a0août 2026, il faut indiquer qu'on parle à une IA. Les usages à haut risque, comme le tri de CV ou l'évaluation des salariés, sont concernés à partir du 2\u00a0décembre 2027. Nous vous aidons à faire le point sur vos usages. Information générale, pas un conseil juridique.",
  },
  {
    question: "Où êtes-vous basés, et intervenez-vous au Mans\u00a0?",
    reponse: `Alliance Digitale est l'entreprise de David Ollivier, basée ${LIEU}. Nous accompagnons les PME, artisans et indépendants du Mans, de toute la Sarthe et des départements voisins. Nous venons dans vos locaux pour l'audit, la mise en place et la formation. Le diagnostic de 30\u00a0min se fait en visio ou par téléphone.`,
  },
];

export const faqJsonLd = {
  '@type': 'FAQPage',
  mainEntity: FAQ_ACCUEIL.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: { '@type': 'Answer', text: q.reponse },
  })),
};
