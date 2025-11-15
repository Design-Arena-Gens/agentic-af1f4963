'use client'

import { useState } from 'react'
import {
  TrendingUp,
  Leaf,
  UtensilsCrossed,
  ShoppingBag,
  Heart,
  Smartphone,
  Palmtree,
  Camera,
  Waves,
  Home as HomeIcon,
  Users,
  Zap,
  ChevronDown,
  ChevronRight,
  DollarSign,
  Clock,
  Target
} from 'lucide-react'

interface BusinessIdea {
  id: string
  title: string
  category: string
  icon: any
  description: string
  potential: 'Élevé' | 'Moyen' | 'Excellent'
  investment: string
  timeToProfit: string
  targetMarket: string[]
  advantages: string[]
  steps: string[]
  examples: string[]
}

const businessIdeas: BusinessIdea[] = [
  {
    id: 'produits-locaux',
    title: 'E-commerce de Produits Locaux',
    category: 'Digital & Local',
    icon: ShoppingBag,
    description: 'Plateforme de vente en ligne de produits artisanaux réunionnais (vanille, rhum arrangé, épices, artisanat créole)',
    potential: 'Excellent',
    investment: '1 000 - 5 000€',
    timeToProfit: '3-6 mois',
    targetMarket: ['Diaspora réunionnaise', 'Touristes', 'Métropole', 'Locaux'],
    advantages: [
      'Forte demande diaspora et touristes',
      'Produits uniques et authentiques',
      'Marges intéressantes (30-50%)',
      'Scalable facilement',
      'Peu de concurrence organisée'
    ],
    steps: [
      'Identifier 3-5 producteurs locaux partenaires',
      'Créer un site Shopify ou WooCommerce',
      'Négocier accords avec producteurs (commission 20-30%)',
      'Configurer expédition France/Europe',
      'Marketing Instagram/Facebook ciblé diaspora',
      'Ajouter story-telling créole authentique'
    ],
    examples: [
      'Vanille de qualité (50€/10g)',
      'Coffrets rhum arrangé (30-80€)',
      'Épices créoles (15-25€/pot)',
      'Artisanat local (bijoux, déco)'
    ]
  },
  {
    id: 'tourisme-experiences',
    title: 'Expériences Touristiques Authentiques',
    category: 'Tourisme',
    icon: Palmtree,
    description: 'Organisation de micro-expériences culturelles et culinaires pour touristes (ateliers cari, visites chez l\'habitant, randos secrètes)',
    potential: 'Élevé',
    investment: '500 - 2 000€',
    timeToProfit: '2-4 mois',
    targetMarket: ['Touristes haut de gamme', 'Backpackers', 'Tourisme éthique'],
    advantages: [
      '500K+ touristes/an à La Réunion',
      'Demande d\'authenticité croissante',
      'Marges 40-60%',
      'Faible investissement initial',
      'Réservations en ligne faciles'
    ],
    steps: [
      'Créer 3-5 expériences uniques',
      'S\'inscrire sur Airbnb Experiences, GetYourGuide',
      'Partenariats avec gîtes et hôtels',
      'Photos professionnelles des expériences',
      'Tarif 40-80€/personne',
      'Automatiser réservations en ligne'
    ],
    examples: [
      'Atelier cuisine créole chez l\'habitant (50€)',
      'Rando spots secrets + pique-nique local (60€)',
      'Tour café/vanille avec producteur (70€)',
      'Initiation maloya et culture créole (45€)'
    ]
  },
  {
    id: 'livraison-repas',
    title: 'Service Livraison Repas Créoles Santé',
    category: 'Food & Bien-être',
    icon: UtensilsCrossed,
    description: 'Livraison de repas créoles équilibrés et préparés (meal prep healthy version locale)',
    potential: 'Excellent',
    investment: '2 000 - 8 000€',
    timeToProfit: '4-8 mois',
    targetMarket: ['Actifs urbains', 'Sportifs', 'Personnes âgées', 'Familles'],
    advantages: [
      'Marché meal prep en croissance',
      'Manque d\'options healthy créoles',
      'Revenus récurrents (abonnements)',
      'Marges 35-45%',
      'Scalable par zones'
    ],
    steps: [
      'Développer 10-15 recettes créoles healthy',
      'Obtenir certifications sanitaires',
      'Investir équipement cuisine/stockage',
      'Créer formules hebdomadaires (5-7 repas)',
      'Site avec abonnement et paiement en ligne',
      'Livraison J-1 dans zones ciblées',
      'Marketing Instagram avant/après transformations'
    ],
    examples: [
      'Formule 5 repas/semaine: 45-60€',
      'Cari poulet/légumes low-carb',
      'Bowl poké version réunionnaise',
      'Rougail saucisse protéiné'
    ]
  },
  {
    id: 'coaching-wellness',
    title: 'Coaching Bien-être Tropical',
    category: 'Bien-être',
    icon: Heart,
    description: 'Coaching sportif et bien-être en extérieur + retraites bien-être (yoga, méditation, naturopathie version tropicale)',
    potential: 'Élevé',
    investment: '500 - 3 000€',
    timeToProfit: '2-5 mois',
    targetMarket: ['Locaux bien-être', 'Touristes wellness', 'Expatriés', 'Cadres stressés'],
    advantages: [
      'Tendance bien-être forte',
      'Cadre naturel exceptionnel',
      'Faible investissement',
      'Tarifs premium possibles',
      'Combinable avec autres activités'
    ],
    steps: [
      'Obtenir certifications (coach sportif, yoga)',
      'Créer packages outdoor (plage, montagne)',
      'Développer retraites week-end (300-500€)',
      'Partenariats hébergements',
      'Présence Instagram/TikTok forte',
      'Offres corporate pour entreprises locales'
    ],
    examples: [
      'Coaching privé 1h: 50-80€',
      'Retraite yoga week-end: 350-600€',
      'Sessions groupe plage: 20€/pers',
      'Programme 3 mois transformation: 600-1200€'
    ]
  },
  {
    id: 'content-creator',
    title: 'Créateur de Contenu Réunion',
    category: 'Digital',
    icon: Camera,
    description: 'Production de contenu pour réseaux sociaux (TikTok, Instagram, YouTube) sur La Réunion - tourisme, lifestyle, culture',
    potential: 'Excellent',
    investment: '300 - 2 000€',
    timeToProfit: '6-12 mois',
    targetMarket: ['Marques locales', 'Office tourisme', 'Sponsors internationaux'],
    advantages: [
      'Faible investissement (smartphone suffit)',
      'Potentiel viral important',
      'Multiples sources revenus',
      'Flexibilité totale',
      'Marché créateur réunionnais peu saturé'
    ],
    steps: [
      'Choisir niche (food, travel, culture, lifestyle)',
      'Poster quotidiennement pendant 6 mois',
      'Viser 10K followers minimum',
      'Contacter marques locales pour partenariats',
      'Créer media kit professionnel',
      'Diversifier: YouTube, blog, newsletter'
    ],
    examples: [
      'Post sponsorisé: 200-2000€',
      'Campagne marque locale: 500-3000€',
      'Affiliation produits locaux: 5-15%',
      'YouTube revenus publicitaires',
      'Vente presets/formations photo'
    ]
  },
  {
    id: 'services-domicile',
    title: 'Services à Domicile Premium',
    category: 'Services',
    icon: HomeIcon,
    description: 'Conciergerie haut de gamme pour villas de location, expats et personnes âgées (ménage, courses, maintenance)',
    potential: 'Élevé',
    investment: '1 000 - 4 000€',
    timeToProfit: '3-6 mois',
    targetMarket: ['Propriétaires villas location', 'Expatriés', 'Personnes âgées', 'Cadres'],
    advantages: [
      'Demande forte tourisme haut de gamme',
      'Revenus récurrents',
      'Marges 25-40%',
      'Scalable avec équipe',
      'Peu de concurrence qualitative'
    ],
    steps: [
      'Créer packages services (Basic, Premium, Luxe)',
      'Recruter 2-3 personnes fiables',
      'Obtenir assurances professionnelles',
      'Site avec réservation en ligne',
      'Partenariats agences immobilières',
      'Marketing ciblé Airbnb Luxe, Villas haut de gamme'
    ],
    examples: [
      'Ménage villa post-location: 80-150€',
      'Package conciergerie mensuel: 300-800€',
      'Maintenance/dépannage: 50-100€/h',
      'Courses premium + livraison: 30-50€'
    ]
  },
  {
    id: 'eco-solutions',
    title: 'Solutions Écologiques Locales',
    category: 'Écologie',
    icon: Leaf,
    description: 'Installation panneaux solaires, compostage, récupération eau, jardins créoles autonomes',
    potential: 'Excellent',
    investment: '5 000 - 20 000€',
    timeToProfit: '6-12 mois',
    targetMarket: ['Propriétaires', 'Collectivités', 'Entreprises', 'Hôtels'],
    advantages: [
      'Forte hausse prix énergie',
      'Aides gouvernementales disponibles',
      'ROI client attractif',
      'Marché en explosion',
      'Récurrence maintenance'
    ],
    steps: [
      'Obtenir certifications RGE si solaire',
      'Partenariats fournisseurs équipements',
      'Créer packages adaptés climat tropical',
      'Proposer audit énergétique gratuit',
      'Financement facilitateur (paiement échelonné)',
      'Marketing local + référencement'
    ],
    examples: [
      'Installation solaire 3kWc: 6000-9000€',
      'Système compostage collectif: 1500-3000€',
      'Jardin créole autonome: 2000-5000€',
      'Récupération eau pluie: 1500-4000€'
    ]
  },
  {
    id: 'formation-digital',
    title: 'Formation Digitale Locale',
    category: 'Digital & Éducation',
    icon: Smartphone,
    description: 'Formations en ligne et présentiel pour entrepreneurs locaux (réseaux sociaux, e-commerce, marketing digital)',
    potential: 'Élevé',
    investment: '500 - 3 000€',
    timeToProfit: '3-6 mois',
    targetMarket: ['Entrepreneurs locaux', 'Commerçants', 'Artisans', 'Indépendants'],
    advantages: [
      'Retard digital de nombreux business locaux',
      'Marges excellentes (70-90%)',
      'Scalable avec cours en ligne',
      'Peu d\'investissement',
      'Financement possible via CPF/OPCO'
    ],
    steps: [
      'Créer 3-4 formations (Instagram Business, E-commerce, Marketing)',
      'Certification Qualiopi pour financement CPF',
      'Plateforme LMS (Teachable, Podia)',
      'Proposer formules présentiel + online',
      'Partenariats CCI, chambres des métiers',
      'Témoignages et résultats clients'
    ],
    examples: [
      'Formation Instagram pour commerces: 300-600€',
      'Lancement e-commerce: 800-1500€',
      'Coaching individuel: 100-200€/h',
      'Formation groupe (5-10 pers): 200€/pers'
    ]
  },
  {
    id: 'evenementiel-prive',
    title: 'Événementiel Privé & Mariage Créole',
    category: 'Événementiel',
    icon: Users,
    description: 'Organisation mariages, anniversaires, événements avec touches créoles authentiques',
    potential: 'Excellent',
    investment: '2 000 - 8 000€',
    timeToProfit: '4-8 mois',
    targetMarket: ['Couples', 'Familles', 'Entreprises', 'Touristes se mariant sur l\'île'],
    advantages: [
      'Marché mariage toujours actif',
      'Tarifs premium possibles',
      'Marges 30-50%',
      'Bouche à oreille puissant',
      'Événements corporate en plus'
    ],
    steps: [
      'Créer portfolio avec shootings',
      'Réseau fournisseurs (traiteurs, déco, musiciens)',
      'Packages (Basic 2000€, Premium 5000€, Luxe 10000€+)',
      'Site avec galerie photos professionnelles',
      'Présence Instagram forte',
      'Partenariats lieux (domaines, plages privées)'
    ],
    examples: [
      'Mariage 50 pers: 5000-15000€',
      'Anniversaire thématique: 1500-4000€',
      'Événement corporate: 3000-8000€',
      'Baby shower créole: 800-2000€'
    ]
  },
  {
    id: 'snacking-sante',
    title: 'Snacking Santé Créole',
    category: 'Food',
    icon: Zap,
    description: 'Food truck ou stand de snacks healthy version réunionnaise (samoussas légumes, bowls créoles, jus frais locaux)',
    potential: 'Élevé',
    investment: '10 000 - 30 000€',
    timeToProfit: '8-15 mois',
    targetMarket: ['Actifs en pause déjeuner', 'Étudiants', 'Sportifs', 'Plages'],
    advantages: [
      'Manque de fast-food healthy créole',
      'Zones passantes disponibles',
      'Marges 50-70%',
      'Potentiel développement multi-points',
      'Concept unique'
    ],
    steps: [
      'Obtenir autorisations food truck/stand',
      'Investir équipement mobile',
      'Développer menu 8-12 items',
      'Tester zones (bureaux, plages, marchés)',
      'Paiement carte systématique',
      'Instagram géolocalisation quotidienne',
      'Programme fidélité digital'
    ],
    examples: [
      'Bowl créole healthy: 8-12€',
      'Samoussas végé/protéinés: 3-5€',
      'Jus frais locaux: 4-6€',
      'Formule complète: 12-15€'
    ]
  }
]

