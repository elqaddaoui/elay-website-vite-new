/**
 * Elay Digital — Content data
 * Services + portfolio projects. Imagery uses generative SVG art
 * (premium gradient compositions) so the site is self-contained.
 */

export interface ServiceKey {
  key: string
  icon: string // svg path id used by ServiceIcon
  color: 'orange' | 'pink' | 'purple' | 'blue' | 'cyan'
}

export const serviceOrder: ServiceKey[] = [
  { key: 'webdesign', icon: 'web', color: 'orange' },
  { key: 'dev', icon: 'code', color: 'pink' },
  { key: 'branding', icon: 'brand', color: 'purple' },
  { key: 'uiux', icon: 'ux', color: 'blue' },
  { key: 'motion', icon: 'motion', color: 'cyan' },
  { key: 'seo', icon: 'seo', color: 'orange' },
  { key: 'content', icon: 'content', color: 'pink' },
  { key: 'automation', icon: 'auto', color: 'purple' },
  { key: 'ai', icon: 'ai', color: 'blue' },
]

export type PortfolioCategory =
  | 'webdesign'
  | 'development'
  | 'branding'
  | 'motion'
  | 'marketing'

export interface Project {
  id: string
  category: PortfolioCategory
  year: string
  client: string
  title: { fr: string; darija: string }
  desc: { fr: string; darija: string }
  challenge: { fr: string; darija: string }
  solution: { fr: string; darija: string }
  /** Visual art params — rendered by ProjectArt component */
  art: {
    hueA: number
    hueB: number
    hueC: number
    pattern: 'waves' | 'grid' | 'orbs' | 'ribbon' | 'topo' | 'prism'
    tall?: boolean
  }
  gallery: { hueA: number; hueB: number; pattern: Project['art']['pattern'] }[]
}

