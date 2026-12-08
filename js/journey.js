/* =========================================================
   journey.js — dados da seção "Trajetória"
   ---------------------------------------------------------
   Dois arrays: EXPERIENCE (experiências práticas) e COURSES
   (cursos e certificados). O main.js transforma tudo em HTML.

   Datas: escreva sempre "AAAA-MM" (ex.: "2025-10").
   O site mostra o mês já traduzido (out. 2025 / oct. 2025 / oct. 2025).

   Textos que mudam por idioma usam um objeto { pt, es, fr };
   textos iguais em todos os idiomas podem ser um texto simples.
   ========================================================= */

// Experiências práticas (a mais recente primeiro).
// type: "volunteer" → etiqueta "voluntário"
//       "training"  → etiqueta "projeto de formação"
const EXPERIENCE = [
  {
    place: "Etec Carolina Carinhato Sampaio",
    role: {
      pt: "Auxiliar Técnico em Eletrônica",
      es: "Auxiliar técnico en electrónica",
      fr: "Assistant technique en électronique"
    },
    type: "volunteer",
    start: "2026-04",
    end: "2026-05",
    description: {
      pt: "Troquei 2 ventiladores com defeito e consertei 10 tomadas, devolvendo as salas às condições de uso. Também refiz o cabeamento de rede de 2 salas e reposicionei os roteadores, crimpando centenas de cabos.",
      es: "Cambié 2 ventiladores averiados y reparé 10 enchufes, dejando las aulas de nuevo en condiciones de uso. También rehíce el cableado de red de 2 aulas y reubiqué los routers, crimpando cientos de cables.",
      fr: "J’ai remplacé 2 ventilateurs défectueux et réparé 10 prises, pour rendre les salles de nouveau utilisables. J’ai aussi refait le câblage réseau de 2 salles et repositionné les routeurs, en sertissant des centaines de câbles."
    }
  },
  {
    place: "Instituto Percorre",
    role: {
      pt: "Desenvolvedor Front-end",
      es: "Desarrollador Front-end",
      fr: "Développeur Front-end"
    },
    type: "training",
    start: "2025-02",
    end: "2025-07",
    description: {
      pt: "Desenvolvi o Visão Perifa, projeto de impacto social para a comunidade periférica, da ideia à defesa do TCC: levantei requisitos, construí as funcionalidades com HTML, CSS e JavaScript, fiz os testes e escrevi a documentação técnica.",
      es: "Desarrollé Visão Perifa, un proyecto de impacto social para la comunidad periférica, desde la idea hasta la defensa del trabajo final: levanté requisitos, construí las funcionalidades con HTML, CSS y JavaScript, hice las pruebas y escribí la documentación técnica.",
      fr: "J’ai développé Visão Perifa, un projet à impact social pour les quartiers périphériques, de l’idée jusqu’à la soutenance du projet de fin d’études : recueil des besoins, fonctionnalités en HTML, CSS et JavaScript, tests et documentation technique."
    }
  }
];

// Cursos e certificados (o mais recente primeiro).
// ongoing: true → mostra a etiqueta "em andamento"
// link: endereço do certificado (use null se não tiver; o nome não vira link)
const COURSES = [
  {
    name: {
      pt: "CS50: Introdução à Ciência da Computação",
      es: "CS50: Introducción a las Ciencias de la Computación",
      fr: "CS50 : Introduction à l’informatique"
    },
    school: "Harvard University · CS50x online",
    date: "2026-12",
    ongoing: true,
    link: null
  },
  { name: "Auxiliar Técnico em Eletrônica", school: "Etec Carolina Carinhato Sampaio", date: "2026-02", link: null },
  { name: "Navegação com Expo Router — React Native", school: "Rocketseat", date: "2025-10", link: null },
  { name: "Fundamentos da Programação Web", school: "Rocketseat", date: "2025-10", link: null },
  { name: "Desenvolvimento Web | Front-End com Pacote Office", school: "Instituto Percorre", date: "2025-07", link: null },
  { name: "Minicurso de Java", school: "Rocketseat", date: "2025-07", link: null },
  { name: "HTML e CSS: ambientes de desenvolvimento, estrutura de arquivos e tags", school: "Alura", date: "2025-02", link: null },
  { name: "Curso Online de PHP", school: "Rocketseat", date: "2024-02", link: null },
  { name: "Discover", school: "Rocketseat", date: "2024-02", link: null }
];
