/**
 * =====================================================================
 *  i18n.js : traductions du site entreprise (anglais, français, espagnol)
 * =====================================================================
 *  Même fonctionnement que le site CV (abryckaert.github.io) :
 *   - Dans index.html, chaque texte traduisible porte data-i18n="cle".
 *   - L'objet `translations` contient, pour chaque langue, la valeur de
 *     chaque clé. Une même clé doit exister dans les TROIS langues.
 *   - Choix de la langue : français -> fr, espagnol ou Amérique latine
 *     -> es, sinon en. Le choix fait avec le menu est retenu pendant la visite.
 *   - Clés « biz.* » : propres à ce site. Clés « company.* » : reprises
 *     de l'ancienne section Entreprise. Autres clés : reprises du CV.
 *   - data-i18n-html : la valeur peut contenir du HTML (\n -> <br>).
 *   - data-i18n-typed-items : liste « a, b, c » pour le texte animé.
 *  Après une modification, augmenter le « ?v= » de i18n.js dans index.html.
 * =====================================================================
 */

const translations = {
  /* ============================ ANGLAIS ============================ */
  en: {
    // Repris du site CV (menu, thème, portfolio, contact)
    'nav.home': 'Home',
    'nav.contact': 'Contact',
    'theme.toggle': 'Switch light / dark theme',
    'about.degree.value': 'Computer Science Engineer',
    'portfolio.filter.all': 'All',
    'portfolio.filter.software': 'Software',
    'portfolio.filter.web': 'Web',
    'portfolio.aepf.title': 'Website for Polynesian Association',
    'portfolio.aepf.lightbox': 'Website developed with Silex, an open-source website maker',
    'portfolio.pikawa.title': 'Connected Coffee Machine "Pikawa"',
    'portfolio.pikawa.lightbox': 'Developed in C++ with QT Creator framework during my 2-year diploma project',
    'portfolio.levigneux.title': 'Le Vigneux Vin',
    'portfolio.levigneux.lightbox': 'Website created with ASP.NET, enabling the winemaker to add and manage their wines',
    'portfolio.hr.title': 'Internal HR Management Tool',
    'portfolio.hr.lightbox': 'Detailed description of the project',
    'portfolio.bimmer.title': 'Bimmer Buyer',
    'portfolio.bimmer.lightbox': 'Node.js / Express / MySQL application with a back office and OWASP-based security',
    'portfolio.lazone.title': 'LAZONE',
    'portfolio.lazone.lightbox': 'Custom e-commerce marketplace with authentication, product catalog, cart, favorites, comments, orders and admin back office',
    'portfolio.seeMore': 'See more',
    'contact.title': 'Contact',
    'contact.location': 'Location:',
    'contact.email': 'Email:',
    'contact.call': 'Call:',

    // Informations de l'entreprise (sauvegarde section-entreprise.zip)
    'company.cybersecurity.title': 'Cybersecurity',
    'company.ai.title': 'Artificial Intelligence and Automation',
    'company.development.title': 'Application Development',
    'company.systems.title': 'IT Systems and Networks',
    'company.location': 'Location:',
    'company.location.value': 'Avignon, France - Remote services available',
    'company.status': 'Business status:',
    'company.status.value': 'French micro-enterprise - Freelance',
    'company.siren': 'SIREN:',
    'company.siret': 'SIRET:',
    'company.information.title': 'Business Information',

    // Site entreprise
    'biz.nav.services': 'Services',
    'biz.nav.method': 'Approach',
    'biz.nav.about': 'Why me',
    'biz.nav.work': 'Work',
    'biz.nav.info': 'Company',
    'biz.hero.kicker': 'Freelance IT · Avignon & remote',
    'biz.hero.tagline': 'Flexible IT expertise, when you need it.',
    'biz.hero.quote': 'Request a quote',
    'biz.services.title': 'Services',
    'biz.services.subtitle': 'Four areas of expertise, for businesses, non-profits and independent professionals.',
    'biz.cyber.short': 'Vulnerability analysis, risk assessment, application and network security, code review and security awareness for your teams.',
    'biz.cyber.tag1': 'Audit',
    'biz.cyber.tag2': 'Awareness',
    'biz.ai.short': 'Autonomous agents, RAG systems, chatbots and automated document processing. Business process automation with N8N and APIs.',
    'biz.ai.tag1': 'AI agents',
    'biz.dev.short': 'Tailor-made web applications, software and tools: front-end, back-end, APIs, databases, Docker, testing, deployment and maintenance.',
    'biz.dev.tag1': 'Databases',
    'biz.sys.short': 'Installation, administration and security of your workstations, servers and networks. Incident diagnosis, monitoring and user support.',
    'biz.sys.tag1': 'Networks',
    'biz.sys.tag2': 'Workstations',
    'biz.sys.tag3': 'Monitoring',
    'biz.method.title': 'Approach',
    'biz.method.subtitle': 'A simple, transparent process, from the first call to delivery.',
    'biz.step1.title': 'Discussion',
    'biz.step1.text': 'We talk about your needs, your context and your constraints.',
    'biz.step2.title': 'Proposal',
    'biz.step2.text': 'You receive a clear proposal: scope, schedule and quote.',
    'biz.step3.title': 'Delivery',
    'biz.step3.text': 'The work moves forward step by step, with regular check-ins to validate together.',
    'biz.step4.title': 'Handover and follow-up',
    'biz.step4.text': 'Documented handover, then maintenance and improvements if you wish.',
    'biz.about.title': 'Why me',
    'biz.about.subtitle': 'One engineer, one point of contact',
    'biz.about.text': 'As a computer engineer, I have worked in cybersecurity and artificial intelligence for demanding organizations. I now put this experience to work on your projects, with a single point of contact from start to finish.',
    'biz.about.degree': 'Degree:',
    'biz.about.experience': 'Experience:',
    'biz.about.languages': 'Languages:',
    'biz.about.languages.value': 'French, English, Spanish',
    'biz.about.logos': 'Previous experience',
    'biz.work.title': 'Work',
    'biz.work.subtitle': 'A selection of delivered projects: websites, applications and custom software.',
    'biz.cta.title': 'Let\'s talk about your project',
    'biz.cta.text': 'Describe your needs in a few lines and I will get back to you with a proposal.',
  },
  /* ============================ FRANÇAIS ============================ */
  fr: {
    // Repris du site CV (menu, thème, portfolio, contact)
    'nav.home': 'Accueil',
    'nav.contact': 'Contact',
    'theme.toggle': 'Changer de thème (clair / sombre)',
    'about.degree.value': 'Ingénieur informatique',
    'portfolio.filter.all': 'Tous',
    'portfolio.filter.software': 'Logiciel',
    'portfolio.filter.web': 'Web',
    'portfolio.aepf.title': 'Site web pour l\'Association Polynésienne',
    'portfolio.aepf.lightbox': 'Site web développé avec Silex, un créateur de sites web open-source',
    'portfolio.pikawa.title': 'Machine à café connectée "Pikawa"',
    'portfolio.pikawa.lightbox': 'Développé en C++ avec le framework QT Creator lors de mon projet de diplôme de 2 ans',
    'portfolio.levigneux.title': 'Le Vigneux Vin',
    'portfolio.levigneux.lightbox': 'Site web créé avec ASP.NET, permettant au viticulteur d\'ajouter et de gérer ses vins',
    'portfolio.hr.title': 'Outil de gestion RH interne',
    'portfolio.hr.lightbox': 'Description détaillée du projet',
    'portfolio.bimmer.title': 'Bimmer Buyer',
    'portfolio.bimmer.lightbox': 'Application Node.js / Express / MySQL avec back office et sécurité basée sur l\'OWASP',
    'portfolio.lazone.title': 'LAZONE',
    'portfolio.lazone.lightbox': 'Marketplace e-commerce sur mesure avec authentification, catalogue produits, panier, favoris, commentaires, commandes et back office admin',
    'portfolio.seeMore': 'Voir plus',
    'contact.title': 'Contact',
    'contact.location': 'Localisation:',
    'contact.email': 'Email:',
    'contact.call': 'Téléphone:',

    // Informations de l'entreprise (sauvegarde section-entreprise.zip)
    'company.cybersecurity.title': 'Cybersécurité',
    'company.ai.title': 'Intelligence artificielle et automatisation',
    'company.development.title': 'Développement d\'applications',
    'company.systems.title': 'Systèmes et réseaux informatiques',
    'company.location': 'Localisation :',
    'company.location.value': 'Avignon, France - Services à distance disponibles',
    'company.status': 'Statut de l\'entreprise :',
    'company.status.value': 'Micro-entreprise française - Freelance',
    'company.siren': 'SIREN :',
    'company.siret': 'SIRET :',
    'company.information.title': 'Informations de l\'entreprise',

    // Site entreprise
    'biz.nav.services': 'Services',
    'biz.nav.method': 'Méthode',
    'biz.nav.about': 'Pourquoi moi',
    'biz.nav.work': 'Réalisations',
    'biz.nav.info': 'Entreprise',
    'biz.hero.kicker': 'Freelance IT · Avignon & à distance',
    'biz.hero.tagline': 'L\'expertise IT flexible, quand vous en avez besoin.',
    'biz.hero.quote': 'Demander un devis',
    'biz.services.title': 'Services',
    'biz.services.subtitle': 'Quatre domaines d\'expertise, pour les entreprises, associations et indépendants.',
    'biz.cyber.short': 'Analyse de vulnérabilités, évaluation des risques, sécurisation des applications et des réseaux, revue de code et sensibilisation de vos équipes.',
    'biz.cyber.tag1': 'Audit',
    'biz.cyber.tag2': 'Sensibilisation',
    'biz.ai.short': 'Agents autonomes, systèmes RAG, chatbots et traitement automatique de documents. Automatisation de vos processus avec N8N et des API.',
    'biz.ai.tag1': 'Agents IA',
    'biz.dev.short': 'Applications web, logiciels et outils sur mesure : front-end, back-end, API, bases de données, Docker, tests, déploiement et maintenance.',
    'biz.dev.tag1': 'Bases de données',
    'biz.sys.short': 'Installation, administration et sécurisation de vos postes, serveurs et réseaux. Diagnostic d\'incidents, supervision et support utilisateurs.',
    'biz.sys.tag1': 'Réseaux',
    'biz.sys.tag2': 'Postes de travail',
    'biz.sys.tag3': 'Supervision',
    'biz.method.title': 'Méthode',
    'biz.method.subtitle': 'Une démarche simple et transparente, du premier échange à la livraison.',
    'biz.step1.title': 'Échange',
    'biz.step1.text': 'On discute de votre besoin, de votre contexte et de vos contraintes.',
    'biz.step2.title': 'Proposition',
    'biz.step2.text': 'Vous recevez une proposition claire : périmètre, planning et devis.',
    'biz.step3.title': 'Réalisation',
    'biz.step3.text': 'Le travail avance par étapes, avec des points réguliers pour valider ensemble.',
    'biz.step4.title': 'Livraison et suivi',
    'biz.step4.text': 'Livraison documentée, puis maintenance et évolutions si vous le souhaitez.',
    'biz.about.title': 'Pourquoi moi',
    'biz.about.subtitle': 'Un ingénieur, un interlocuteur unique',
    'biz.about.text': 'Ingénieur en informatique, j\'ai travaillé en cybersécurité et en intelligence artificielle pour des organisations exigeantes. Je mets aujourd\'hui cette expérience au service de vos projets, avec un seul interlocuteur du début à la fin.',
    'biz.about.degree': 'Diplôme :',
    'biz.about.experience': 'Expérience :',
    'biz.about.languages': 'Langues :',
    'biz.about.languages.value': 'français, anglais, espagnol',
    'biz.about.logos': 'Expériences précédentes',
    'biz.work.title': 'Réalisations',
    'biz.work.subtitle': 'Une sélection de projets livrés : sites web, applications et logiciels sur mesure.',
    'biz.cta.title': 'Parlons de votre projet',
    'biz.cta.text': 'Décrivez votre besoin en quelques lignes : je reviens vers vous avec une proposition.',
  },
  /* ============================ ESPAGNOL ============================ */
  es: {
    // Repris du site CV (menu, thème, portfolio, contact)
    'nav.home': 'Inicio',
    'nav.contact': 'Contacto',
    'theme.toggle': 'Cambiar tema (claro / oscuro)',
    'about.degree.value': 'Ingeniero informático',
    'portfolio.filter.all': 'Todos',
    'portfolio.filter.software': 'Software',
    'portfolio.filter.web': 'Web',
    'portfolio.aepf.title': 'Sitio web para la Asociación Polinesia',
    'portfolio.aepf.lightbox': 'Sitio web desarrollado con Silex, un creador de sitios web de código abierto',
    'portfolio.pikawa.title': 'Máquina de café conectada "Pikawa"',
    'portfolio.pikawa.lightbox': 'Desarrollado en C++ con el framework QT Creator durante mi proyecto de diploma de 2 años',
    'portfolio.levigneux.title': 'Le Vigneux Vin',
    'portfolio.levigneux.lightbox': 'Sitio web creado con ASP.NET, permitiendo al viticultor agregar y gestionar sus vinos',
    'portfolio.hr.title': 'Herramienta de gestión de RRHH interna',
    'portfolio.hr.lightbox': 'Descripción detallada del proyecto',
    'portfolio.bimmer.title': 'Bimmer Buyer',
    'portfolio.bimmer.lightbox': 'Aplicación Node.js / Express / MySQL con back office y seguridad basada en OWASP',
    'portfolio.lazone.title': 'LAZONE',
    'portfolio.lazone.lightbox': 'Marketplace e-commerce a medida con autenticación, catálogo de productos, carrito, favoritos, comentarios, pedidos y back office de administración',
    'portfolio.seeMore': 'Ver más',
    'contact.title': 'Contacto',
    'contact.location': 'Ubicación:',
    'contact.email': 'Email:',
    'contact.call': 'Llamar:',

    // Informations de l'entreprise (sauvegarde section-entreprise.zip)
    'company.cybersecurity.title': 'Ciberseguridad',
    'company.ai.title': 'Inteligencia artificial y automatización',
    'company.development.title': 'Desarrollo de aplicaciones',
    'company.systems.title': 'Sistemas y redes informáticas',
    'company.location': 'Ubicación:',
    'company.location.value': 'Avignon, Francia - Servicios a distancia disponibles',
    'company.status': 'Estado de la empresa:',
    'company.status.value': 'Microempresa francesa - Freelance',
    'company.siren': 'SIREN:',
    'company.siret': 'SIRET:',
    'company.information.title': 'Información de la empresa',

    // Site entreprise
    'biz.nav.services': 'Servicios',
    'biz.nav.method': 'Método',
    'biz.nav.about': 'Por qué yo',
    'biz.nav.work': 'Proyectos',
    'biz.nav.info': 'Empresa',
    'biz.hero.kicker': 'Freelance IT · Aviñón y a distancia',
    'biz.hero.tagline': 'Experiencia IT flexible, cuando la necesitas.',
    'biz.hero.quote': 'Pedir un presupuesto',
    'biz.services.title': 'Servicios',
    'biz.services.subtitle': 'Cuatro áreas de experiencia, para empresas, asociaciones y profesionales independientes.',
    'biz.cyber.short': 'Análisis de vulnerabilidades, evaluación de riesgos, seguridad de aplicaciones y redes, revisión de código y concienciación de tus equipos.',
    'biz.cyber.tag1': 'Auditoría',
    'biz.cyber.tag2': 'Concienciación',
    'biz.ai.short': 'Agentes autónomos, sistemas RAG, chatbots y procesamiento automático de documentos. Automatización de procesos con N8N y API.',
    'biz.ai.tag1': 'Agentes IA',
    'biz.dev.short': 'Aplicaciones web, software y herramientas a medida: front-end, back-end, API, bases de datos, Docker, pruebas, despliegue y mantenimiento.',
    'biz.dev.tag1': 'Bases de datos',
    'biz.sys.short': 'Instalación, administración y seguridad de tus equipos, servidores y redes. Diagnóstico de incidentes, monitorización y soporte a usuarios.',
    'biz.sys.tag1': 'Redes',
    'biz.sys.tag2': 'Estaciones de trabajo',
    'biz.sys.tag3': 'Monitorización',
    'biz.method.title': 'Método',
    'biz.method.subtitle': 'Un proceso simple y transparente, desde la primera conversación hasta la entrega.',
    'biz.step1.title': 'Conversación',
    'biz.step1.text': 'Hablamos de tu necesidad, tu contexto y tus limitaciones.',
    'biz.step2.title': 'Propuesta',
    'biz.step2.text': 'Recibes una propuesta clara: alcance, planificación y presupuesto.',
    'biz.step3.title': 'Realización',
    'biz.step3.text': 'El trabajo avanza por etapas, con reuniones regulares para validar juntos.',
    'biz.step4.title': 'Entrega y seguimiento',
    'biz.step4.text': 'Entrega documentada y, si lo deseas, mantenimiento y mejoras.',
    'biz.about.title': 'Por qué yo',
    'biz.about.subtitle': 'Un ingeniero, un único interlocutor',
    'biz.about.text': 'Como ingeniero informático, trabajé en ciberseguridad e inteligencia artificial para organizaciones exigentes. Hoy pongo esa experiencia al servicio de tus proyectos, con un único interlocutor de principio a fin.',
    'biz.about.degree': 'Título:',
    'biz.about.experience': 'Experiencia:',
    'biz.about.languages': 'Idiomas:',
    'biz.about.languages.value': 'francés, inglés, español',
    'biz.about.logos': 'Experiencia previa',
    'biz.work.title': 'Proyectos',
    'biz.work.subtitle': 'Una selección de proyectos entregados: sitios web, aplicaciones y software a medida.',
    'biz.cta.title': 'Hablemos de tu proyecto',
    'biz.cta.text': 'Describe tu necesidad en pocas líneas y te respondo con una propuesta.',
  },
};

