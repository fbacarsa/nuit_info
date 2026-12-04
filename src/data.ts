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