export const projects: Project[] = [
  {
    id: 'aurora',
    category: 'webdesign',
    year: '2025',
    client: 'Aurora Studio',
    title: { fr: 'Aurora — Plateforme créative', darija: 'Aurora — پلاتفورم إبداعي' },
    desc: {
      fr: 'Une plateforme immersive pour un studio d\'architecture, pensée comme une galerie vivante.',
      darija: 'پلاتفورم غامر لستوديو د\'أركيتيكتور، مفكر بحال ڭالري حية.',
    },
    challenge: {
      fr: 'Restituer la sensibilité d\'un studio d\'architecture sans tomber dans la galerie froide.',
      darija: 'نعكسو حساسية ستوديو د\'أركيتيكتور بلا ماطيحو فڭالري باردة.',
    },
    solution: {
      fr: 'Une direction artistique lumineuse, des transitions scénarisées et un scroll qui devient narration.',
      darija: 'توجيه فني مضيء، ترانزيشن مسرحة و سكرول كيولي حكاية.',
    },
    art: { hueA: 20, hueB: 320, hueC: 200, pattern: 'waves', tall: true },
    gallery: [
      { hueA: 20, hueB: 320, pattern: 'waves' },
      { hueA: 320, hueB: 200, pattern: 'orbs' },
      { hueA: 200, hueB: 20, pattern: 'ribbon' },
    ],
  },
  {
    id: 'meridian',
    category: 'development',
    year: '2025',
    client: 'Meridian Finance',
    title: { fr: 'Meridian — Banking experience', darija: 'Meridian — تجربة بانكار' },
    desc: {
      fr: 'Une interface bancaire premium, rapide et sécurisée, déployée à l\'edge.',
      darija: 'واجهة بانكار بريميوم، سريعة و آمنة، منشورة فالـedge.',
    },
    challenge: {
      fr: 'Réconcilier performance extrême et exigences de sécurité bancaire.',
      darija: 'نوازنو الأداء القاسي و متطلبات الأمان البانكار.',
    },
    solution: {
      fr: 'Architecture edge-first, design system rigoureux et zéro friction pour l\'utilisateur final.',
      darija: 'معمارية edge-first، سيستيم ديزاين صارم و زيرو احتكاك للكليان.',
    },
    art: { hueA: 210, hueB: 260, hueC: 180, pattern: 'grid' },
    gallery: [
      { hueA: 210, hueB: 260, pattern: 'grid' },
      { hueA: 260, hueB: 180, pattern: 'topo' },
      { hueA: 180, hueB: 210, pattern: 'prism' },
    ],
  },
  {
    id: 'solstice',
    category: 'branding',
    year: '2024',
    client: 'Solstice',
    title: { fr: 'Solstice — Identité solaire', darija: 'Solstice — هوية شمسية' },
    desc: {
      fr: 'Une marque énergétique née d\'un seul geste : l\'arc solaire.',
      darija: 'بران طاقي تولد من حركة وحدة: القوس الشمسي.',
    },
    challenge: {
      fr: 'Créer une identité mémorable dans un secteur saturé d\'énergies renouvelables.',
      darija: 'نصاوبو هوية ماكتنساوش فقطاع معبا بطاقة متجددة.',
    },
    solution: {
      fr: 'Un système de marque modulaire, chaud et lumineux, déclinable du logo à l\'espace physique.',
      darija: 'سيستيم بران معياري، دافي و مضيء، كيتجدد من اللوڭو للفضاء الفيزيكي.',
    },
    art: { hueA: 30, hueB: 50, hueC: 350, pattern: 'ribbon', tall: true },
    gallery: [
      { hueA: 30, hueB: 350, pattern: 'ribbon' },
      { hueA: 50, hueB: 30, pattern: 'waves' },
      { hueA: 350, hueB: 50, pattern: 'orbs' },
    ],
  },
  {
    id: 'pulse',
    category: 'motion',
    year: '2025',
    client: 'Pulse Audio',
    title: { fr: 'Pulse — Motion branding', darija: 'Pulse — موشن براندينغ' },
    desc: {
      fr: 'Un langage animé pour une marque audio — le son devient mouvement.',
      darija: 'لوغة متحركة لبران أوديو — الصوت كيولي حركة.',
    },
    challenge: {
      fr: 'Traduire une identité sonore en système visuel vivant et cohérent.',
      darija: 'نرجمو هوية صوتية لسيستيم بصري حي و متناسق.',
    },
    solution: {
      fr: 'Un motion system basé sur l\'onde, déployé sur tous les points de contact animés.',
      darija: 'موشن سيستيم مبني على الموجة، منشور فكل نقاط التماس المتحركة.',
    },
    art: { hueA: 290, hueB: 190, hueC: 330, pattern: 'waves' },
    gallery: [
      { hueA: 290, hueB: 190, pattern: 'waves' },
      { hueA: 330, hueB: 290, pattern: 'grid' },
      { hueA: 190, hueB: 330, pattern: 'prism' },
    ],
  },
  {
    id: 'horizon',
    category: 'marketing',
    year: '2024',
    client: 'Horizon Travel',
    title: { fr: 'Horizon — Campagne digitale', darija: 'Horizon — حملة رقمية' },
    desc: {
      fr: 'Une campagne multi-canal qui transforme le voyage en désir visuel.',
      darija: 'حملة مالتي-كانال كتحول السفر لرغبة بصرية.',
    },
    challenge: {
      fr: 'Relancer une agence de voyage dans un marché hyper-concurrentiel post-pandémie.',
      darija: 'نعاودو نشطو وكالة سفر فسوق فيه زاف منافسة.',
    },
    solution: {
      fr: 'Une narration visuelle sur mesure, du social au site, avec un ROI mesuré et démontré.',
      darija: 'حكاية بصرية مخصوصة، من السوشيال للموقع، مع ROI مقاس و مثبت.',
    },
    art: { hueA: 200, hueB: 30, hueC: 280, pattern: 'topo' },
    gallery: [
      { hueA: 200, hueB: 30, pattern: 'topo' },
      { hueA: 280, hueB: 200, pattern: 'orbs' },
      { hueA: 30, hueB: 280, pattern: 'waves' },
    ],
  },
  {
    id: 'lumen',
    category: 'webdesign',
    year: '2025',
    client: 'Lumen Lighting',
    title: { fr: 'Lumen — E-commerce luminaire', darija: 'Lumen — إي-كومرس ضوئي' },
    desc: {
      fr: 'Un commerce de luminaires où chaque produit devient une mise en lumière.',
      darija: 'كومرس ديال الضاڭات فين كل پروډوي كيولي إضاءة.',
    },
    challenge: {
      fr: 'Vendre des luminaires de design sans image physique — tout passe par le digital.',
      darija: 'نبيعو الضاڭات ديزاين بلا صورة فيزيائية — كلشي كيدي من الرقمي.',
    },
    solution: {
      fr: 'Des fiches produit interactives, un rendu lumière en temps réel et un parcours d\'achat fluide.',
      darija: 'فيش پروڊوي تفاعلية، رندو ضوء فالوقت الحقيقي و مسار شراء سلس.',
    },
    art: { hueA: 45, hueB: 180, hueC: 280, pattern: 'orbs' },
    gallery: [
      { hueA: 45, hueB: 180, pattern: 'orbs' },
      { hueA: 280, hueB: 45, pattern: 'prism' },
      { hueA: 180, hueB: 280, pattern: 'grid' },
    ],
  },
  {
    id: 'vertex',
    category: 'development',
    year: '2024',
    client: 'Vertex SaaS',
    title: { fr: 'Vertex — Dashboard SaaS', darija: 'Vertex — داشبورد SaaS' },
    desc: {
      fr: 'Un tableau de bord analytique élégant pour une plateforme data B2B.',
      darija: 'طابلوب بورد تحليلي أنيق لپلاتفورم داتا B2B.',
    },
    challenge: {
      fr: 'Rendre la data complexe lisible sans sacrifier la profondeur fonctionnelle.',
      darija: 'نخليو الداتا المعقدة قابلة للقراءة بلا ماضحيو العمق الوظيفي.',
    },
    solution: {
      fr: 'Une hiérarchie visuelle rigoureuse, des composants data-viz sur mesure et un design system évolutif.',
      darija: 'ترات بصري صارم، كومبوزان داتا-ڤيز مخصوص و سيستيم ديزاين متطور.',
    },
    art: { hueA: 250, hueB: 190, hueC: 300, pattern: 'grid' },
    gallery: [
      { hueA: 250, hueB: 190, pattern: 'grid' },
      { hueA: 300, hueB: 250, pattern: 'topo' },
      { hueA: 190, hueB: 300, pattern: 'ribbon' },
    ],
  },
  {
    id: 'kaava',
    category: 'branding',
    year: '2025',
    client: 'Kaava Coffee',
    title: { fr: 'Kaava — Marque café', darija: 'Kaava — بران قهوة' },
    desc: {
      fr: 'Une marque de café specialty, chaleureuse et radicale à la fois.',
      darija: 'بران قهوة سبيشيالتي، دافي و راديكال فنفس الوقت.',
    },
    challenge: {
      fr: 'Se démarquer dans un marché du café specialty de plus en plus saturé.',
      darija: 'نميزو راسنا فسوق القهوة سبيشيالتي المعمار بالزاف.',
    },
    solution: {
      fr: 'Une identité typographique audacieuse, une palette terre et un packaging qui se décline en collection.',
      darija: 'هوية تايپوغرافية جريئة، باليت أرض و باكاكنغ كيتجدد فكولكسيون.',
    },
    art: { hueA: 25, hueB: 15, hueC: 40, pattern: 'topo', tall: true },
    gallery: [
      { hueA: 25, hueB: 15, pattern: 'topo' },
      { hueA: 40, hueB: 25, pattern: 'ribbon' },
      { hueA: 15, hueB: 40, pattern: 'waves' },
    ],
  },
  {
    id: 'echo',
    category: 'motion',
    year: '2024',
    client: 'Echo Festival',
    title: { fr: 'Echo — Habillage festival', darija: 'Echo — تغليف مهرجان' },
    desc: {
      fr: 'L\'habillage visuel et animé d\'un festival de musique électronique.',
      darija: 'التغليف البصري و المتحرك لمهرجان موسيقى إلكترونية.',
    },
    challenge: {
      fr: 'Créer une identité animée qui survive à 40 artistes et 3 jours de live.',
      darija: 'نصاوبو هوية متحركة كتقاوم 40 فنان و 3 أيام لايف.',
    },
    solution: {
      fr: 'Un système génératif audio-réactif, décliné sur écrans, social et scène.',
      darija: 'سيستيم چينيراتيف أوديو-رياكتيڤ، كيتجدد على الشاشات و السوشيال و الساحة.',
    },
    art: { hueA: 310, hueB: 200, hueC: 260, pattern: 'prism' },
    gallery: [
      { hueA: 310, hueB: 200, pattern: 'prism' },
      { hueA: 260, hueB: 310, pattern: 'waves' },
      { hueA: 200, hueB: 260, pattern: 'orbs' },
    ],
  },
  {
    id: 'drift',
    category: 'marketing',
    year: '2025',
    client: 'Drift Surf',
    title: { fr: 'Drift — Lancement produit', darija: 'Drift — إطلاق پروډوي' },
    desc: {
      fr: 'Le lancement digital d\'une marque de surfwear premium.',
      darija: 'الإطلاق الرقمي لبران سورفوير بريميوم.',
    },
    challenge: {
      fr: 'Lancer une nouvelle marque avec un budget maîtrisé et un fort impact.',
      darija: 'نطلقو بران جديد ببودج maîtrisé و أثر قوي.',
    },
    solution: {
      fr: 'Une stratégie contenu + influence + site, orchestrée sur 8 semaines.',
      darija: 'ستراتيجية محتوى + إنفلوونس + موقع، منسقة على 8 سامانات.',
    },
    art: { hueA: 175, hueB: 195, hueC: 30, pattern: 'waves' },
    gallery: [
      { hueA: 175, hueB: 195, pattern: 'waves' },
      { hueA: 30, hueB: 175, pattern: 'orbs' },
      { hueA: 195, hueB: 30, pattern: 'topo' },
    ],
  },
]

export const portfolioCategories: { key: PortfolioCategory | 'all'; }[] = [
  { key: 'all' },
  { key: 'webdesign' },
  { key: 'development' },
  { key: 'branding' },
  { key: 'motion' },
  { key: 'marketing' },
]