/* ===================================================================
 * Détection de la langue
 * =================================================================== */

// Pays d'Amérique latine (codes région) -> espagnol.
// '419' = code générique « Amérique latine » (ex. es-419).
const LATAM_REGIONS = [
  'AR', 'BO', 'BR', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'GT', 'HN', 'MX',
  'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE', '419'
];

// Langue choisie à la main pendant la visite (sinon : celle du navigateur)
function getSavedLanguage() {
  try {
    const saved = sessionStorage.getItem('preferred-language');
    return saved && translations[saved] ? saved : null;
  } catch (e) {
    return null;
  }
}

// Langue à afficher : choix manuel de la visite, sinon langue du navigateur
function getCurrentLanguage() {
  return getSavedLanguage() || getBrowserLanguage();
}

// Langue du navigateur ramenée à fr / es / en.
// On regarde la 1re langue préférée du visiteur (ex. 'es-AR', 'pt-BR', 'en-US') :
//   fr-*  -> fr ;  es-*  -> es ;  *-AR, *-MX, *-BR… (Amérique latine) -> es ;  sinon en.
function getBrowserLanguage() {
  const preferred = (navigator.languages && navigator.languages[0]) ||
    navigator.language || navigator.userLanguage || 'en';
  const [lang, region] = preferred.replace('_', '-').split('-');
  const code = (lang || '').toLowerCase();

  if (code === 'fr') return 'fr';
  if (code === 'es') return 'es';
  if (region && LATAM_REGIONS.includes(region.toUpperCase())) return 'es';
  return 'en';
}

