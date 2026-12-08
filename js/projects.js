/* =========================================================
   projects.js — dados dos projetos
   ---------------------------------------------------------
   Cada projeto é um objeto dentro do array PROJECTS.
   O PRIMEIRO da lista aparece como destaque (cartão largo).
   Os outros ficam em grade de 2 colunas; se um deles sobrar
   sozinho na última linha, ele também aparece largo.

   Campos:
   - name         → nome do projeto. Pode ser um texto só, ou um
                    objeto { pt, es, fr } se o nome mudar por idioma.
   - description  → descrição em cada idioma { pt, es, fr }
   - tech         → lista de tecnologias (viram etiquetas)
   - live         → link do site no ar. Use null se não tiver
                    (aí o botão "Ver online" não aparece).
   - code         → link do repositório no GitHub
   - image        → caminho do print, dentro de assets/
   - codeSample   → (opcional) código mostrado no lugar do print,
                    caso a imagem ainda não exista
   - status       → (opcional) etiqueta ao lado do número:
                    "inProgress" → "em desenvolvimento"
                    "tcc"        → "TCC · nota máxima"
   - live / code  → use null quando não houver link (o botão some)

   Para adicionar um projeto novo, copie um objeto, cole no fim
   da lista (não esqueça a vírgula entre eles) e troque os dados.
   ========================================================= */

const PROJECTS = [
  {
    name: "Papo",
    description: {
      pt: "App para brasileiros praticarem conversação em 8 idiomas com IA. Tem chat por texto e por voz, modo mãos livres, treino de pronúncia, correção de erros explicada em português e um caderno de vocabulário com repetição espaçada. Feito com vibe coding: construí o app guiando a IA só com técnicas de criação de prompt.",
      es: "App para que los brasileños practiquen conversación en 8 idiomas con IA. Tiene chat por texto y por voz, modo manos libres, práctica de pronunciación, corrección de errores explicada en portugués y un cuaderno de vocabulario con repetición espaciada. Hecho con vibe coding: construí la app guiando a la IA solo con técnicas de creación de prompts.",
      fr: "Une app pour que les Brésiliens pratiquent la conversation dans 8 langues avec l’IA. Elle propose un chat écrit et vocal, un mode mains libres, des exercices de prononciation, des corrections expliquées en portugais et un carnet de vocabulaire avec répétition espacée. Réalisée en vibe coding : j’ai construit l’app en guidant l’IA uniquement grâce à des techniques de rédaction de prompts."
    },
    tech: ["Vibe coding", "Prompt engineering"],
    status: "inProgress",
    live: "https://papo-chi.vercel.app",
    code: "https://github.com/danielsantos011/papo",
    image: "assets/papo.png"
  },
  {
    name: {
      pt: "Estufa Inteligente de Baixo Custo",
      es: "Invernadero inteligente de bajo costo",
      fr: "Serre intelligente à bas coût"
    },
    description: {
      pt: "Estufa automatizada de baixo custo, desenvolvida em equipe no TCC do técnico em Eletrônica. Um ESP32 monitora temperatura, umidade do ar e do solo e luminosidade, e as medições são acompanhadas por um app da equipe. Fui responsável pela montagem do circuito e pela programação do ESP32.",
      es: "Invernadero automatizado de bajo costo, desarrollado en equipo como proyecto final del técnico en Electrónica. Un ESP32 monitorea la temperatura, la humedad del aire y del suelo y la luminosidad, y las mediciones se siguen desde una app del equipo. Me encargué del montaje del circuito y de la programación del ESP32.",
      fr: "Serre automatisée à bas coût, réalisée en équipe comme projet de fin d’études de ma formation technique en électronique. Un ESP32 surveille la température, l’humidité de l’air et du sol et la luminosité, et les mesures sont suivies depuis une app de l’équipe. J’étais responsable du montage du circuit et de la programmation de l’ESP32."
    },
    tech: ["ESP32", "Arduino IDE", "draw.io", "Claude"],
    status: "tcc",
    live: null,
    code: null,
    image: "assets/estufa.jpg"
  },
  {
    name: {
      pt: "Gerenciador de Prompts",
      es: "Gestor de Prompts",
      fr: "Gestionnaire de prompts"
    },
    description: {
      pt: "App para criar, editar, buscar e organizar prompts de IA. Os prompts ficam salvos no navegador com localStorage e dá para copiar qualquer um com um clique.",
      es: "App para crear, editar, buscar y organizar prompts de IA. Los prompts se guardan en el navegador con localStorage y se puede copiar cualquiera con un clic.",
      fr: "Une app pour créer, modifier, rechercher et organiser des prompts d’IA. Les prompts sont enregistrés dans le navigateur avec localStorage et chacun se copie en un clic."
    },
    tech: ["HTML", "CSS", "JavaScript", "localStorage"],
    live: "https://prompt-thatsimulator-an-ai.vercel.app",
    code: "https://github.com/danielsantos011/prompt_thatsimulator_an_AI",
    image: "assets/prompts.png"
  }
];