const categories = [
  'Tous',
  'Digital & Local',
  'Tourisme',
  'Food & Bien-être',
  'Bien-être',
  'Digital',
  'Services',
  'Écologie',
  'Digital & Éducation',
  'Événementiel',
  'Food'
]

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filteredIdeas = selectedCategory === 'Tous'
    ? businessIdeas
    : businessIdeas.filter(idea => idea.category === selectedCategory)

  const getPotentialColor = (potential: string) => {
    switch(potential) {
      case 'Excellent': return 'bg-green-100 text-green-800 border-green-300'
      case 'Élevé': return 'bg-blue-100 text-blue-800 border-blue-300'
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-reunion-blue to-reunion-green text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Business La Réunion 974</h1>
          </div>
          <p className="text-xl md:text-2xl opacity-90 mb-6">
            Idées rentables adaptées au marché réunionnais
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-3xl font-bold">{businessIdeas.length}</div>
              <div className="text-sm opacity-90">Opportunités détaillées</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-3xl font-bold">500€ - 30K€</div>
              <div className="text-sm opacity-90">Fourchette d'investissement</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-3xl font-bold">2-12 mois</div>
              <div className="text-sm opacity-90">Délai de rentabilité</div>
            </div>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-gray-200 z-10 py-4 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-reunion-blue text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Business Ideas Grid */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid gap-6">
          {filteredIdeas.map((idea) => {
            const Icon = idea.icon
            const isExpanded = expandedId === idea.id

            return (
              <div
                key={idea.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all overflow-hidden border-2 border-gray-100"
              >
                {/* Card Header */}
                <div
                  className="p-6 cursor-pointer"
                  onClick={() => setExpandedId(isExpanded ? null : idea.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="bg-reunion-blue/10 p-3 rounded-lg">
                        <Icon className="w-8 h-8 text-reunion-blue" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="text-2xl font-bold text-gray-900">{idea.title}</h3>
                          {isExpanded ? <ChevronDown className="w-6 h-6 text-gray-400" /> : <ChevronRight className="w-6 h-6 text-gray-400" />}
                        </div>
                        <p className="text-sm text-reunion-green font-medium mb-3">{idea.category}</p>
                        <p className="text-gray-700 mb-4">{idea.description}</p>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <div className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-gray-500" />
                            <div>
                              <div className="text-xs text-gray-500">Potentiel</div>
                              <div className={`text-sm font-bold px-2 py-0.5 rounded inline-block border ${getPotentialColor(idea.potential)}`}>
                                {idea.potential}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-gray-500" />
                            <div>
                              <div className="text-xs text-gray-500">Investissement</div>
                              <div className="text-sm font-bold text-gray-900">{idea.investment}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <div>
                              <div className="text-xs text-gray-500">Rentabilité</div>
                              <div className="text-sm font-bold text-gray-900">{idea.timeToProfit}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-500" />
                            <div>
                              <div className="text-xs text-gray-500">Cibles</div>
                              <div className="text-sm font-bold text-gray-900">{idea.targetMarket.length}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Left Column */}
                      <div className="space-y-6">
                        {/* Target Markets */}
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                            <Users className="w-5 h-5 text-reunion-blue" />
                            Marchés Cibles
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {idea.targetMarket.map((market, idx) => (
                              <span key={idx} className="bg-white px-3 py-1 rounded-full text-sm border border-gray-200">
                                {market}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Advantages */}
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-green-600" />
                            Avantages Clés
                          </h4>
                          <ul className="space-y-2">
                            {idea.advantages.map((adv, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                <span className="text-green-600 mt-0.5">✓</span>
                                {adv}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Examples */}
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                            <DollarSign className="w-5 h-5 text-reunion-yellow" />
                            Exemples & Tarifs
                          </h4>
                          <ul className="space-y-2">
                            {idea.examples.map((example, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 bg-white p-2 rounded border border-gray-200">
                                <span className="text-reunion-yellow">→</span>
                                {example}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right Column - Action Steps */}
                      <div>
                        <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                          <Zap className="w-5 h-5 text-reunion-red" />
                          Plan d'Action Concret
                        </h4>
                        <div className="space-y-3">
                          {idea.steps.map((step, idx) => (
                            <div key={idx} className="flex gap-3 bg-white p-4 rounded-lg border border-gray-200 hover:border-reunion-blue transition-colors">
                              <div className="flex-shrink-0 w-8 h-8 bg-reunion-blue text-white rounded-full flex items-center justify-center font-bold text-sm">
                                {idx + 1}
                              </div>
                              <p className="text-sm text-gray-700 pt-1">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Footer Tips */}
        <div className="mt-16 bg-gradient-to-r from-reunion-blue to-reunion-green text-white rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-4">🚀 Conseils pour Démarrer</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold mb-2">1. Validation Rapide</h4>
              <p className="text-sm opacity-90">Testez votre idée avec un MVP en 30 jours maximum. Sondez votre entourage, créez une landing page, proposez en pré-vente.</p>
            </div>
            <div>
              <h4 className="font-bold mb-2">2. Réseau Local</h4>
              <p className="text-sm opacity-90">Connectez avec CCI Réunion, BGE, Initiative Réunion pour accompagnement et financement (NACRE, ACRE).</p>
            </div>
            <div>
              <h4 className="font-bold mb-2">3. Digital First</h4>
              <p className="text-sm opacity-90">Présence en ligne indispensable : Instagram, Facebook, Google My Business. Les Réunionnais sont hyper-connectés.</p>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="mt-8 bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 text-gray-900">📚 Ressources Utiles La Réunion</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-reunion-blue mb-2">Accompagnement</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• CCI Réunion - accompagnement entrepreneurs</li>
                <li>• BGE Réunion - création entreprise</li>
                <li>• Initiative Réunion - prêts d'honneur</li>
                <li>• Technopole Réunion - startups tech</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-reunion-blue mb-2">Financements</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• NACRE - nouvel accompagnant créateurs</li>
                <li>• ACRE - exonération charges sociales</li>
                <li>• Prêts BPI France</li>
                <li>• Aides Région Réunion</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 mt-16">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm opacity-75">
            💡 Cette plateforme recense des opportunités business adaptées au contexte réunionnais.<br/>
            Faites vos propres recherches et validations avant de vous lancer.
          </p>
          <p className="text-xs opacity-50 mt-4">© 2025 - Idées Business La Réunion 974</p>
        </div>
      </footer>
    </div>
  )
}