/* ===================================================================
 * Application d'une langue à la page
 * =================================================================== */

// Remplace tous les textes data-i18n par ceux de la langue `lang`
// et retient ce choix pour la durée de la visite.
// Une clé absente de la langue garde le texte déjà affiché (pas d'erreur).
function setLanguage(lang) {
  if (!translations[lang]) {
    console.error(`Language ${lang} is not supported`);
    return;
  }
  
  // Sauvegarder la préférence
  try {
    sessionStorage.setItem('preferred-language', lang);
  } catch (e) {}
  
  // Mettre à jour l'attribut lang du HTML
  document.documentElement.lang = lang;
  
  // Traduire tous les éléments avec data-i18n
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang][key]) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.value = translations[lang][key];
      } else if (element.hasAttribute('data-i18n-html')) {
        // Remplacer les \n par <br> pour le HTML
        const htmlContent = translations[lang][key].replace(/\n/g, '<br>');
        element.innerHTML = htmlContent;
      } else if (element.hasAttribute('title') && element.children.length === 0) {
        // Si l'élément a un attribut title et pas d'enfants, mettre à jour le title et le texte
        element.setAttribute('title', translations[lang][key]);
        element.textContent = translations[lang][key];
      } else if (element.hasAttribute('title') && element.children.length > 0) {
        // Si l'élément a un attribut title et des enfants (comme les liens avec icônes), seulement mettre à jour le title
        element.setAttribute('title', translations[lang][key]);
        if (element.hasAttribute('aria-label')) {
          element.setAttribute('aria-label', translations[lang][key]);
        }
      } else {
        element.textContent = translations[lang][key];
      }
    }
  });
  
  // Mettre à jour les éléments avec data-i18n-typed-items
  document.querySelectorAll('[data-i18n-typed-items]').forEach(element => {
    const key = element.getAttribute('data-i18n-typed-items');
    if (translations[lang][key]) {
      const translatedItems = translations[lang][key];
      element.setAttribute('data-typed-items', translatedItems);
      
      // Réinitialiser Typed.js si l'instance existe
      if (window.typedInstance) {
        window.typedInstance.destroy();
        window.typedInstance = null;
      }
      
      // Recréer l'instance Typed avec les nouvelles traductions
      const typed_strings = translatedItems.split(',').map(s => s.trim());
      window.typedInstance = new Typed(element, {
        strings: typed_strings,
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
      });
    }
  });
  
  // Mettre à jour le sélecteur de langue
  const langSelector = document.getElementById('language-selector');
  if (langSelector) {
    langSelector.value = lang;
  }
}

