export type Category = 'Santé' | 'Technologie' | 'Économie' | 'Politique' | 'Environnement' | 'Sécurité'
export type Importance = 'Mondiale' | 'Internationale' | 'Nationale' | 'En dessous de nationale'

export type GeoEvent = {
  id: string
  title: string
  place: string
  continent: 'Amérique du Nord' | 'Amérique centrale' | 'Amérique du Sud'
  country: string
  category: Category
  importance: Importance
  lat: number
  lng: number
  date: string
  summary: string
  impact: string
}

export type User = 
{
  id : string
  password : string
}

export const CATEGORIES: Category[] = ['Santé', 'Technologie', 'Économie', 'Politique', 'Environnement', 'Sécurité']
export const IMPORTANCES: Importance[] = ['Mondiale', 'Internationale', 'Nationale', 'En dessous de nationale']
export const ZONES: { continent: GeoEvent['continent']; countries: string[] }[] = [
  { continent: 'Amérique du Nord', countries: ['États-Unis', 'Canada'] },
  { continent: 'Amérique centrale', countries: ['Mexique', 'Haïti', 'Salvador'] },
  { continent: 'Amérique du Sud', countries: ['Brésil', 'Venezuela', 'Colombie', 'Bolivie', 'Argentine'] },
]

export const EVENTS: Record<number, GeoEvent[]> = {
  2006: [
    {
      id: '06a', title: 'Naissance de Twitter', place: 'San Francisco', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 37.7749, lng: -122.4194, date: '21 mars 2006',
      summary: "Un service de micro-messages de 140 caractères est lancé. Il deviendra en une décennie l'arène centrale du débat public mondial — et l'un de ses principaux outils de manipulation.",
      impact: 'Accélération de la circulation de l’information et de la désinformation.',
    },
    {
      id: '06b', title: 'Guerre contre les cartels', place: 'Michoacán', continent: 'Amérique centrale', country: 'Mexique',
      category: 'Sécurité', importance: 'Nationale', lat: 19.5665, lng: -101.7068, date: '11 décembre 2006',
      summary: "Le président Calderón déploie l'armée contre les narcotrafiquants. Le conflit fera plus de 300 000 morts et disparus dans les années suivantes.",
      impact: 'Militarisation durable de la sécurité intérieure.',
    },
    {
      id: '06c', title: 'Nationalisation des hydrocarbures', place: 'La Paz', continent: 'Amérique du Sud', country: 'Bolivie',
      category: 'Économie', importance: 'Internationale', lat: -16.5, lng: -68.15, date: '1er mai 2006',
      summary: "Evo Morales place les gisements de gaz sous contrôle de l'État. Les multinationales renégocient leurs contrats sous la pression militaire.",
      impact: 'Recomposition du rapport de force énergétique régional.',
    },
  ],
  2008: [
    {
      id: '08a', title: 'Faillite de Lehman Brothers', place: 'New York', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Économie', importance: 'Mondiale', lat: 40.7128, lng: -74.006, date: '15 septembre 2008',
      summary: "La quatrième banque d'investissement américaine s'effondre. La crise des subprimes devient une crise financière mondiale.",
      impact: 'Récession globale, plans de sauvetage publics massifs.',
    },
    {
      id: '08b', title: 'Émeutes de la faim', place: 'Port-au-Prince', continent: 'Amérique centrale', country: 'Haïti',
      category: 'Santé', importance: 'Nationale', lat: 18.5944, lng: -72.3074, date: 'avril 2008',
      summary: 'La flambée des prix alimentaires provoque des émeutes et la chute du gouvernement haïtien.',
      impact: 'Révélation de la dépendance alimentaire des pays du Sud.',
    },
  ],
  2010: [
    {
      id: '10a', title: 'Séisme dévastateur', place: 'Port-au-Prince', continent: 'Amérique centrale', country: 'Haïti',
      category: 'Santé', importance: 'Internationale', lat: 18.5944, lng: -72.3074, date: '12 janvier 2010',
      summary: "Un séisme de magnitude 7 ravage la capitale. Plus de 200 000 morts ; l'aide internationale se heurte au chaos logistique.",
      impact: 'Épidémie de choléra introduite par les forces de l’ONU.',
    },
    {
      id: '10b', title: 'Marée noire Deepwater Horizon', place: 'Golfe du Mexique', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Environnement', importance: 'Internationale', lat: 28.74, lng: -88.39, date: '20 avril 2010',
      summary: "L'explosion d'une plateforme pétrolière libère près de 780 millions de litres de brut pendant 87 jours.",
      impact: 'Pire catastrophe pétrolière de l’histoire américaine.',
    },
  ],
  2013: [
    {
      id: '13a', title: 'Révélations Snowden', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '6 juin 2013',
      summary: 'Un ancien sous-traitant de la NSA dévoile un système de surveillance de masse des communications mondiales.',
      impact: 'Fin de l’innocence numérique ; chiffrement généralisé.',
    },
    {
      id: '13b', title: 'Mort d’Hugo Chávez', place: 'Caracas', continent: 'Amérique du Sud', country: 'Venezuela',
      category: 'Politique', importance: 'Internationale', lat: 10.4806, lng: -66.9036, date: '5 mars 2013',
      summary: "Disparition du leader bolivarien. Son successeur hérite d'une économie pétrolière au bord de l'effondrement.",
      impact: 'Début de l’exode vénézuélien.',
    },
  ],
  2016: [
    {
      id: '16a', title: 'Épidémie de Zika', place: 'Recife', continent: 'Amérique du Sud', country: 'Brésil',
      category: 'Santé', importance: 'Mondiale', lat: -8.0476, lng: -34.8771, date: '1er février 2016',
      summary: "L'OMS déclare une urgence de santé publique de portée internationale face au virus transmis par les moustiques.",
      impact: 'Répétition générale des pandémies à venir.',
    },
    {
      id: '16b', title: 'Accord de paix avec les FARC', place: 'Bogotá', continent: 'Amérique du Sud', country: 'Colombie',
      category: 'Politique', importance: 'Nationale', lat: 4.711, lng: -74.0721, date: '24 novembre 2016',
      summary: 'Après 52 ans de conflit, la guérilla dépose les armes. Le texte avait été rejeté par référendum un mois plus tôt.',
      impact: 'Paix fragile, violences résiduelles persistantes.',
    },
    {
      id: '16c', title: 'Élection surprise', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Politique', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '8 novembre 2016',
      summary: "Une campagne dopée aux réseaux sociaux et au ciblage psychographique bouleverse les pronostics.",
      impact: 'Ère de la post-vérité.',
    },
  ],
  2020: [
    {
      id: '20a', title: 'Pandémie de COVID-19', place: 'New York', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Santé', importance: 'Mondiale', lat: 40.7128, lng: -74.006, date: 'mars 2020',
      summary: 'La ville devient l’épicentre mondial du virus. Des morgues réfrigérées sont installées dans les rues.',
      impact: 'Confinement de la moitié de l’humanité.',
    },
    {
      id: '20b', title: 'Mort de George Floyd', place: 'Minneapolis', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Sécurité', importance: 'Internationale', lat: 44.9778, lng: -93.265, date: '25 mai 2020',
      summary: 'Filmé par une passante, le meurtre d’un homme noir par un policier déclenche des manifestations sur tous les continents.',
      impact: 'Mouvement mondial contre les violences policières.',
    },
  ],
  2021: [
    {
      id: '21a', title: 'Assaut du Capitole', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Politique', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '6 janvier 2021',
      summary: 'Des milliers de partisans envahissent le Congrès pour empêcher la certification de l’élection présidentielle.',
      impact: 'La plus vieille démocratie moderne vacille.',
    },
    {
      id: '21b', title: 'Le Bitcoin, monnaie légale', place: 'San Salvador', continent: 'Amérique centrale', country: 'Salvador',
      category: 'Économie', importance: 'Internationale', lat: 13.6929, lng: -89.2182, date: '7 septembre 2021',
      summary: 'Premier pays au monde à adopter une cryptomonnaie comme monnaie officielle, sous l’impulsion d’un président autoritaire.',
      impact: 'Expérimentation monétaire à l’échelle d’un État.',
    },
  ],
  2023: [
    {
      id: '23a', title: 'Élection d’un « anarcho-capitaliste »', place: 'Buenos Aires', continent: 'Amérique du Sud', country: 'Argentine',
      category: 'Politique', importance: 'Internationale', lat: -34.6037, lng: -58.3816, date: '19 novembre 2023',
      summary: 'Javier Milei remporte la présidentielle en promettant de détruire l’État « à la tronçonneuse ».',
      impact: 'Thérapie de choc sur fond d’inflation à 200 %.',
    },
    {
      id: '23b', title: 'Sécheresse historique en Amazonie', place: 'Manaus', continent: 'Amérique du Sud', country: 'Brésil',
      category: 'Environnement', importance: 'Mondiale', lat: -3.119, lng: -60.0217, date: 'octobre 2023',
      summary: 'Le Rio Negro atteint son plus bas niveau en 120 ans. Les dauphins roses meurent dans des eaux à 39 °C.',
      impact: 'Le poumon de la planète approche du point de bascule.',
    },
  ],
}

