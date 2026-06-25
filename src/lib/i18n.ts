/**
 * Elay Digital — i18n
 * Languages: French (fr) & Moroccan Darija (ar-darija).
 * Real-time switching, no reload. Animated at the UI layer.
 */

export type Lang = 'fr' | 'darija'

export interface Dict {
  nav: {
    services: string
    work: string
    process: string
    studio: string
    partners: string
    contact: string
  }
  hero: {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    titleLine3: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
    scroll: string
  }
  services: {
    eyebrow: string
    title: string
    subtitle: string
    learnMore: string
    close: string
    deliverables: string
    items: Record<string, { name: string; tagline: string; desc: string; detail: string; deliverables: string[] }>
  }
  portfolio: {
    eyebrow: string
    title: string
    subtitle: string
    all: string
    categories: Record<string, string>
    challenge: string
    solution: string
    gallery: string
    next: string
    prev: string
    close: string
    viewProject: string
  }
  strategy: {
    eyebrow: string
    title: string
    subtitle: string
    steps: Record<string, { title: string; desc: string }>
  }
  experience: {
    eyebrow: string
    title: string
    subtitle: string
    metrics: { value: string; label: string }[]
    capabilities: string[]
  }
  partners: {
    eyebrow: string
    title: string
    subtitle: string
    geocycle: { name: string; sector: string; note: string }
    inwi: { name: string; sector: string; note: string }
    trust: string
  }
  build: {
    eyebrow: string
    title: string
    subtitle: string
    email: string
    phone: string
    whatsapp: string
    location: string
    locationValue: string
    cta: string
    available: string
  }
  footer: {
    tagline: string
    rights: string
    madeWith: string
  }
}