// Démarre le texte animé de l'accueil (« Je suis Ingénieur… ») dans la
// bonne langue. Appelé une seule fois, après la première traduction.
function initializeTyped() {
  const typed = document.querySelector('.typed');
  if (typed && !window.typedInstance) {
    let typed_strings;
    if (typed.hasAttribute('data-i18n-typed-items')) {
      const key = typed.getAttribute('data-i18n-typed-items');
      const currentLang = getCurrentLanguage();
      if (translations[currentLang] && translations[currentLang][key]) {
        typed_strings = translations[currentLang][key].split(',').map(s => s.trim());
      } else {
        typed_strings = typed.getAttribute('data-typed-items').split(',').map(s => s.trim());
      }
    } else {
      typed_strings = typed.getAttribute('data-typed-items').split(',').map(s => s.trim());
    }
    window.typedInstance = new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }
}

/* ===================================================================
 * Démarrage
 * =================================================================== */

// Au chargement du HTML : choix de la langue, traduction, texte animé
document.addEventListener('DOMContentLoaded', () => {
  const currentLang = getCurrentLanguage();
  setLanguage(currentLang);
  
  // S'assurer que le sélecteur de langue est synchronisé
  const langSelector = document.getElementById('language-selector');
  if (langSelector) {
    langSelector.value = currentLang;
  }
  
  // Initialiser Typed.js après les traductions
  initializeTyped();
});

// Fonctions accessibles depuis main.js et la console (window.i18n)
window.i18n = {
  setLanguage,
  getCurrentLanguage,
  getBrowserLanguage,
  translations
};