export const CONNEXIONS: User[] =
[ 
  {id:"1234",password:"caca"},
  {id:"joe",password:"non"}
]


export const YEARS = Object.keys(EVENTS).map(Number).sort((a, b) => a - b)

export type Segment = { label: string; mult: number; jackpot?: boolean; quip: string }

export const SEGMENTS: Segment[] = [
  { label: 'Krach boursier', mult: 0, quip: 'Vos économies se sont évaporées en 4 minutes.' },
  { label: 'Pandémie', mult: 2, quip: 'Vous aviez misé sur les masques. Le malheur des uns…' },
  { label: 'Censure totale', mult: 0, quip: 'Ce résultat n’a jamais existé.' },
  { label: 'Crise énergétique', mult: 3, quip: 'Le baril flambe. Vos actions aussi.' },
  { label: 'Faillite', mult: 0, quip: 'Votre banque a fermé ses portes. Aucun renflouement prévu.' },
  { label: 'Guerre civile', mult: 2, quip: 'Les marchands d’armes vous saluent.' },
  { label: 'Famine', mult: 0, quip: 'Les greniers sont vides. Vos pièces aussi.' },
  { label: 'JACKPOT +10 000 PIÈCES', mult: 0, jackpot: true, quip: 'Le système vous sourit. Pour l’instant.' },
  { label: 'Surveillance de masse', mult: 1, quip: 'Mise rendue. Nous savons où vous habitez.' },
  { label: 'Exode climatique', mult: 0, quip: 'Votre mise est partie vers le nord.' },
  { label: 'Coup d’État', mult: 1.5, quip: 'Le nouveau régime récompense les loyaux.' },
  { label: 'Effondrement', mult: 0, quip: 'Il n’y a plus rien à parier.' },
]

