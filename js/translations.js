/* =========================================================
   translations.js — todos os textos do site
   ---------------------------------------------------------
   Cada idioma (pt, es, fr) tem as MESMAS chaves.
   No HTML, um elemento com data-i18n="heroTag" recebe o texto
   da chave "heroTag" do idioma escolhido.

   Tipos de atributo usados no HTML:
   - data-i18n       → troca o texto do elemento
   - data-i18n-html  → troca o conteúdo aceitando HTML (ex.: <span class="accent">)
   - data-i18n-aria  → troca o aria-label (texto lido pelo leitor de tela)
   - data-i18n-alt   → troca o alt de uma imagem

   Dica: em francês, antes de "!", "?" e ":" vai um espaço
   que não quebra linha. Aqui ele aparece como  .
   ========================================================= */

const TRANSLATIONS = {
  pt: {
    // Página
    pageTitle: "Daniel Santos · Desenvolvedor Front-end",
    metaDescription: "Portfólio de Daniel Santos, desenvolvedor front-end júnior de São Paulo. Projetos com HTML, CSS e JavaScript.",
    skipLink: "Pular para o conteúdo",

    // Header
    navLabel: "Menu principal",
    navHome: "Início",
    navProjects: "Projetos",
    navJourney: "Trajetória",
    navLanguages: "Idiomas",
    navContact: "Contato",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    langLabel: "Escolher idioma",
    themeToLight: "Mudar para o tema claro",
    themeToDark: "Mudar para o tema escuro",

    // Hero
    heroTag: "Procurando minha primeira vaga",
    heroTitle: 'Desenvolvedor <span class="accent">Front-end</span> criando páginas que dá gosto de usar.',
    heroText: "Oi, eu sou o Daniel Santos, de São Paulo. Crio interfaces com HTML, CSS e JavaScript, e coloco cada projeto no ar pelo GitHub.",
    heroCtaProjects: "Ver projetos →",
    heroCtaCv: "Baixar currículo",
    photoAlt: "Foto de Daniel Santos",
    photoPlaceholder: "Foto",
    terminalLabel: "Terminal: git push origin main, deploy feito no GitHub Pages",
    termOk: "deploy feito no GitHub Pages",

    // Faixa e cartões
    techLabel: "Tecnologias que uso",
    aboutSection: "Sobre mim",
    aboutLabel: "sobre",
    aboutText: "Comecei a programar por influência desde a infância e me apaixonei pela área. Hoje estudo todo dia para transformar ideias em páginas rápidas, bonitas e fáceis de usar.",
    studyLabel: "estudando agora",
    studyTitle: "CS50 de Harvard",
    studyText: "Introdução à Ciência da Computação, edição 2026",
    eduLabel: "formação",
    eduCourse: "Técnico em Eletrônica integrado ao Ensino Médio",
    eduSchool: "Etec Carolina Carinhato Sampaio",
    elecLabel: "eletrônica",
    elecTitle: "Do circuito ao código",
    elecText: "Arduino, ESP32, soldagem, multímetro, osciloscópio, crimpagem e cabeamento de rede.",

    // Idiomas
    langEyebrow: "idiomas · desafio pessoal",
    langTitle: "Aprendendo novas línguas para conhecer novas culturas.",
    langText: "Estudo inglês, espanhol e francês por conta própria, como um desafio pessoal. Cada idioma abre uma porta para outras pessoas, outras culturas e outras formas de ver o mundo.",
    langPt: "Português",
    langEn: "Inglês",
    langEs: "Espanhol",
    langFr: "Francês",
    levelNative: "nativo",
    levelStudying: "estudando",

    // Projetos
    projectsTitle: "Projetos",
    projectsAll: "todos no GitHub ↗",
    projectLive: "Ver online ↗",
    projectCode: "Código ↗",
    statusInProgress: "em desenvolvimento",
    statusTcc: "TCC · nota máxima",
    projectImageAlt: "Print do projeto",
    projectCodeLabel: "Exemplo de requisição para a API",
    newTab: "(abre em nova aba)",

    // Trajetória
    journeyTitle: "Trajetória",
    expLabel: "experiência prática · formação e voluntariado",
    coursesLabel: "cursos e certificados",
    typeVolunteer: "voluntário",
    typeTraining: "projeto de formação",
    statusOngoing: "em andamento",
    certLink: "ver certificado",

    // Contato
    contactSticker: "disponível!",
    contactTitle: 'Vamos construir algo <span class="accent">juntos?</span>',
    contactText: "Me chama em qualquer um desses canais.",
    emailHint: "(clique para copiar)",
    toastCopied: "E-mail copiado!",
    toastError: "Não deu para copiar. Meu e-mail é:",

    // Footer
    footerTop: "voltar ao topo ↑",

    // Página 404
    notFoundTitle: "Página não encontrada · Daniel Santos",
    notFoundTag: "erro 404",
    notFoundHeading: 'Essa página <span class="accent">não existe.</span>',
    notFoundText: "O link pode estar errado ou a página mudou de lugar. Mas fica tranquilo: o resto do portfólio está aqui.",
    notFoundBack: "← Voltar ao início",
    notFoundProjects: "Ver projetos",
    notFoundTerm: "error: página não encontrada",
    notFoundTermLabel: "Terminal: git checkout pagina-perdida, erro: página não encontrada"
  },

  es: {
    // Página
    pageTitle: "Daniel Santos · Desarrollador Front-end",
    metaDescription: "Portafolio de Daniel Santos, desarrollador front-end junior de São Paulo. Proyectos con HTML, CSS y JavaScript.",
    skipLink: "Saltar al contenido",

    // Header
    navLabel: "Menú principal",
    navHome: "Inicio",
    navProjects: "Proyectos",
    navJourney: "Trayectoria",
    navLanguages: "Idiomas",
    navContact: "Contacto",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    langLabel: "Elegir idioma",
    themeToLight: "Cambiar al tema claro",
    themeToDark: "Cambiar al tema oscuro",

    // Hero
    heroTag: "Buscando mi primer empleo",
    heroTitle: 'Desarrollador <span class="accent">Front-end</span> creando páginas que da gusto usar.',
    heroText: "Hola, soy Daniel Santos, de São Paulo. Creo interfaces con HTML, CSS y JavaScript, y publico cada proyecto a través de GitHub.",
    heroCtaProjects: "Ver proyectos →",
    heroCtaCv: "Descargar CV",
    photoAlt: "Foto de Daniel Santos",
    photoPlaceholder: "Foto",
    terminalLabel: "Terminal: git push origin main, despliegue hecho en GitHub Pages",
    termOk: "despliegue hecho en GitHub Pages",

    // Faixa e cartões
    techLabel: "Tecnologías que uso",
    aboutSection: "Sobre mí",
    aboutLabel: "sobre mí",
    aboutText: "Desde niño tuve influencias que me acercaron a la programación, y me enamoré del área. Hoy estudio todos los días para convertir ideas en páginas rápidas, bonitas y fáciles de usar.",
    studyLabel: "estudiando ahora",
    studyTitle: "CS50 de Harvard",
    studyText: "Introducción a la Ciencia de la Computación, edición 2026",
    eduLabel: "formación",
    eduCourse: "Técnico en Electrónica integrado a la secundaria",
    eduSchool: "Etec Carolina Carinhato Sampaio",
    elecLabel: "electrónica",
    elecTitle: "Del circuito al código",
    elecText: "Arduino, ESP32, soldadura, multímetro, osciloscopio, crimpado y cableado de red.",

    // Idiomas
    langEyebrow: "idiomas · reto personal",
    langTitle: "Aprendiendo nuevos idiomas para conocer nuevas culturas.",
    langText: "Estudio inglés, español y francés por mi cuenta, como un reto personal. Cada idioma abre una puerta a otras personas, otras culturas y otras formas de ver el mundo.",
    langPt: "Portugués",
    langEn: "Inglés",
    langEs: "Español",
    langFr: "Francés",
    levelNative: "nativo",
    levelStudying: "estudiando",

    // Projetos
    projectsTitle: "Proyectos",
    projectsAll: "todos en GitHub ↗",
    projectLive: "Ver en línea ↗",
    projectCode: "Código ↗",
    statusInProgress: "en desarrollo",
    statusTcc: "Proyecto final · nota máxima",
    projectImageAlt: "Captura del proyecto",
    projectCodeLabel: "Ejemplo de petición a la API",
    newTab: "(se abre en una pestaña nueva)",

    // Trajetória
    journeyTitle: "Trayectoria",
    expLabel: "experiencia práctica · formación y voluntariado",
    coursesLabel: "cursos y certificados",
    typeVolunteer: "voluntario",
    typeTraining: "proyecto de formación",
    statusOngoing: "en curso",
    certLink: "ver certificado",

    // Contato
    contactSticker: "¡disponible!",
    contactTitle: '¿Construimos algo <span class="accent">juntos?</span>',
    contactText: "Escríbeme por cualquiera de estos canales.",
    emailHint: "(haz clic para copiar)",
    toastCopied: "¡Correo copiado!",
    toastError: "No se pudo copiar. Mi correo es:",

    // Footer
    footerTop: "volver arriba ↑",

    // Página 404
    notFoundTitle: "Página no encontrada · Daniel Santos",
    notFoundTag: "error 404",
    notFoundHeading: 'Esta página <span class="accent">no existe.</span>',
    notFoundText: "Puede que el enlace esté mal o que la página haya cambiado de lugar. Pero tranquilo: el resto del portafolio está aquí.",
    notFoundBack: "← Volver al inicio",
    notFoundProjects: "Ver proyectos",
    notFoundTerm: "error: página no encontrada",
    notFoundTermLabel: "Terminal: git checkout pagina-perdida, error: página no encontrada"
  },

  fr: {
    // Página
    pageTitle: "Daniel Santos · Développeur Front-end",
    metaDescription: "Portfolio de Daniel Santos, développeur front-end junior basé à São Paulo. Projets en HTML, CSS et JavaScript.",
    skipLink: "Aller au contenu",

    // Header
    navLabel: "Menu principal",
    navHome: "Accueil",
    navProjects: "Projets",
    navJourney: "Parcours",
    navLanguages: "Langues",
    navContact: "Contact",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    langLabel: "Choisir la langue",
    themeToLight: "Passer au thème clair",
    themeToDark: "Passer au thème sombre",

    // Hero
    heroTag: "À la recherche de mon premier poste",
    heroTitle: 'Développeur <span class="accent">Front-end</span> qui crée des pages qu’on prend plaisir à utiliser.',
    heroText: "Salut, moi c’est Daniel Santos, de São Paulo. Je crée des interfaces en HTML, CSS et JavaScript, et je mets chaque projet en ligne via GitHub.",
    heroCtaProjects: "Voir les projets →",
    heroCtaCv: "Télécharger mon CV",
    photoAlt: "Photo de Daniel Santos",
    photoPlaceholder: "Photo",
    terminalLabel: "Terminal : git push origin main, déployé sur GitHub Pages",
    termOk: "déployé sur GitHub Pages",

    // Faixa e cartões
    techLabel: "Technologies que j’utilise",
    aboutSection: "À propos de moi",
    aboutLabel: "à propos",
    aboutText: "Depuis l’enfance, des influences autour de moi m’ont amené à programmer, et je suis tombé amoureux de ce domaine. Aujourd’hui, j’étudie chaque jour pour transformer des idées en pages rapides, belles et faciles à utiliser.",
    studyLabel: "en ce moment",
    studyTitle: "CS50 de Harvard",
    studyText: "Introduction à l’informatique, édition 2026",
    eduLabel: "formation",
    eduCourse: "Bac technique en électronique",
    eduSchool: "Etec Carolina Carinhato Sampaio",
    elecLabel: "électronique",
    elecTitle: "Du circuit au code",
    elecText: "Arduino, ESP32, soudure, multimètre, oscilloscope, sertissage et câblage réseau.",

    // Idiomas
    langEyebrow: "langues · défi personnel",
    langTitle: "J’apprends de nouvelles langues pour découvrir d’autres cultures.",
    langText: "J’étudie l’anglais, l’espagnol et le français en autodidacte, comme un défi personnel. Chaque langue ouvre une porte vers d’autres personnes, d’autres cultures et d’autres façons de voir le monde.",
    langPt: "Portugais",
    langEn: "Anglais",
    langEs: "Espagnol",
    langFr: "Français",
    levelNative: "langue maternelle",
    levelStudying: "en apprentissage",

    // Projetos
    projectsTitle: "Projets",
    projectsAll: "tous sur GitHub ↗",
    projectLive: "Voir en ligne ↗",
    projectCode: "Code ↗",
    statusInProgress: "en développement",
    statusTcc: "Projet de fin d’études · note maximale",
    projectImageAlt: "Capture du projet",
    projectCodeLabel: "Exemple de requête vers l’API",
    newTab: "(s’ouvre dans un nouvel onglet)",

    // Trajetória
    journeyTitle: "Parcours",
    expLabel: "expérience pratique · formation et bénévolat",
    coursesLabel: "cours et certificats",
    typeVolunteer: "bénévole",
    typeTraining: "projet de formation",
    statusOngoing: "en cours",
    certLink: "voir le certificat",

    // Contato
    contactSticker: "disponible !",
    contactTitle: 'On construit quelque chose <span class="accent">ensemble ?</span>',
    contactText: "Écris-moi sur l’un de ces canaux.",
    emailHint: "(clique pour copier)",
    toastCopied: "E-mail copié !",
    toastError: "Impossible de copier. Mon e-mail :",

    // Footer
    footerTop: "retour en haut ↑",

    // Página 404
    notFoundTitle: "Page introuvable · Daniel Santos",
    notFoundTag: "erreur 404",
    notFoundHeading: 'Cette page <span class="accent">n’existe pas.</span>',
    notFoundText: "Le lien est peut-être erroné ou la page a changé d’adresse. Pas d’inquiétude : le reste du portfolio est ici.",
    notFoundBack: "← Retour à l’accueil",
    notFoundProjects: "Voir les projets",
    notFoundTerm: "erreur : page introuvable",
    notFoundTermLabel: "Terminal : git checkout pagina-perdida, erreur : page introuvable"
  }
};
