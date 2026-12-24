// Zone d'intervention (décision de David du 20/12/2026) : la Sarthe et ses départements voisins. À garder identique sur la fiche Google.
export const DEPARTEMENTS = ['Sarthe', 'Orne', 'Eure-et-Loir', 'Loir-et-Cher', 'Indre-et-Loire', 'Maine-et-Loire', 'Mayenne'];

export const AREA_SERVED = DEPARTEMENTS.map((name) => ({ '@type': 'AdministrativeArea', name }));