export const dictionaries: Record<Lang, Dict> = {
  fr: {
    nav: {
      services: 'Services',
      work: 'Projets',
      process: 'Process',
      studio: 'Studio',
      partners: 'Partenaires',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Studio de création digitale',
      titleLine1: 'Nous façonnons',
      titleLine2: 'des expériences',
      titleLine3: 'd\'exception',
      subtitle:
        'Une agence créative premium. Web, branding, motion design & intelligence artificielle — pensés comme une œuvre digitale.',
      ctaPrimary: 'Découvrir nos projets',
      ctaSecondary: 'Parler de votre projet',
      scroll: 'Défiler',
    },
    services: {
      eyebrow: 'Nos expertises',
      title: 'Un écosystème créatif complet',
      subtitle: 'Neuf savoir-faire, une seule vision. Chaque service est un métier maîtrisé.',
      learnMore: 'En savoir plus',
      close: 'Fermer',
      deliverables: 'Ce que nous livrons',
      items: {
        webdesign: {
          name: 'Web Design',
          tagline: 'L\'art de l\'interface',
          desc: 'Des interfaces qui racontent une histoire et guident l\'œil avec intention.',
          detail:
            'Chaque pixel est pensé pour servir la marque. Nous composons des grilles vivantes, des hiérarchies claires et des micro-interactions qui transforment la navigation en plaisir.',
          deliverables: ['Direction visuelle', 'Design system', 'Prototypage interactif', 'Maquettes haute fidélité'],
        },
        dev: {
          name: 'Développement Web',
          tagline: 'Performance & précision',
          desc: 'Du code propre, rapide et durable. Edge-first, pensé pour l\'échelle.',
          detail:
            'Nous construisons sur les technologies edge les plus avancées. Vitesse extrême, SEO irréprochable et architectures maintenables.',
          deliverables: ['Sites & applications', 'E-commerce', 'Headless CMS', 'Optimisation performance'],
        },
        branding: {
          name: 'Branding',
          tagline: 'L\'âme de la marque',
          desc: 'Des identités qui se reconnaissent au premier regard.',
          detail:
            'Logo, palette, typographie et ton de voix — nous orchestrons un système cohérent qui rend la marque inoubliable sur tous les points de contact.',
          deliverables: ['Identité visuelle', 'Charte de marque', 'Naming', 'Guidelines complètes'],
        },
        uiux: {
          name: 'UI / UX',
          tagline: 'L\'humain au centre',
          desc: 'Des parcours fluides, intuitifs, qui convertissent et fidélisent.',
          detail:
            'Recherche, wireframes, tests utilisateurs et architecture de l\'information. Nous éliminons la friction pour révéler l\'essentiel.',
          deliverables: ['Audit UX', 'Wireframing', 'Design d\'interaction', 'Tests & itérations'],
        },
        motion: {
          name: 'Motion Design',
          tagline: 'Le mouvement qui parle',
          desc: 'Des animations qui donnent une voix et un rythme à la marque.',
          detail:
            'Du micro-mouvement à la direction artistique animée. Nous créons des séquences qui captent l\'attention et prolongent l\'émotion.',
          deliverables: ['Motion branding', 'Vidéos produits', 'Animations 3D', 'Habillage digital'],
        },
        seo: {
          name: 'SEO',
          tagline: 'Visible, durablement',
          desc: 'Une présence organique construite pour le long terme.',
          detail:
            'Technique, contenu et autorité. Nous alignons les trois leviers pour une visibilité qui grandit avec votre marque.',
          deliverables: ['Audit technique', 'Stratégie de contenu', 'Optimisation on-page', 'Suivi & reporting'],
        },
        content: {
          name: 'Création de Contenu',
          tagline: 'Des histoires qui marquent',
          desc: 'Photographie, vidéo et copywriting au service du récit de marque.',
          detail:
            'Nous produisons des contenus visuels et textuels qui incarnent la marque et résonnent avec votre audience, sur chaque canal.',
          deliverables: ['Direction artistique', 'Shooting photo/vidéo', 'Copywriting', 'Stratégie éditoriale'],
        },
        automation: {
          name: 'Automation',
          tagline: 'Le temps retrouvé',
          desc: 'Des processus automatisés qui libèrent votre équipe.',
          detail:
            'Workflows, intégrations et pipelines. Nous connectons vos outils pour que tout fonctionne ensemble, sans effort manuel.',
          deliverables: ['Workflows sur-mesure', 'Intégrations API', 'Pipelines no-code', 'Reporting automatisé'],
        },
        ai: {
          name: 'Intégration IA',
          tagline: 'L\'intelligence augmentée',
          desc: 'L\'IA au cœur de vos produits, de façon utile et élégante.',
          detail:
            'Chatbots, assistants, génération de contenu et analyse prédictive. Nous intégrons l\'IA là où elle crée de la vraie valeur.',
          deliverables: ['Assistants conversationnels', 'Génération de contenu', 'Recherche sémantique', 'Analyse de données'],
        },
      },
    },
    portfolio: {
      eyebrow: 'Sélection de travaux',
      title: 'Des projets qui parlent d\'eux-mêmes',
      subtitle: 'Une galerie pensée comme une exposition. Chaque projet, une histoire visuelle.',
      all: 'Tout',
      categories: {
        webdesign: 'Web Design',
        development: 'Développement',
        branding: 'Branding',
        motion: 'Motion Design',
        marketing: 'Marketing',
      },
      challenge: 'Le défi',
      solution: 'La solution',
      gallery: 'Galerie',
      next: 'Suivant',
      prev: 'Précédent',
      close: 'Fermer',
      viewProject: 'Voir',
    },
    strategy: {
      eyebrow: 'Notre méthode',
      title: 'Du concept à l\'impact',
      subtitle: 'Un process en six mouvements, pensé comme une partition.',
      steps: {
        discovery: { title: 'Discovery', desc: 'Écouter, comprendre, cartographier votre univers.' },
        strategy: { title: 'Strategy', desc: 'Définir le cap, le positionnement et les ambitions.' },
        design: { title: 'Design', desc: 'Donner forme à l\'idée, itérer jusqu\'à l\'évidence.' },
        build: { title: 'Build', desc: 'Construire avec précision, performance et soin.' },
        launch: { title: 'Launch', desc: 'Révéler le projet au monde, avec rythme et impact.' },
        growth: { title: 'Growth', desc: 'Cultiver, mesurer et faire grandir dans la durée.' },
      },
    },
    experience: {
      eyebrow: 'Le studio',
      title: 'L\'expertise au service de l\'impact',
      subtitle: 'Des chiffres qui traduisent une obsession : la qualité.',
      metrics: [
        { value: '120', label: 'Projets livrés' },
        { value: '9', label: 'Expertises' },
        { value: '40+', label: 'Clients satisfaits' },
        { value: '8', label: 'Ans d\'expérience' },
      ],
      capabilities: [
        'Stratégie de marque',
        'Design & développement',
        'Motion & 3D',
        'Performance & SEO',
        'Intelligence artificielle',
        'Automation',
      ],
    },
    partners: {
      eyebrow: 'Ils nous font confiance',
      title: 'Des partenaires d\'exception',
      subtitle: 'Des collaborations qui ont du sens et qui durent.',
      geocycle: { name: 'Geocycle', sector: 'Industrie & durabilité', note: 'Solutions environnementales de pointe.' },
      inwi: { name: 'Inwi', sector: 'Télécoms & digital', note: 'L\'opérateur qui connecte le Maroc.' },
      trust: 'Confiance & long terme',
    },
    build: {
      eyebrow: 'Construisons ensemble',
      title: 'Construisons quelque chose d\'exceptionnel',
      subtitle:
        'Pas une transaction. Une collaboration. Parlons de votre vision et voyons ensemble ce que nous pouvons créer.',
      email: 'Email',
      phone: 'Téléphone',
      whatsapp: 'WhatsApp',
      location: 'Localisation',
      locationValue: 'Casablanca, Maroc',
      cta: 'Démarrer une conversation',
      available: 'Disponible pour de nouveaux projets',
    },
    footer: {
      tagline: 'Studio de création digitale premium.',
      rights: 'Tous droits réservés.',
      madeWith: 'Conçu avec soin au Maroc',
    },
  },

  darija: {
    nav: {
      services: 'خدمات',
      work: 'خدمة',
      process: 'طريقة',
      studio: 'ستوديو',
      partners: 'شركاء',
      contact: 'تواصل',
    },
    hero: {
      eyebrow: 'ستوديو ديال الإبداع الرقمي',
      titleLine1: 'كنا نصاوبو',
      titleLine2: 'تجارب',
      titleLine3: 'استثنائية',
      subtitle:
        'وكالة إبداعية بريميوم. الويب، البراندينغ، الموشن ديزاين و الذكاء الاصطناعي — مفكرين بحال تحفة رقمية.',
      ctaPrimary: 'شوف البروجي ديالنا',
      ctaSecondary: 'هضرو معايا على بروجي ديالك',
      scroll: 'سكرولي',
    },
    services: {
      eyebrow: 'الخبرة ديالنا',
      title: 'نظام إبداعي كامل',
      subtitle: 'تسع خبرات، رؤية وحدة. كل خدمة هي مهارة متقنة.',
      learnMore: 'اعرف أكثر',
      close: 'سد',
      deliverables: 'وشنقدم ليك',
      items: {
        webdesign: {
          name: 'ويب ديزاين',
          tagline: 'فن الواجهة',
          desc: 'واجهات كتحكي قصة و كتقود العين بنية.',
          detail:
            'كل پيكسل مفكر باش يخدم البران. كنركبوڭ گري حية، ترات واضحة و مايكرو-أتراكشن كتحول التصفح لمتعة.',
          deliverables: ['توجيه بصري', 'سيستيم ديزاين', 'پروتوطيپ تفاعلي', 'ماكيت أوت فيديليتي'],
        },
        dev: {
          name: 'تطوير الويب',
          tagline: 'أداء و دقة',
          desc: 'كود نقي، سريع و دائم. Edge-first، مفكر للنمو.',
          detail:
            'كنبنيو على أحدث التقنيات edge. سرعة قصوى، SEO نقي و بنية يسهل الحفاظ عليها.',
          deliverables: ['مواقع و تطبيقات', 'إي-كومرس', 'Headless CMS', 'تحسين الأداء'],
        },
        branding: {
          name: 'براندينغ',
          tagline: 'روح البران',
          desc: 'هويات كتتعرف من أول نظرة.',
          detail:
            'لوڭو، ألوان، تايپوغرافي و طون — كنسقو سيستيم متناسق كيخلق البران لا يُنسى فكل نقطة تماس.',
          deliverables: ['هوية بصرية', 'شارط بران', 'نمنغ', 'ڭيد لاين كامل'],
        },
        uiux: {
          name: 'UI / UX',
          tagline: 'الإنسان فالمركز',
          desc: 'مسارات سلسة، بديهية، كتحولل و كتولي الولاء.',
          detail:
            'ريتشي، وايرفريم، تيست و معمارية المعلومات. كنحيدو الاحتكاك باش نوري الجوهري.',
          deliverables: ['أوديت UX', 'وايرفرامنغ', 'ديزاين التفاعل', 'تيست و تكرار'],
        },
        motion: {
          name: 'موشن ديزاين',
          tagline: 'الحركة كتهضر',
          desc: 'أنيميشن كيعطي للبران صوت و إيقاع.',
          detail:
            'من مايكرو-موفمانت للتوجيه الفني المتحرك. كنصاوبو تسلسلات كتجيب الأنتباه و كتمد الإحساس.',
          deliverables: ['موشن براندينغ', 'فيديو پروډوي', 'أنيميشن 3D', 'تغليف رقمي'],
        },
        seo: {
          name: 'SEO',
          tagline: 'ظاهر، بشكل دائم',
          desc: 'حضور أورڭانيك مبني على المدى البعيد.',
          detail:
            'تقنية، محتوى و أوتوريتي. كنوازنو التلاتة باش نطلعو الظهور كيكبر مع البران ديالك.',
          deliverables: ['أوديت تقني', 'ستراتيجية محتوى', 'تحسين أون-پاج', 'متابعة و رابورطنغ'],
        },
        content: {
          name: 'خلق المحتوى',
          tagline: 'قصص كتبقى',
          desc: 'فوطوغرافي، فيديو و كوپي رايتنغ لخدمة حكاية البران.',
          detail:
            'كنتاجو محتوى بصري و نصي كيجسد البران و كيتفاعل مع الجمهور ديالك فكل قناة.',
          deliverables: ['توجيه فني', 'شوطنغ فوطو/فيديو', 'كوپي رايتنغ', 'ستراتيجية تحريرية'],
        },
        automation: {
          name: 'أوتوماتيساسيون',
          tagline: 'الوقت اللي رجع',
          desc: 'پروسيس أوتوماتيك كيحرر الفريق ديالك.',
          detail:
            'ووركفلو، إنتغراسيون و بايپلاين. كنربطو الأدوات ديالك باش كلشي يخدم مع بعضياتو، بلا مجهود.',
          deliverables: ['ووركفلو مخصوص', 'إنتغراسيون API', 'بايپلاين نو-كود', 'رابورطنغ أوتوماتيك'],
        },
        ai: {
          name: 'دمج الذكاء الاصطناعي',
          tagline: 'الذكاء المضاعف',
          desc: 'الـAI فقلب المنتجات ديالك، بشكل مفيد و أنيق.',
          detail:
            'شاتبوت، أسستانت، توليد محتوى و تحليل تنبؤي. كندمجو الـAI فين كيصاوب قيمة حقيقية.',
          deliverables: ['أسستانت محادثة', 'توليد محتوى', 'بحث دلالي', 'تحليل داتا'],
        },
      },
    },
    portfolio: {
      eyebrow: 'مختار من الخدم',
      title: 'بروجي كيهضرو على راسهم',
      subtitle: 'ڭالري مفكرة بحال معرض. كل بروجي، حكاية بصرية.',
      all: 'الكل',
      categories: {
        webdesign: 'ويب ديزاين',
        development: 'تطوير',
        branding: 'براندينغ',
        motion: 'موشن ديزاين',
        marketing: 'ماركيتنغ',
      },
      challenge: 'التحدي',
      solution: 'الحل',
      gallery: 'ڭالري',
      next: 'التالي',
      prev: 'السابق',
      close: 'سد',
      viewProject: 'شوف',
    },
    strategy: {
      eyebrow: 'الطريقة ديالنا',
      title: 'من الفكرة للأثر',
      subtitle: 'پروسيس فستة حركات، مفكر بحال پارتيتور.',
      steps: {
        discovery: { title: 'Discovery', desc: 'نسمعو، نفهمو، نرسمو الخريطة ديال العالم ديالك.' },
        strategy: { title: 'Strategy', desc: 'نحددو المسار، الپوزيسيونمونغ و الطموح.' },
        design: { title: 'Design', desc: 'نعطيو شكل للفكرة، نكررو حتى للبداهة.' },
        build: { title: 'Build', desc: 'نبنيو بدقة، أداء و عناية.' },
        launch: { title: 'Launch', desc: 'نكشفو البروجي للعالم، بإيقاع و أثر.' },
        growth: { title: 'Growth', desc: 'نعتنيو، نقيسو و نكبرو على المدى.' },
      },
    },
    experience: {
      eyebrow: 'الستوديو',
      title: 'الخبرة فخدمة الأثر',
      subtitle: 'أرقام كترجم هوس: الجودة.',
      metrics: [
        { value: '120', label: 'بروجي تسليم' },
        { value: '9', label: 'خبرات' },
        { value: '40+', label: 'كليان راضي' },
        { value: '8', label: 'سنوات خبرة' },
      ],
      capabilities: [
        'ستراتيجية البران',
        'ديزاين و تطوير',
        'موشن و 3D',
        'أداء و SEO',
        'ذكاء اصطناعي',
        'أوتوماتيساسيون',
      ],
    },
    partners: {
      eyebrow: 'كيثقو فينا',
      title: 'شركاء استثنائيون',
      subtitle: 'تعاونات عندها معنى و كتدوم.',
      geocycle: { name: 'Geocycle', sector: 'صناعة و استدامة', note: 'حلول بيئية متقدمة.' },
      inwi: { name: 'Inwi', sector: 'تيليكوم و رقمي', note: 'الأوپراتور كيربط المغرب.' },
      trust: 'ثقة و مدى طويل',
    },
    build: {
      eyebrow: 'نبنيو مع بعض',
      title: 'نبنيو شي حاجة استثنائية',
      subtitle:
        'ماشي تعامل. تعاون. هضرو على الرؤية ديالك و نشوفو وشنقدر نصاوبو مع بعض.',
      email: 'إيميل',
      phone: 'تيليفون',
      whatsapp: 'واتساب',
      location: 'الموقع',
      locationValue: 'الدار البيضاء، المغرب',
      cta: 'بدا موهضة',
      available: 'متاح لبروجي جداد',
    },
    footer: {
      tagline: 'ستوديو ديال الإبداع الرقمي بريميوم.',
      rights: 'جميع الحقوق محفوظة.',
      madeWith: 'تصاوب بعناية فالمغرب',
    },
  },
}

export const defaultLang: Lang = 'fr'
