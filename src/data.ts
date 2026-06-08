export interface Property {
  id: string;
  title: string;
  type: 'Appartement' | 'Villa' | 'Terrain' | 'Bureau';
  status: 'A Vendre' | 'A Louer';
  price: number;
  city: string;
  image: string;
  images: string[];
  description: string;
  longDescription: string;
  surface: number;
  rooms?: number;
  bathrooms?: number;
  features: string[];
  energyClass: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
  dpeValue: number; // kWh/m²/an
  gesClass: 'A' | 'B' | 'C' | 'D' | 'E';
  gesValue: number; // kg eqCO2/m²/an
  reference: string;
  yearBuilt?: number;
  floor?: number;
}

export const PROPERTIES: Property[] = [
  {
    id: 'prop-01',
    title: 'Splendide Villa Contemporaine avec Vue Mer',
    type: 'Villa',
    status: 'A Vendre',
    price: 1250000,
    city: 'Nice',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Une somptueuse villa moderne sur les hauteurs de Nice, dotée d\'une piscine à débordement et d\'une vue panoramique imprenable sur la baie des Anges.',
    longDescription: 'Située dans l\'un des quartiers les plus prestigieux de Nice, cette villa d\'architecte de 250 m² offre des prestations de très haut standing. Construite sur un terrain paysager de 1200 m², elle dispose d\'un vaste séjour baigné de lumière naturelle s\'ouvrant sur une terrasse majestueuse et une piscine chauffée à débordement. La cuisine haut de gamme est entièrement équipée. À l\'étage, vous trouverez 4 luxueuses suites, chacune disposant de sa propre salle de bain privée et d\'un accès balcon avec panorama mer. Un garage double complète ce bien exceptionnel.',
    surface: 250,
    rooms: 6,
    bathrooms: 4,
    features: ['Piscine chauffée', 'Vue mer panoramique', 'Domotique intégrée', 'Garage double', 'Climatisation réversible', 'Cave à vin'],
    energyClass: 'A',
    dpeValue: 45,
    gesClass: 'A',
    gesValue: 3,
    reference: 'V-NICE-0879',
    yearBuilt: 2022
  },
  {
    id: 'prop-02',
    title: 'Appartement de Prestige sous les Toits Haussmanniens',
    type: 'Appartement',
    status: 'A Vendre',
    price: 680000,
    city: 'Paris',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Un magnifique appartement de 3 pièces au dernier étage d\'un immeuble en pierre de taille, plein de charme avec parquet, moulures et cheminée.',
    longDescription: 'Au cœur du 9ème arrondissement de Paris, cet appartement de 75 m² saura vous charmer par son élégance parisienne préservée. Situé au 5ème étage avec ascenseur d\'un immeuble haussmannien sécurisé, il comprend une entrée chaleureuse, un double salon avec de magnifiques moulures d\'origine, des cheminées en marbre décoratives et un authentique parquet en point de Hongrie. La cuisine séparée a été entièrement rénovée avec des matériaux de qualité. Il dispose également de deux chambres calmes donnant sur cour, d\'une salle de bain moderne et de nombreux espaces de rangement optimisés.',
    surface: 75,
    rooms: 3,
    bathrooms: 1,
    features: ['Service de conciergerie', 'Ascenseur', 'Parquet Point de Hongrie', 'Cave privative', 'Moulures d\'époque', 'Double vitrage'],
    energyClass: 'C',
    dpeValue: 120,
    gesClass: 'D',
    gesValue: 28,
    reference: 'A-PARI-9342',
    yearBuilt: 1895,
    floor: 5
  },
  {
    id: 'prop-03',
    title: 'Bureaux Modernes Design en Open Space',
    type: 'Bureau',
    status: 'A Louer',
    price: 4200, // Monthly租金
    city: 'Paris',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Espace de bureaux professionnels de 180 m² entièrement aménagé, lumineux et modulable, idéal pour start-up ou créateurs.',
    longDescription: 'Ce plateau de bureaux d\'exception d\'une surface de 180 m² se trouve dans un immeuble de standing du quartier Sentier (Paris 2è). Offrant des espaces baignés de lumière grâce à d\'immenses verrières style atelier, il est actuellement divisé en un grand open space, deux salles de réunion vitrées acoustiques, une kitchenette équipée design et d\'un espace détente très chaleureux. Câblage réseau haut débit de catégorie 6, climatisation de dernière génération, sécurité incendie et contrôle d\'accès par badge.',
    surface: 180,
    rooms: 5,
    bathrooms: 2,
    features: ['Espace cafétéria', 'Climatisation centrale', 'Fibre optique dédiée', 'Salles de réunion', 'Contrôle d\'accès', 'Luminaires LED tech'],
    energyClass: 'B',
    dpeValue: 75,
    gesClass: 'B',
    gesValue: 8,
    reference: 'B-SENT-4211',
    floor: 2
  },
  {
    id: 'prop-04',
    title: 'Terrain d\'Exception Constructible et Viabilisé',
    type: 'Terrain',
    status: 'A Vendre',
    price: 195000,
    city: 'Bordeaux',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Magnifique terrain constructible de 1250 m², plat et idéalement situé au calme, en bordure de vignobles réputés.',
    longDescription: 'Une opportunité rare d\'acquérir un superbe terrain à bâtir d\'une superficie de 1250 m² dans la charmante commune de Saint-Émilion, à seulement 35 minutes du centre-ville de Bordeaux. Ce terrain plat affiche une configuration rectangulaire parfaite pour tout projet de villa moderne ou traditionnelle de plain-pied ou à étage. Il bénéficie déjà d\'une viabilisation complète (eau potable, électricité, raccordement au tout-à-l\'égout et télécom fibre optique en bordure de parcelle). Libre de tout constructeur, étude de sol géotechnique G1 réalisée et conforme.',
    surface: 1250,
    features: ['Viabilisation complète', 'Etude de sol fournie', 'Libre de constructeur', 'Environnement calme', 'Vue vignes dégagée', 'Accès direct goudronné'],
    energyClass: 'A', // N/A, but keeping representation
    dpeValue: 0,
    gesClass: 'A',
    gesValue: 0,
    reference: 'T-BORD-1044'
  },
  {
    id: 'prop-05',
    title: 'Villa d\'Architecte Contemporaine avec Piscine',
    type: 'Villa',
    status: 'A Vendre',
    price: 890000,
    city: 'Marseille',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Splendide propriété de 180 m² aux lignes pures offrant des prestations contemporaines haut de gamme et un jardin arboré.',
    longDescription: 'Située dans les hauteurs chics du 8ème arrondissement de Marseille, cette majestueuse villa de 180 m² habitables se décline sur deux niveaux. Au rez-de-chaussée, vous profiterez d\'une master-room avec dressing sur-mesure et d\'un salon cathédrale spectaculaire de 70 m² offrant une belle hauteur sous plafond, agrémenté d\'un poêle à granulés scandinave. Les grandes portes coulissantes à galandage effacent la frontière avec l\'extérieur, vous menant directement à la terrasse en bois exotique entourant la piscine au sel chauffée. L\'étage dessert 3 autres chambres confortables avec placards aménagés et une vaste salle d\'eau élégante.',
    surface: 180,
    rooms: 5,
    bathrooms: 3,
    features: ['Piscine de sel chauffée', 'Poêle à granulés', 'Climatisation gainable', 'Terrasse en bois Ipe', 'Jardin paysager', 'Alarme télésurveillée'],
    energyClass: 'A',
    dpeValue: 50,
    gesClass: 'B',
    gesValue: 6,
    reference: 'V-MARS-5523',
    yearBuilt: 2021
  },
  {
    id: 'prop-06',
    title: 'Appartement Lumineux Face aux Quais',
    type: 'Appartement',
    status: 'A Louer',
    price: 1450, // Per month
    city: 'Lyon',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Superbe appartement T3 rénové de 85 m² situé le long des célèbres quais du Rhône, vue dégagée et luminosité optimale.',
    longDescription: 'En plein cœur du 2ème arrondissement de Lyon, ce magnifique appartement décoré par un architecte d\'intérieur saura vous séduire par sa luminosité exceptionnelle. D\'une superficie de 85 m², il offre un salon/séjour avec cuisine américaine entièrement équipée haut de gamme (électroménager intégré), deux spacieuses suites avec verrières d\'atelier, chacune disposant de sa propre salle d\'eau attenante. À cela s\'ajoute un coin buanderie pratique et un local vélos sécurisé au rez-de-chaussée de l\'immeuble.',
    surface: 85,
    rooms: 3,
    bathrooms: 2,
    features: ['Vue sur le Rhône', 'Cuisine américaine équipée', 'Rénovation haut de gamme', 'Local vélos commun', 'Chauffage individuel gaz', 'A proximité métro'],
    energyClass: 'B',
    dpeValue: 85,
    gesClass: 'C',
    gesValue: 18,
    reference: 'A-LYON-3301',
    floor: 3
  },
  {
    id: 'prop-07',
    title: 'Studio Cosy Meublé Vue Vieux Port',
    type: 'Appartement',
    status: 'A Louer',
    price: 850,
    city: 'Marseille',
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Charmant studio meublé de 35 m² offrant un balcon filant avec vue imprenable en première ligne sur le Vieux-Port.',
    longDescription: 'Idéalement implanté sur le Vieux Port, au sein d\'une copropriété sécurisée et recherchée, cet agréable studio de 35 m² a été repensé pour un confort optimal. Entièrement meublé et équipé avec goût, il propose une pièce de vie lumineuse avec climatisation individuelle, un canapé-lit de qualité hôtelière haut de gamme et un coin cuisine équipé (micro-ondes, plaques induction, grand réfrigérateur, lave-vaisselle). Une loggia orientée plein sud permet d\'apprécier les couchers de soleil marseillais en surplombant directement les bateaux.',
    surface: 35,
    rooms: 1,
    bathrooms: 1,
    features: ['Balcon / loggia', 'Vue port panoramique', 'Climatisation réversible', 'Meublé premium', 'Interphone & Vigik', 'Ascenseur'],
    energyClass: 'D',
    dpeValue: 190,
    gesClass: 'B',
    gesValue: 9,
    reference: 'A-MARS-0045',
    floor: 4
  },
  {
    id: 'prop-08',
    title: 'Terrain de Prestige Constructible Vue Mer',
    type: 'Terrain',
    status: 'A Vendre',
    price: 490000,
    city: 'Nice',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Terrain constructible d\'exception de 850 m² exposé plein Sud sur les hauteurs de Nice, permis de construire déposé.',
    longDescription: 'Situé sur une colline privilégiée de Nice, ce terrain d\'une superficie de 850 m² dispose d\'un permis de construire accepté et purgé de tout recours pour la réalisation d\'une villa contemporaine de 210 m² habitables avec piscine à débordement suspendue. Les mouvements de terrassement préliminaires ont déjà été accomplis. Les viabilités (eau, électricité, assainissement, fibre) se trouvent prêtes en bordure directe pour raccordement direct. Un dossier architectural d\'exception est disponible sur demande.',
    surface: 850,
    features: ['Permis de construire validé', 'Terrassement déjà réalisé', 'Exposition plein Sud', 'Vue mer panoramique', 'Quartier très résidentiel', 'Accès sécuriséisé'],
    energyClass: 'A',
    dpeValue: 0,
    gesClass: 'A',
    gesValue: 0,
    reference: 'T-NICE-0077'
  }
];

export const GALLERY_ITEMS = [
  { id: 'gal-1', url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80', type: 'Exterieur', title: 'Façade contemporaine - Nice' },
  { id: 'gal-2', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', type: 'Interieur', title: 'Cuisine haut de gamme - Marseille' },
  { id: 'gal-3', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', type: 'Piscine', title: 'Piscine à débordement - Nice' },
  { id: 'gal-4', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80', type: 'Interieur', title: 'Salon Haussmannien - Paris' },
  { id: 'gal-5', url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80', type: 'Interieur', title: 'Chambre design - Lyon' },
  { id: 'gal-6', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', type: 'Bureau', title: 'Open Space - Paris' },
  { id: 'gal-7', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', type: 'Terrain', title: 'Terrain & Vignoble - Bordeaux' },
  { id: 'gal-8', url: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80', type: 'Interieur', title: 'Loft industriel - Lyon' },
  { id: 'gal-9', url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80', type: 'Interieur', title: 'Salle de bain marbre - Nice' }
];

export const CITIES = ['Nice', 'Paris', 'Marseille', 'Lyon', 'Bordeaux'];
export const PROPERTY_TYPES = ['Appartement', 'Villa', 'Terrain', 'Bureau'];