export const N = SEGMENTS.length
export const STEP = 360 / N
export const R = 560
export const CX = 720
export const CY = 960

export const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)]
}

export function segPath(i: number) {
  const a0 = i * STEP - STEP / 2
  const a1 = a0 + STEP
  const [x0, y0] = pt(a0, R)
  const [x1, y1] = pt(a1, R)
  return `M${CX},${CY} L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} Z`
}

export const STAKES = [100, 250, 500]

export type Page = { id: string; cat: string; title: string; year: number; date: string; place: string; body: string; source: string }

export const EXTRA: Omit<Page, 'id'>[] = [
  { cat: 'Santé', title: 'Rapport interne n°47 — stocks de masques détruits', year: 2019, date: '03/11/2019', place: 'Paris', source: 'Note confidentielle', body: 'Le rapport recommandait la reconstitution des stocks stratégiques. Il fut classé sans suite.' },
  { cat: 'Technologie', title: 'Liste des mots-clés surveillés (version intégrale)', year: 2012, date: '17/08/2012', place: 'Fort Meade', source: 'Fuite anonyme', body: '4 812 termes. Le mot « météo » y figure trois fois.' },
  { cat: 'Technologie', title: 'Algorithme de recommandation — paramètres d’indignation', year: 2018, date: '09/02/2018', place: 'Menlo Park', source: 'Ancien employé', body: 'Le paramètre « outrage_weight » a été multiplié par cinq en 2017. Le temps passé sur la plateforme a augmenté de 21 %.' },
  { cat: 'Économie', title: 'Procès-verbal de la réunion du 14 septembre 2008', year: 2008, date: '14/09/2008', place: 'New York', source: 'Archive bancaire', body: 'Décision prise de « laisser un exemple ». Le nom de la banque sacrifiée est caviardé.' },
  { cat: 'Économie', title: 'Paradis fiscaux : cartographie complète', year: 2016, date: '03/04/2016', place: 'Panama', source: 'Consortium de journalistes', body: '214 000 sociétés écrans. 140 responsables politiques. 0 condamnation significative à ce jour.' },
  { cat: 'Politique', title: 'Sondages non publiés — élection 2016', year: 2016, date: '01/11/2016', place: 'Washington', source: 'Institut privé', body: 'Les courbes internes montraient le renversement trois semaines avant le scrutin.' },
  { cat: 'Environnement', title: 'Étude climatique de 1982 enterrée par l’industrie', year: 2015, date: '16/09/2015', place: 'Houston', source: 'Archives d’entreprise', body: 'Les projections de 1982 annonçaient avec précision le réchauffement observé en 2020.' },
  { cat: 'Sécurité', title: 'Programme de reconnaissance faciale — phase pilote', year: 2020, date: '18/01/2020', place: 'Inconnu', source: 'Fuite anonyme', body: '3 milliards de visages aspirés depuis les réseaux sociaux, sans consentement.' },
  { cat: 'Sécurité', title: 'Ventes d’armes non déclarées', year: 2006, date: '22/06/2006', place: 'Genève', source: 'Douanes', body: 'Les cargaisons étaient déclarées « matériel agricole ».' },
]

export const PAGES: Page[] = [
  ...Object.entries(EVENTS).flatMap(([y, evs]) =>
    evs.map((e) => ({
      id: e.id,
      cat: e.category,
      title: `Ce qu'on ne vous a pas dit : ${e.title}`,
      year: Number(y),
      date: e.date,
      place: `${e.place}, ${e.country}`,
      source: 'Archive Basilisk',
      body: `${e.summary} Version officielle : « ${e.impact} » Les documents complets ont été retirés des serveurs publics.`,
    })),
  ),
  ...EXTRA.map((p, i) => ({ ...p, id: `x${i}` })),
]

export const YEARSN = Array.from({ length: 102 }, (_, i) => 1945 + i)

export const btn =
  'bg-[#d4d0c8] px-2 py-[1px] text-[13px] text-black border-2 border-t-white border-l-white border-b-[#404040] border-r-[#404040] active:border-t-[#404040] active:border-l-[#404040] active:border-b-white active:border-r-white'
export const inset = 'border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white text-[13px] text-black'