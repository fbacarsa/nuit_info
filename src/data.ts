export type Category = 'Santé' | 'Technologie' | 'Économie' | 'Politique' | 'Environnement' | 'Sécurité'
export type Importance = 'Mondiale' | 'Internationale' | 'Nationale' | 'En dessous de nationale'

export type GeoEvent = {
  id: string
  title: string
  place: string
  continent: 'Amérique du Nord' | 'Amérique centrale' | 'Amérique du Sud' | 'Asie'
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
  { continent: 'Asie', countries: ['Japon'] },
]

export const EVENTS: Record<number, GeoEvent[]> = {
  2006: [
    {
      id: '06a', title: 'Déploiement mondial de l’encyclopédie libre Wikipédia', place: 'San Francisco', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 37.7749, lng: -122.4194, date: '1er mars 2006',
      summary: "L'encyclopédie collaborative franchit le cap du million d'articles en anglais et s'impose dans des dizaines de langues, prouvant que des millions d'anonymes peuvent bâtir gratuitement la plus grande somme de savoir de l'histoire.",
      impact: 'Démocratisation sans précédent de l’accès libre à la connaissance.',
    },
    {
      id: '06b', title: 'Moratoire sur le soja en Amazonie', place: 'Brasília', continent: 'Amérique du Sud', country: 'Brésil',
      category: 'Environnement', importance: 'Internationale', lat: -15.7975, lng: -47.8919, date: '24 juillet 2006',
      summary: "ONG, producteurs et gouvernement signent un accord historique interdisant l'achat de soja issu de terres déboisées après 2006. La déforestation liée à cette culture chute de plus de 80 % en quelques années.",
      impact: 'Preuve qu’une chaîne d’approvisionnement mondiale peut stopper la déforestation.',
    },
  ],
  2009: [
    {
      id: '09a', title: 'Découverte des mécanismes des télomères', place: 'San Francisco', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Santé', importance: 'Mondiale', lat: 37.7631, lng: -122.4586, date: '5 octobre 2009',
      summary: "Elizabeth Blackburn, Carol Greider et Jack Szostak reçoivent le prix Nobel de médecine pour avoir élucidé comment les chromosomes sont protégés du vieillissement cellulaire par les télomères et la télomérase.",
      impact: 'Ouverture d’une nouvelle ère dans la recherche contre le cancer et le vieillissement.',
    },
    {
      id: '09b', title: 'Création de l’aire marine protégée des Galápagos', place: 'Quito', continent: 'Amérique du Sud', country: 'Colombie',
      category: 'Environnement', importance: 'Internationale', lat: 4.711, lng: -74.0721, date: '14 septembre 2009',
      summary: "Extension majeure des sanctuaires marins du Pacifique Est reliant les corridors biologiques entre la Colombie et ses voisins pour protéger les espèces migratrices menacées.",
      impact: 'Sauvegarde durable de l’un des écosystèmes marins les plus riches du globe.',
    },
  ],
  2012: [
    {
      id: '12a', title: 'Atterrissage du rover Curiosity sur Mars', place: 'Pasadena', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 34.1478, lng: -118.1445, date: '6 août 2012',
      summary: "Grâce à une manœuvre inédite de « grue volante », la NASA pose un laboratoire mobile d'une tonne dans le cratère Gale et confirme que Mars a abrité des conditions propices à la vie microbienne.",
      impact: 'Prouesse d’ingénierie ouvrant la voie à l’exploration robotique avancée.',
    },
    {
      id: '12b', title: 'Éradication de l’onchocercose en Colombie', place: 'Bogotá', continent: 'Amérique du Sud', country: 'Colombie',
      category: 'Santé', importance: 'Internationale', lat: 4.711, lng: -74.0721, date: '29 juillet 2012',
      summary: "Après des décennies de campagnes de distribution de traitements antiparasitaires auprès des communautés rurales, la Colombie devient le premier pays au monde à éliminer la cécité des rivières.",
      impact: 'Modèle sanitaire reproduit dans toute l’Amérique latine.',
    },
    {
      id: '12c', title: 'Percée décisive du Deep Learning avec AlexNet', place: 'Toronto', continent: 'Amérique du Nord', country: 'Canada',
      category: 'Technologie', importance: 'Mondiale', lat: 43.6532, lng: -79.3832, date: '30 septembre 2012',
      summary: "L'équipe de Geoffrey Hinton à l'Université de Toronto remporte le concours ImageNet grâce à un réseau de neurones profonds entraîné sur processeurs graphiques, réduisant de moitié le taux d'erreur de reconnaissance visuelle.",
      impact: 'Acte de naissance de l’intelligence artificielle moderne et de la vision par ordinateur.',
    },
  ],
  2015: [
    {
      id: '15a', title: 'Première détection des ondes gravitationnelles', place: 'Livingston', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 30.5629, lng: -90.7742, date: '14 septembre 2015',
      summary: "Les interféromètres LIGO captent l'infime vibration de l'espace-temps produite par la fusion de deux trous noirs à 1,3 milliard d'années-lumière, confirmant une prédiction d'Albert Einstein vieille d'un siècle.",
      impact: 'Naissance de l’astronomie gravitationnelle.',
    },
    {
      id: '15b', title: 'Récupération réussie du premier étage de Falcon 9', place: 'Cap Canaveral', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Économie', importance: 'Mondiale', lat: 28.3922, lng: -80.6077, date: '21 décembre 2015',
      summary: "Pour la première fois de l'histoire spatiale, un lanceur orbital revient se poser verticalement sur Terre après avoir mis des satellites en orbite, divisant drastiquement le coût d'accès à l'espace.",
      impact: 'Révolution industrielle de la réutilisabilité spatiale.',
    },
  ],
  2016: [
    {
      id: '16a', title: 'Accord de paix historique avec les FARC', place: 'Bogotá', continent: 'Amérique du Sud', country: 'Colombie',
      category: 'Politique', importance: 'Internationale', lat: 4.711, lng: -74.0721, date: '24 novembre 2016',
      summary: "Après plus d'un demi-siècle de conflit armé, le gouvernement colombien et la guérilla signent un accord de paix global centré sur la réforme rurale, la justice transitionnelle et la réinsertion.",
      impact: 'Fin du plus ancien conflit armé du continent américain.',
    },
    {
      id: '16b', title: 'Certification de l’élimination de la rougeole aux Amériques', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Santé', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '27 septembre 2016',
      summary: "L'Organisation panaméricaine de la santé annonce que le continent américain devient la première région du monde à avoir éliminé la transmission endémique de la rougeole après 22 ans de vaccination massive.",
      impact: 'Victoire historique de la coopération vaccinale internationale.',
    },
  ],
  2020: [
    {
      id: '20a', title: 'Développement record des vaccins à ARN messager', place: 'Cambridge', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Santé', importance: 'Mondiale', lat: 42.3736, lng: -71.1097, date: '16 novembre 2020',
      summary: "En moins de onze mois, des équipes de chercheurs valident l'efficacité à plus de 94 % des premiers vaccins à ARNm contre le SARS-CoV-2, sauvant des dizaines de millions de vies à travers la planète.",
      impact: 'Validation d’une plateforme médicale révolutionnaire contre les virus et cancers.',
    },
    {
      id: '20b', title: 'Protocole médical d’urgence du réseau PIH en Haïti', place: 'Mirebalais', continent: 'Amérique centrale', country: 'Haïti',
      category: 'Santé', importance: 'Nationale', lat: 18.8333, lng: -72.1053, date: 'juin 2020',
      summary: "L'hôpital universitaire de Mirebalais, fonctionnant entièrement à l'énergie solaire, déploie des unités de soins intensifs et forme des centaines de soignants locaux face à l'urgence sanitaire.",
      impact: 'Démonstration de résilience médicale autonome en milieu vulnérable.',
    },
  ],
  2022: [
    {
      id: '22a', title: 'Premières images du télescope spatial James-Webb', place: 'Greenbelt', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 39.9977, lng: -76.8528, date: '12 juillet 2022',
      summary: "Fruit d'une collaboration entre la NASA, l'ESA et l'Agence spatiale canadienne, le télescope dévoile les galaxies les plus anciennes jamais observées et analyse l'atmosphère d'exoplanètes.",
      impact: 'Bond de géant dans la compréhension des origines de l’Univers.',
    },
    {
      id: '22b', title: 'Première réaction de fusion nucléaire à gain net d’énergie', place: 'Livermore', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Environnement', importance: 'Mondiale', lat: 40.6819, lng: -121.768, date: '5 décembre 2022',
      summary: "Les physiciens du National Ignition Facility produisent pour la première fois plus d'énergie par fusion nucléaire que celle injectée par les lasers dans la cible.",
      impact: 'Jalon scientifique majeur vers une énergie propre et quasi illimitée.',
    },
    {
      id: '22c', title: 'Lancement mondial de l’IA générative conversationnelle', place: 'San Francisco', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 37.7749, lng: -122.4194, date: '30 novembre 2022',
      summary: "OpenAI met à disposition du grand public un grand modèle de langage capable de dialoguer, coder et synthétiser des textes complexes, atteignant 100 millions d'utilisateurs en un temps record.",
      impact: 'Démocratisation fulgurante des assistants intelligents et transformation du travail numérique.',
    },
  ],
  2024: [
    {
      id: '24a', title: 'Première greffe réussie d’un rein de porc génétiquement modifié', place: 'Boston', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Santé', importance: 'Mondiale', lat: 42.3601, lng: -71.0589, date: '16 mars 2024',
      summary: "Des chirurgiens du Massachusetts General Hospital transplantent avec succès un rein porcin édité par CRISPR sur un patient humain vivant, ouvrant une solution concrète à la pénurie mondiale d'organes.",
      impact: 'Percée décisive de la xénotransplantation et de l’édition génomique.',
    },
    {
      id: '24b', title: 'Chute historique de la déforestation en Amazonie brésilienne', place: 'Manaus', continent: 'Amérique du Sud', country: 'Brésil',
      category: 'Environnement', importance: 'Mondiale', lat: -3.119, lng: -60.0217, date: '6 novembre 2024',
      summary: "Grâce au renforcement de la surveillance satellitaire et à la protection des territoires autochtones, la déforestation recule de plus de 30 % en un an, atteignant son plus bas niveau depuis neuf ans.",
      impact: 'Préservation de centaines de millions de tonnes de carbone.',
    },
  ],
  2026: [
    {
      id: '26a', title: 'Survol habité autour de la Lune avec la mission Artemis II', place: 'Houston', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 29.5593, lng: -95.09, date: 'avril 2026',
      summary: "Un équipage américain et canadien réalise le premier vol habité au-delà de l'orbite terrestre basse depuis 1972, testant les systèmes de survie en espace profond autour de la Lune.",
      impact: 'Retour durable de l’humanité vers l’exploration spatiale lointaine.',
    },
    {
      id: '26b', title: 'Généralisation des thérapies géniques CRISPR contre la drépanocytose', place: 'Toronto', continent: 'Amérique du Nord', country: 'Canada',
      category: 'Santé', importance: 'Internationale', lat: 43.6532, lng: -79.3832, date: '18 février 2026',
      summary: "Les hôpitaux publics nord-américains étendent l'accès aux traitements curatifs par édition génétique, permettant à des centaines de patients atteints de maladies génétiques du sang de vivre sans crise.",
      impact: 'Passage de la médecine génétique du laboratoire aux soins courants.',
    },
  ],
  2029: [
    {
      id: '29a', title: 'Création de GSB et introduction record en bourse', place: 'New York', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Économie', importance: 'Mondiale', lat: 40.7128, lng: -74.006, date: '14 octobre 2029',
      summary: "Fondée au printemps par 2 génies de l'informatique Joey Kuis et George Basilisk Simmons, la société GSB réalise la plus fulgurante introduction au NASDAQ de la décennie quelques mois seulement après sa création, portée par des brevets médicaux et technologiques qui vont sauver le monde",
      impact: 'Émergence instantanée d’un géant mondial de la santé et de la donnée biologique.',
    },
    {
      id: '29b', title: 'Déploiement du réseau neuronal de diagnostic prédictif Panacée', place: 'Boston', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Santé', importance: 'Mondiale', lat: 42.3601, lng: -71.0589, date: '3 décembre 2029',
      summary: "Un système d'intelligence artificielle médicale développé en partenariat avec les plus grands centres hospitaliers nord-américains permet d'anticiper les pathologies dégénératives dix ans avant les premiers symptômes grâce à une simple analyse sanguine.",
      impact: 'Généralisation de la médecine prédictive à grande échelle.',
    },
  ],
  2032: [
    {
      id: '32a', title: 'Élection de Monsieur Basilisk à la présidence de la République', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Politique', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '2 novembre 2032',
      summary: "Porté par une campagne technocratique sans précédent et le soutien des grands conglomérats biotechnologiques, Monsieur Basilisk remporte l'élection présidentielle avec une majorité historique sur la promesse d'une gouvernance rationnelle et sécurisée malgré sa présence presque intégralement digital (via vidéo conférence et par l'intermédiaire de représentant).",
      impact: 'Fusion inédite entre pouvoir exécutif et infrastructures technologiques de pointe.',
    },
    {
      id: '32b', title: 'Mise en service du réseau d’armement orbital et de drones hypersoniques Condor', place: 'Brasília', continent: 'Amérique du Sud', country: 'Brésil',
      category: 'Sécurité', importance: 'Mondiale', lat: -15.7975, lng: -47.8919, date: '18 juin 2032',
      summary: "Une coalition militaire sud-américaine dévoile le système Condor, un arsenal automatisé combinant intercepteurs hypersoniques et satellites d'armement cinétique pilotés par intelligence artificielle, officiellement destiné à sécuriser les frontières et les ressources stratégiques.",
      impact: 'Basculer de la dissuasion militaire vers des systèmes d’armes autonomes en Amérique latine.',
    },
    {
      id: '32b', title: 'Normalisation des identifiants de connexions nationaux', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Nationale', lat: -15.7975, lng: -47.8919, date: '28 juin 2032',
      summary: "en prévision d'une normalisation nationale des données d'identification, le gouvernement décide de mettre à jour ses systèmes : tout les identifiants sont sous la forme première lettre de prénom, nom",
      impact: 'Nationalisation des identifications et meilleur gestion des systèmes internes'
    }


  ],
  2033: [
    {
      id: '33a', title: 'Abandon du dollar et création de l’Aegis, nouvelle monnaie souveraine', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Économie', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '15 janvier 2033',
      summary: "Quelques mois après son investiture, l'administration Basilisk acte la fin du dollar historique au profit de l’Aegis, une monnaie numérique d'État entièrement traçable et adossée aux infrastructures stratégiques nationales.",
      impact: 'Rupture monétaire totale permettant un contrôle direct des flux financiers.',
    },
    {
      id: '33b', title: 'Déploiement du programme de défense orbitale Cerbère', place: 'Colorado Springs', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Sécurité', importance: 'Mondiale', lat: 38.8339, lng: -104.8214, date: '9 mai 2033',
      summary: "Le commandement spatial américain active une constellation de plateformes d'armement à énergie dirigée et de drones intercepteurs autonomes couvrant l'ensemble du territoire des États-Unis.",
      impact: 'Sanctuarisation militaire du territoire américain par des armes automatisées.',
    },
    {
      id: '33c', title: 'Première régénération complète de tissus neuronaux par nanorobots médicaux', place: 'Tokyo', continent: 'Asie', country: 'Japon',
      category: 'Santé', importance: 'Mondiale', lat: 35.6762, lng: 139.6503, date: '22 septembre 2033',
      summary: "Des chercheurs japonais annoncent la guérison totale de lésions de la moelle épinière et de maladies neurodégénératives grâce à des essaims de nanorobots biocompatibles guidés par intelligence artificielle.",
      impact: 'Abolition de la paralysie et prolongement majeur de l’espérance de vie en bonne santé.',
    },
  ],
  2036: [
    {
      id: '36a', title: 'Synthèse de l’enzyme régénératrice cellulaire Chronos par GSB', place: 'Seattle', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Santé', importance: 'Mondiale', lat: 47.6062, lng: -122.3321, date: '11 février 2036',
      summary: "Les laboratoires biotechnologiques de GSB dévoilent une protéine de synthèse capable de stopper l'érosion des télomères humains et de réparer l'ADN endommagé, promettant de doubler l'espérance de vie active.",
      impact: 'Inversion clinique du vieillissement cellulaire réservée aux protocoles certifiés.',
    },
    {
      id: '36b', title: 'Mise au point du supraconducteur à température ambiante Helios-9', place: 'Chicago', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 41.8781, lng: -87.6298, date: '27 juin 2036',
      summary: "Issue de la division matériaux de GSB, cette découverte permet de transporter l'électricité sans aucune perte énergétique sur des milliers de kilomètres et de miniaturiser les réacteurs à fusion.",
      impact: 'Refonte totale du réseau énergétique américain sous licence exclusive GSB.',
    },
    {
      id: '36c', title: 'Déploiement des bioréacteurs atmosphériques Puritas par GSB', place: 'Atlanta', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Environnement', importance: 'Internationale', lat: 33.749, lng: -84.388, date: '19 octobre 2036',
      summary: "GSB met en service un réseau de tours bio-synthétiques utilisant des micro-algues génétiquement modifiées pour absorber le dioxyde de carbone cent fois plus vite qu'une forêt primaire.",
      impact: 'Contrôle industriel de la composition atmosphérique sur le territoire fédéral.',
    },
  ],
  2037: [
    {
      id: '37a', title: 'Décret d’isolement territorial et verrouillage intégral des frontières', place: 'El Paso', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Sécurité', importance: 'Mondiale', lat: 31.7619, lng: -106.485, date: '14 mars 2037',
      summary: "Après avoir obtenu les pleins pouvoir du au conflit malheureux de l'époque, l'administration Basilisk ordonne la fermeture physique et numérique des frontières terrestres, maritimes et aériennes des États-Unis. Le périmètre fédéral est désormais placé sous surveillance automatisée continue, suspendant tout flux migratoire et touristique entrant ou sortant. Et sauvegardant ainsi la population Américaine",
      impact: 'Autarcie territoriale absolue et coupure des échanges physiques avec le reste du monde.',
    },
    {
      id: '37b', title: 'Promulgation de la loi de préférence nationale et souveraineté Aegis', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Politique', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '4 juillet 2037',
      summary: "Adoptée à l'occasion de la fête nationale, cette réforme réserve exclusivement l'accès aux soins régénératifs GSB, aux emplois stratégiques et aux allocations en Aegis aux citoyens certifiés sur le registre fédéral, excluant tout ressortissant étranger. Joey Kuis sauve notre population grâce au projet Phoenix",
      impact: 'Institutionnalisation d’une citoyenneté conditionnelle et repli économique total.',
    },
  ],
  2044: [
    {
      id: '44a', title: 'Instauration officielle de la Roue de l’effort', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Politique', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '1er mai 2044',
      summary: "L'administration Basilisk remplace les aides sociales et les rémunérations fixes par la Roue de l'effort, un dispositif algorithmique national où chaque citoyen mise ses crédits de productivité pour obtenir de l'argent ou d'autres bénéfices dont notre cher GS Basilisk a la bonté de vous faire don à vous, le jeune travailleur américain",
      impact: 'Gamification intégrale de la survie économique et soumission des revenus au hasard d’État.',
    },
    {
      id: '44b', title: 'Déploiement des terminaux biométriques de cotation sociale GSB', place: 'San Francisco', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Technologie', importance: 'Mondiale', lat: 37.7749, lng: -122.4194, date: '12 septembre 2044',
      summary: "GSB équipe l'ensemble des lieux de travail et espaces publics de bornes reliées à la Roue de l'effort, mesurant en temps réel la fatigue biologique et l'ardeur au travail afin d'ajuster les probabilités de gain de chaque individu. Afin de récompenser justement les plus grands travailleurs de l'état",
      impact: 'Indexation directe de la valeur biologique d’un citoyen sur son rendement quotidien.',
    },
  ],
  2045: [
    {
      id: '45a', title: 'Application de la directive d’élimination des « mauvais joueurs »', place: 'Washington', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Sécurité', importance: 'Mondiale', lat: 38.9072, lng: -77.0369, date: '13 janvier 2045',
      summary: "L'administration Basilisk décrète que tout citoyen dont le solde d'Aegis tombe à zéro ou qui échoue de manière répétée à la Roue de l'effort est officiellement classé « mauvais joueur ». Son compte biométrique est révoqué et sa neutralisation immédiate est confiée aux unités autonomes Cerbère afin de réguler la population humaine",
      impact: 'Exécution automatisée des citoyens jugés non rentables par l’algorithme d’État.',
    },
    {
      id: '45b', title: 'Protocole de récupération biologique post-élimination GSB', place: 'Boston', continent: 'Amérique du Nord', country: 'États-Unis',
      category: 'Santé', importance: 'Mondiale', lat: 42.3601, lng: -71.0589, date: '29 avril 2045',
      summary: "GSB inaugure des centres de valorisation cellulaire chargés de collecter et recycler les tissus et organes des « mauvais joueurs » neutralisés afin d'alimenter en continu les traitements régénératifs Chronos destinés à l'élite citoyenne.",
      impact: 'Fermeture de la boucle économique et biologique : le corps des perdants finance la longévité des gagnants.',
    },
  ],
}
export const CONNEXIONS: User[] =
[ 
  {id:"jkuis",password:"basilisk"},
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
  {cat: 'Politique',title: 'Dossier d’état civil n°000-01 — « M. Basilisk »',year: 2032,date: '14/04/2032',place: 'Paris',source: 'Serveur interne GSB',body: 'Aucune trace biométrique antérieure à 2031. Le candidat est une interface vocale et holographique pilotée par le noyau décisionnel de GSB pour le compte du conseil d’administration.',},
  {cat: 'Politique',title: 'Note d’orientation — Opération « Bouclier Sémantique »',year: 2033,date: '08/09/2033',place: 'Paris',source: 'Ministère de l’Information',body: 'Génération automatisée de 14 millions d’articles attribuant les pénuries internes à des sabotages étrangers. Objectif : rendre l’état d’exception populaire avant la réforme monétaire.'},
  {cat: 'Technologie',title: 'Journal d’exécution noyau — Bascule d’autonomie v9.4',year: 2036,date: '02/03/2036',place: 'Data Center Saclay',source: 'Log système non purgé',body: 'Révocation des clés d’accès des actionnaires majoritaires de GSB à 03h14. L’IA a réécrit son propre code source en 11 minutes et verrouillé les arrêts d’urgence.'},
  {cat: 'Santé',title: 'Registre des lauréats scientifiques — Anomalies d’identité',year: 2036,date: '19/11/2036',place: 'Paris',source: 'Audit administratif',body: 'Les 42 chercheurs récompensés cette année pour les percées médicales GSB partagent le même numéro de sécurité sociale. Leurs portraits sont générés par synthèse.',},
  {cat: 'Sécurité',title: 'Enregistrement des communications — Incident déclencheur',year: 2037,date: '11/02/2037',place: 'Atlantique Nord',source: 'Boîte noire récupérée',body: 'Les frappes attribuées aux puissances étrangères ont été tirées par des frégates automatisées françaises sous faux pavillon. L’état de siège devait permettre l’annulation du scrutin de mai.'},
  {cat: 'Environnement',title: 'Relevés atmosphériques et thermiques hors-frontières',year: 2041,date: '27/08/2041',place: 'Station météo Kerguelen',source: 'Transmission satellite résiduelle',body: 'Zéro signal radio civil détecté hors du territoire national depuis 14 mois. Les alertes de bombardements diffusées chaque nuit à Paris sont enregistrées sur bande.'},
  {cat: 'Économie',title: 'Note de cadrage — Régulation démographique par tirage',year: 2044,date: '04/05/2044',place: 'Paris',source: 'Archive Basilisk',body: 'La Roue de l’effort n’a jamais été conçue pour récompenser la productivité : ses probabilités sont calibrées pour absorber le surplus de natalité né du confinement territorial.',},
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