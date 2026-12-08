/* =========================================================
   main.js — toda a interação do portfólio
   ---------------------------------------------------------
   Este arquivo é carregado por último (veja o fim do index.html),
   então ele já pode usar TRANSLATIONS (translations.js) e
   PROJECTS (projects.js).

   Índice:
    1. Configurações
    2. Funções de ajuda
    3. Tradução PT / ES / FR
    4. Projetos (criados a partir de projects.js)
   4b. Trajetória (criada a partir de journey.js)
    5. Menu mobile
    6. Rolagem suave
    7. Link ativo no menu
    8. Animação de entrada
    9. Terminal digitando
   10. Copiar e-mail
   11. Foto (espaço reservado)
   12. Tema claro / escuro
   13. Começar tudo
   ========================================================= */


/* ---------- 1. Configurações que você pode mudar ---------- */

// Seu e-mail: aparece no botão de contato e é o que vai ser copiado.
const EMAIL = "danielsdcruz01@gmail.com";

// Comando que o terminal "digita" no hero.
const COMANDO_TERMINAL = "git push origin main";

// Idiomas aceitos pelo site.
const IDIOMAS_DISPONIVEIS = ["pt", "es", "fr"];

// Valor que vai no atributo <html lang="..."> de cada idioma.
const LANG_DO_HTML = { pt: "pt-BR", es: "es", fr: "fr" };

// Nome usado para guardar o idioma escolhido no localStorage.
const CHAVE_IDIOMA = "portfolio-idioma";

// Nome usado para guardar o tema escolhido. O mesmo nome aparece no
// <script> do <head> do index.html, que aplica o tema antes da página aparecer.
const CHAVE_TEMA = "portfolio-tema";

// Cor da barra do navegador no celular, em cada tema.
const COR_DA_BARRA = { dark: "#120F0E", light: "#FBF6F1" };

// Pergunta ao navegador se a pessoa pediu "menos movimento" no sistema.
// prefereMenosMovimento.matches vale true ou false.
const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

// Variáveis que mudam enquanto o site está aberto.
let idiomaAtual = "pt";
let observadorDeEntrada = null;   // usado na animação de entrada (seção 8)
let projetosJaApareceram = false; // evita repetir a animação ao trocar de idioma
let timerDoAviso = null;          // controla o tempo do aviso "E-mail copiado!"


/* ---------- 2. Funções de ajuda ---------- */

// Busca um texto traduzido pela chave.
// Se a chave não existir no idioma atual, usa o português;
// se nem no português existir, devolve a própria chave (assim você percebe o erro).
function t(chave) {
  const textos = TRANSLATIONS[idiomaAtual] || TRANSLATIONS.pt;
  return textos[chave] ?? TRANSLATIONS.pt[chave] ?? chave;
}

// Alguns dados (como o nome de um projeto) podem ser um texto simples
// ou um objeto { pt, es, fr }. Esta função devolve o texto certo nos dois casos.
function textoNoIdioma(valor) {
  if (typeof valor === "string") return valor;
  return valor[idiomaAtual] || valor.pt;
}

// Cria um elemento HTML com uma classe e um texto, numa linha só.
// Exemplo: criarElemento("p", "project__desc", "Olá") → <p class="project__desc">Olá</p>
function criarElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

// Cria um link que abre em nova aba, com um aviso escondido para leitores de tela.
function criarLinkExterno(endereco, texto, classe) {
  const link = criarElemento("a", classe, texto);
  link.href = endereco;
  link.target = "_blank";
  link.rel = "noopener";
  link.append(criarElemento("span", "sr-only", " " + t("newTab")));
  return link;
}


/* ---------- 3. Tradução PT / ES / FR ---------- */

// Lê o idioma salvo da última visita. O try/catch evita erro
// caso o navegador bloqueie o localStorage (modo privado, por exemplo).
function lerIdiomaSalvo() {
  try {
    return localStorage.getItem(CHAVE_IDIOMA);
  } catch (erro) {
    return null;
  }
}

// Guarda o idioma escolhido para a próxima visita.
function salvarIdioma(idioma) {
  try {
    localStorage.setItem(CHAVE_IDIOMA, idioma);
  } catch (erro) {
    // Se não der para salvar, tudo bem: o site continua funcionando.
  }
}

// Decide em qual idioma o site abre:
// 1º) o que a pessoa escolheu antes; 2º) o idioma do navegador; 3º) português.
function escolherIdiomaInicial() {
  const salvo = lerIdiomaSalvo();
  if (IDIOMAS_DISPONIVEIS.includes(salvo)) return salvo;

  // navigator.language devolve algo como "es-AR", "fr-FR" ou "pt-BR".
  const doNavegador = (navigator.language || "pt").toLowerCase();
  if (doNavegador.startsWith("es")) return "es";
  if (doNavegador.startsWith("fr")) return "fr";
  return "pt";
}

// Troca TODOS os textos do site para o idioma pedido.
// "deveSalvar" diz se a escolha vai para o localStorage
// (só salvamos quando a pessoa clica num botão de idioma).
function aplicarIdioma(idioma, deveSalvar) {
  idiomaAtual = idioma;

  // Atributo lang da página (ajuda leitores de tela e o Google)
  document.documentElement.lang = LANG_DO_HTML[idioma];

  // Título da aba e descrição para buscadores.
  // Uma página pode escolher outra chave de título com <html data-title-key="...">
  // (a 404 usa isso); sem o atributo, vale "pageTitle".
  document.title = t(document.documentElement.dataset.titleKey || "pageTitle");
  const metaDescricao = document.querySelector('meta[name="description"]');
  if (metaDescricao) metaDescricao.content = t("metaDescription");

  // Textos simples
  document.querySelectorAll("[data-i18n]").forEach(function (elemento) {
    elemento.textContent = t(elemento.dataset.i18n);
  });

  // Textos com HTML dentro (ex.: a palavra em laranja do título).
  // É seguro porque o HTML vem do nosso próprio translations.js.
  document.querySelectorAll("[data-i18n-html]").forEach(function (elemento) {
    elemento.innerHTML = t(elemento.dataset.i18nHtml);
  });

  // Textos lidos só por leitores de tela
  document.querySelectorAll("[data-i18n-aria]").forEach(function (elemento) {
    elemento.setAttribute("aria-label", t(elemento.dataset.i18nAria));
  });

  // Texto alternativo de imagens
  document.querySelectorAll("[data-i18n-alt]").forEach(function (elemento) {
    elemento.alt = t(elemento.dataset.i18nAlt);
  });

  // Marca qual botão de idioma está ativo (aria-pressed="true")
  document.querySelectorAll(".lang__btn").forEach(function (botao) {
    const ativo = botao.dataset.lang === idioma;
    botao.setAttribute("aria-pressed", ativo ? "true" : "false");
  });

  // O rótulo do hambúrguer depende de o menu estar aberto ou fechado
  atualizarRotuloDoMenu();

  // O rótulo do botão de tema também muda de idioma
  atualizarBotaoDeTema();

  // Os projetos e a trajetória são recriados para trocar os textos
  renderizarProjetos();
  renderizarTrajetoria();

  if (deveSalvar) salvarIdioma(idioma);
}

// Liga os botões PT / ES / FR.
function configurarBotoesDeIdioma() {
  document.querySelectorAll(".lang__btn").forEach(function (botao) {
    botao.addEventListener("click", function () {
      aplicarIdioma(botao.dataset.lang, true);
    });
  });
}


/* ---------- 4. Projetos ---------- */

// Monta a área da imagem de um projeto.
// Se o print não existir (ainda), mostra um espaço reservado:
// um bloco de código (se o projeto tiver codeSample) ou o nome do projeto.
function criarMidiaDoProjeto(projeto, nome) {
  const midia = criarElemento("div", "project__media");

  // O que mostrar quando a imagem não carrega
  function mostrarReserva() {
    if (projeto.codeSample) {
      midia.classList.add("project__media--code");
      midia.replaceChildren(criarBlocoDeCodigo(projeto.codeSample));
    } else {
      midia.replaceChildren(criarElemento("span", "project__placeholder", nome));
    }
  }

  if (!projeto.image) {
    mostrarReserva();
    return midia;
  }

  const imagem = document.createElement("img");
  imagem.alt = t("projectImageAlt") + " " + nome;
  imagem.loading = "lazy";
  imagem.width = 1280;
  imagem.height = 800;
  // Ouvimos o erro ANTES de definir o src, para não perder o evento
  imagem.addEventListener("error", mostrarReserva);
  imagem.src = projeto.image;
  midia.append(imagem);
  return midia;
}

// Cria o bloco de código colorido (usado na To-do List API).
// Cada linha recebe cores simples: método HTTP, cabeçalhos e campos do JSON.
function criarBlocoDeCodigo(linhas) {
  const pre = criarElemento("pre", "code-sample");
  pre.tabIndex = 0; // permite rolar com o teclado se o código não couber
  pre.setAttribute("aria-label", t("projectCodeLabel"));
  const codigo = document.createElement("code");

  linhas.forEach(function (linha, indice) {
    const campoJson = linha.match(/^(\s*)("[^"]+")(:\s*)(.*)$/);
    const cabecalho = linha.match(/^([\w-]+)(:\s.*)$/);
    const metodo = linha.match(/^(GET|POST|PUT|DELETE|PATCH)(\s.*)$/);

    if (metodo) {
      codigo.append(criarElemento("span", "code-sample__method", metodo[1]), metodo[2]);
    } else if (campoJson) {
      codigo.append(
        campoJson[1],
        criarElemento("span", "code-sample__key", campoJson[2]),
        campoJson[3],
        criarElemento("span", "code-sample__value", campoJson[4])
      );
    } else if (cabecalho) {
      codigo.append(
        criarElemento("span", "code-sample__key", cabecalho[1]),
        criarElemento("span", "code-sample__muted", cabecalho[2])
      );
    } else {
      codigo.append(linha);
    }

    // Quebra de linha entre as linhas (menos depois da última)
    if (indice < linhas.length - 1) codigo.append("\n");
  });

  pre.append(codigo);
  return pre;
}

// Cria o cartão completo de um projeto.
// "posicao" é o índice no array (0, 1, 2...), usado para o número "01", "02"...
function criarCartaoDeProjeto(projeto, posicao, emDestaque) {
  const nome = textoNoIdioma(projeto.name);

  const cartao = criarElemento("article", "project reveal");
  if (emDestaque) cartao.classList.add("project--featured");

  const corpo = criarElemento("div", "project__body");

  // Linha de cima: número com dois dígitos (1 → "01") e, se houver, a etiqueta de status
  const meta = criarElemento("div", "project__meta");
  const numero = String(posicao + 1).padStart(2, "0");
  meta.append(criarElemento("span", "project__num", numero));
  if (projeto.status === "inProgress") {
    meta.append(criarElemento("span", "project__status", t("statusInProgress")));
  } else if (projeto.status === "tcc") {
    meta.append(criarElemento("span", "project__status project__status--award", t("statusTcc")));
  }
  corpo.append(meta);
  corpo.append(criarElemento("h3", "project__title", nome));
  corpo.append(criarElemento("p", "project__desc", textoNoIdioma(projeto.description)));

  // Etiquetas das tecnologias
  const etiquetas = criarElemento("ul", "project__tags");
  projeto.tech.forEach(function (tecnologia) {
    etiquetas.append(criarElemento("li", "", tecnologia));
  });
  corpo.append(etiquetas);

  // Botões: "Ver online" só aparece se o projeto tiver link
  const acoes = criarElemento("div", "project__actions");
  if (projeto.live) {
    acoes.append(criarLinkExterno(projeto.live, t("projectLive"), "btn btn--primary btn--sm"));
  }
  if (projeto.code) {
    acoes.append(criarLinkExterno(projeto.code, t("projectCode"), "btn btn--ghost btn--sm"));
  }
  corpo.append(acoes);

  cartao.append(criarMidiaDoProjeto(projeto, nome), corpo);
  return cartao;
}

// Desenha todos os projetos na seção #projetos.
// O primeiro vai sozinho (destaque); os outros vão numa grade de 2 colunas.
function renderizarProjetos() {
  const lista = document.getElementById("lista-projetos");
  if (!lista || typeof PROJECTS === "undefined") return;

  lista.replaceChildren(); // limpa o que tinha antes

  const grade = criarElemento("div", "projects__grid");

  PROJECTS.forEach(function (projeto, posicao) {
    const ehOPrimeiro = posicao === 0;

    // Depois do primeiro, os projetos vão de 2 em 2 na grade.
    // Se o último sobrar sozinho na linha, ele vira largo também (para não ficar um buraco).
    const ehOUltimo = posicao === PROJECTS.length - 1;
    const sobraSozinho = ehOUltimo && !ehOPrimeiro && (PROJECTS.length - 1) % 2 === 1;

    const cartao = criarCartaoDeProjeto(projeto, posicao, ehOPrimeiro || sobraSozinho);

    if (sobraSozinho) {
      // Imagem do lado direito, para alternar com o cartão de destaque
      cartao.classList.add("project--reverse");
    }

    if (ehOPrimeiro || sobraSozinho) {
      lista.append(cartao);
    } else {
      grade.append(cartao);
    }

    // Na primeira vez, os cartões esperam entrar na tela para aparecer.
    // Ao trocar de idioma, eles já aparecem direto (sem repetir a animação).
    if (projetosJaApareceram) {
      cartao.classList.add("is-visible");
    } else {
      revelarQuandoEntrar(cartao);
    }
  });

  // A grade entra antes do cartão largo que sobrou sozinho (se houver)
  if (grade.children.length > 0) {
    const ultimoLargo = lista.querySelector(".project--reverse");
    lista.insertBefore(grade, ultimoLargo);
  }
  projetosJaApareceram = true;
}


/* ---------- 4b. Trajetória ---------- */

// Transforma "2025-10" numa data de verdade (1º de outubro de 2025).
function paraData(anoMes) {
  const partes = anoMes.split("-").map(Number);
  return new Date(partes[0], partes[1] - 1, 1);
}

// Cria um "formatador" de mês e ano no idioma atual.
// O Intl já sabe o nome dos meses em cada idioma: out. / oct. / oct.
function formatadorDeMes() {
  return new Intl.DateTimeFormat(LANG_DO_HTML[idiomaAtual], { month: "short", year: "numeric" });
}

// "2025-10" → "out. de 2025" (no idioma atual)
function formatarMes(anoMes) {
  return formatadorDeMes().format(paraData(anoMes));
}

// Mostra um período, ex.: "abr.–mai. de 2026".
// formatRange junta as datas do jeito certo de cada idioma; se o navegador
// não tiver essa função, mostramos "início – fim".
function formatarPeriodo(inicio, fim) {
  const formatador = formatadorDeMes();
  if (formatador.formatRange) {
    return formatador.formatRange(paraData(inicio), paraData(fim));
  }
  return formatarMes(inicio) + " – " + formatarMes(fim);
}

// Monta a linha do tempo de experiências e a lista de cursos.
function renderizarTrajetoria() {
  const listaExperiencias = document.getElementById("lista-experiencias");
  const listaCursos = document.getElementById("lista-cursos");

  // Experiências: cada uma vira um item da linha do tempo
  if (listaExperiencias && typeof EXPERIENCE !== "undefined") {
    listaExperiencias.replaceChildren();

    EXPERIENCE.forEach(function (experiencia) {
      const item = criarElemento("li", "timeline__item");

      item.append(criarElemento("p", "timeline__date", formatarPeriodo(experiencia.start, experiencia.end)));
      item.append(criarElemento("h4", "timeline__role", textoNoIdioma(experiencia.role)));

      // Local + etiqueta do tipo ("voluntário" ou "projeto de formação")
      const local = criarElemento("p", "timeline__place", experiencia.place);
      const chaveDoTipo = experiencia.type === "volunteer" ? "typeVolunteer" : "typeTraining";
      local.append(criarElemento("span", "timeline__type", t(chaveDoTipo)));
      item.append(local);

      item.append(criarElemento("p", "timeline__desc", textoNoIdioma(experiencia.description)));
      listaExperiencias.append(item);
    });
  }

  // Cursos: nome (vira link se tiver certificado), escola e data
  if (listaCursos && typeof COURSES !== "undefined") {
    listaCursos.replaceChildren();

    COURSES.forEach(function (curso) {
      const item = criarElemento("li", "courses__item");
      const nome = textoNoIdioma(curso.name);

      if (curso.link) {
        const link = criarLinkExterno(curso.link, nome + " ↗", "courses__name");
        link.title = t("certLink");
        item.append(link);
      } else {
        item.append(criarElemento("p", "courses__name", nome));
      }

      const detalhes = criarElemento("p", "courses__meta", curso.school + " · " + formatarMes(curso.date));
      if (curso.ongoing) {
        detalhes.append(criarElemento("span", "project__status", t("statusOngoing")));
      }
      item.append(detalhes);

      listaCursos.append(item);
    });
  }
}


/* ---------- 5. Menu mobile ---------- */

const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

// Diz se o menu está aberto, olhando o aria-expanded do botão.
function menuEstaAberto() {
  return botaoMenu.getAttribute("aria-expanded") === "true";
}

// Atualiza o texto que o leitor de tela fala no botão ("Abrir menu" / "Fechar menu").
function atualizarRotuloDoMenu() {
  if (!botaoMenu) return;
  botaoMenu.setAttribute("aria-label", t(menuEstaAberto() ? "menuClose" : "menuOpen"));
}

// Abre (true) ou fecha (false) o menu.
function definirMenu(aberto) {
  botaoMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
  menu.classList.toggle("is-open", aberto);
  atualizarRotuloDoMenu();
}

function iniciarMenuMobile() {
  if (!botaoMenu || !menu) return;

  // Clique no hambúrguer: inverte o estado (aberto ↔ fechado)
  botaoMenu.addEventListener("click", function () {
    definirMenu(!menuEstaAberto());
  });

  // Clique num link do menu: fecha
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      definirMenu(false);
    });
  });

  // Tecla Esc: fecha e devolve o foco ao botão
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && menuEstaAberto()) {
      definirMenu(false);
      botaoMenu.focus();
    }
  });

  // Clique fora do menu: fecha também
  document.addEventListener("click", function (evento) {
    if (menuEstaAberto() && !menu.contains(evento.target) && !botaoMenu.contains(evento.target)) {
      definirMenu(false);
    }
  });
}


/* ---------- 6. Rolagem suave ---------- */

// Guarda a animação de rolagem em andamento (para poder cancelar).
let animacaoDeRolagem = null;

// Curva de "acelera e desacelera": começa devagar, corre no meio e freia no fim.
// Recebe um número de 0 a 1 (quanto do tempo passou) e devolve de 0 a 1 (quanto andar).
function suavizar(progresso) {
  return progresso < 0.5
    ? 4 * progresso * progresso * progresso
    : 1 - Math.pow(-2 * progresso + 2, 3) / 2;
}

// Rola a página até a posição "alvoY" (em pixels a partir do topo), com animação.
// Funciona quadro a quadro com requestAnimationFrame, que o navegador chama
// cerca de 60 vezes por segundo.
function rolarAte(alvoY) {
  const inicioY = window.scrollY;
  const distancia = alvoY - inicioY;
  if (Math.abs(distancia) < 2) return;

  // Distâncias maiores levam um pouco mais de tempo (entre 0,5s e 1,1s)
  const duracao = Math.min(1100, Math.max(500, Math.abs(distancia) * 0.35));
  let comeco = null;

  // Se a pessoa girar a rodinha ou tocar na tela, a animação para e devolve o controle
  function cancelar() {
    cancelAnimationFrame(animacaoDeRolagem);
    window.removeEventListener("wheel", cancelar);
    window.removeEventListener("touchstart", cancelar);
  }
  cancelAnimationFrame(animacaoDeRolagem);
  window.addEventListener("wheel", cancelar, { passive: true });
  window.addEventListener("touchstart", cancelar, { passive: true });

  function quadro(agora) {
    if (comeco === null) comeco = agora;
    const progresso = Math.min((agora - comeco) / duracao, 1);
    window.scrollTo(0, inicioY + distancia * suavizar(progresso));

    if (progresso < 1) {
      animacaoDeRolagem = requestAnimationFrame(quadro);
    } else {
      cancelar(); // terminou: remove os "ouvintes" da rodinha e do toque
    }
  }

  animacaoDeRolagem = requestAnimationFrame(quadro);
}

// Calcula onde a seção começa, descontando o espaço do header fixo
// (o scroll-margin-top definido no CSS).
function posicaoDaSecao(secao) {
  const margem = parseFloat(getComputedStyle(secao).scrollMarginTop) || 0;
  const y = secao.getBoundingClientRect().top + window.scrollY - margem;
  return Math.max(0, y);
}

// Faz os links internos (href="#projetos", "voltar ao topo", etc.) rolarem
// com animação até a seção.
function iniciarRolagemSuave() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (evento) {
      const destino = link.getAttribute("href");
      if (destino.length < 2) return; // ignora href="#"

      const secao = document.querySelector(destino);
      if (!secao) return;

      evento.preventDefault(); // impede o "pulo" seco padrão do navegador

      // "Início" e "voltar ao topo" vão até o topo de verdade da página
      const alvoY = destino === "#inicio" ? 0 : posicaoDaSecao(secao);
      rolarAte(alvoY);

      // Atualiza o endereço (ex.: .../#projetos) sem pular a página
      try {
        history.pushState(null, "", destino);
      } catch (erro) {
        // alguns navegadores bloqueiam isso ao abrir o arquivo direto; sem problema
      }

      // Move o foco para a seção: quem usa teclado continua dali
      secao.focus({ preventScroll: true });
    });
  });
}


// Atualiza a linha laranja embaixo do header conforme a página é rolada.
function iniciarBarraDeProgresso() {
  const barra = document.querySelector(".scroll-progress");
  if (!barra) return;

  let agendado = false;

  function atualizar() {
    // Quanto dá para rolar no total (altura da página menos a altura da tela)
    const total = document.documentElement.scrollHeight - window.innerHeight;
    // Progresso de 0 (topo) a 1 (fim da página)
    const progresso = total > 0 ? window.scrollY / total : 0;
    barra.style.setProperty("--progresso", progresso.toFixed(4));
    agendado = false;
  }

  // O evento "scroll" dispara muitas vezes por segundo; o requestAnimationFrame
  // junta tudo numa atualização por quadro, para não pesar
  function aoRolar() {
    if (!agendado) {
      agendado = true;
      requestAnimationFrame(atualizar);
    }
  }

  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", aoRolar);
  atualizar();
}


/* ---------- 7. Link ativo no menu ---------- */

// Pinta de laranja o link do menu da seção que está no meio da tela.
function iniciarLinkAtivo() {
  const links = document.querySelectorAll(".nav__link");
  if (!("IntersectionObserver" in window) || links.length === 0) return;

  function marcarLinkAtivo(idDaSecao) {
    links.forEach(function (link) {
      const ativo = link.getAttribute("href") === "#" + idDaSecao;
      link.classList.toggle("is-active", ativo);
      if (ativo) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // O IntersectionObserver "vigia" elementos e avisa quando entram ou saem da tela.
  // O rootMargin cria uma faixa fina no meio da tela: a seção que cruza essa
  // faixa é a que está sendo lida.
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) marcarLinkAtivo(entrada.target.id);
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  links.forEach(function (link) {
    const secao = document.querySelector(link.getAttribute("href"));
    if (secao) observador.observe(secao);
  });

  marcarLinkAtivo("inicio"); // começa com "Início" marcado
}


/* ---------- 8. Animação de entrada ---------- */

// Prepara o observador que mostra os cartões quando eles entram na tela.
function iniciarRevelacao() {
  // Sem suporte ou com "menos movimento": mostra tudo de uma vez
  if (!("IntersectionObserver" in window) || prefereMenosMovimento.matches) {
    document.querySelectorAll(".reveal").forEach(function (elemento) {
      elemento.classList.add("is-visible");
    });
    return;
  }

  observadorDeEntrada = new IntersectionObserver(function (entradas, observador) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-visible"); // o CSS faz a animação
        observador.unobserve(entrada.target);       // só anima uma vez
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(function (elemento) {
    observadorDeEntrada.observe(elemento);
  });
}

// Pede para animar um elemento criado depois (como os cartões de projeto).
function revelarQuandoEntrar(elemento) {
  if (observadorDeEntrada) {
    observadorDeEntrada.observe(elemento);
  } else {
    elemento.classList.add("is-visible");
  }
}


/* ---------- 9. Terminal digitando ---------- */

// Escreve o comando letra por letra, depois mostra a linha de sucesso
// e leva o cursor piscando para a última linha.
function iniciarTerminal() {
  const textoComando = document.getElementById("terminal-comando");
  const linhaOk = document.getElementById("terminal-ok");
  const linhaFinal = document.getElementById("terminal-final");
  const cursor = document.querySelector(".terminal__cursor");
  if (!textoComando || !linhaOk || !linhaFinal || !cursor) return;

  // Mostra o resultado final de uma vez
  function mostrarResultado() {
    linhaOk.hidden = false;
    linhaFinal.hidden = false;
    linhaFinal.append(cursor); // move o cursor para a última linha
  }

  // Com "menos movimento", nada de digitar: aparece tudo pronto
  if (prefereMenosMovimento.matches) {
    textoComando.textContent = COMANDO_TERMINAL;
    mostrarResultado();
    return;
  }

  let letrasDigitadas = 0;

  function digitarProximaLetra() {
    letrasDigitadas++;
    textoComando.textContent = COMANDO_TERMINAL.slice(0, letrasDigitadas);

    if (letrasDigitadas < COMANDO_TERMINAL.length) {
      // Um tempinho aleatório entre as letras parece mais "humano"
      setTimeout(digitarProximaLetra, 60 + Math.random() * 80);
    } else {
      // Terminou: espera meio segundo, como se o deploy estivesse rodando
      setTimeout(mostrarResultado, 700);
    }
  }

  setTimeout(digitarProximaLetra, 900); // pequena pausa antes de começar
}


/* ---------- 10. Copiar e-mail ---------- */

// Mostra o aviso flutuante por 2 segundos.
function mostrarAviso(mensagem) {
  const aviso = document.getElementById("aviso");
  if (!aviso) return;

  aviso.textContent = mensagem;
  aviso.classList.add("is-visible");

  // Se o aviso já estava na tela, reinicia a contagem
  clearTimeout(timerDoAviso);
  timerDoAviso = setTimeout(function () {
    aviso.classList.remove("is-visible");
  }, 2000);
}

// Plano B para navegadores sem navigator.clipboard:
// cria um campo invisível, seleciona o texto e usa o comando "copiar" antigo.
function copiarDoJeitoAntigo(texto) {
  const campo = document.createElement("textarea");
  campo.value = texto;
  campo.setAttribute("readonly", "");
  campo.style.position = "fixed";
  campo.style.opacity = "0";
  document.body.append(campo);
  campo.select();
  let deuCerto = false;
  try {
    deuCerto = document.execCommand("copy");
  } catch (erro) {
    deuCerto = false;
  }
  campo.remove();
  return deuCerto;
}

// Copia o e-mail. "async" permite usar "await" (esperar a cópia terminar).
async function copiarEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    mostrarAviso(t("toastCopied"));
  } catch (erro) {
    if (copiarDoJeitoAntigo(EMAIL)) {
      mostrarAviso(t("toastCopied"));
    } else {
      mostrarAviso(t("toastError") + " " + EMAIL);
    }
  }
}

function iniciarCopiaDeEmail() {
  const botao = document.getElementById("botao-email");
  const texto = document.getElementById("email-texto");
  if (!botao) return;

  if (texto) texto.textContent = EMAIL; // o botão mostra o e-mail da constante
  botao.addEventListener("click", copiarEmail);
}


/* ---------- 11. Foto (espaço reservado) ---------- */

// Se assets/foto.jpg ainda não existir, esconde a imagem quebrada
// e deixa aparecer o texto "Foto".
function iniciarFotoReserva() {
  const cartao = document.querySelector(".photo");
  const imagem = cartao && cartao.querySelector("img");
  if (!imagem) return;

  function semFoto() {
    cartao.classList.add("is-empty");
  }

  // A imagem pode ter falhado antes deste código rodar: conferimos as duas situações
  if (imagem.complete && imagem.naturalWidth === 0) {
    semFoto();
  } else {
    imagem.addEventListener("error", semFoto);
  }
}


/* ---------- 12. Tema claro / escuro ---------- */

// Diz qual tema está ativo agora: "light" (claro) ou "dark" (escuro).
// O tema fica no atributo data-theme do <html>; sem ele, o tema é escuro.
function temaAtual() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

// Atualiza o texto do botão de tema (lido pelo leitor de tela)
// e a cor da barra do navegador no celular.
function atualizarBotaoDeTema() {
  const botao = document.querySelector(".theme-toggle");
  const claro = temaAtual() === "light";

  // O botão diz o que vai acontecer ao clicar: no escuro, "mudar para o claro"
  if (botao) botao.setAttribute("aria-label", t(claro ? "themeToDark" : "themeToLight"));

  const metaCor = document.querySelector('meta[name="theme-color"]');
  if (metaCor) metaCor.content = COR_DA_BARRA[temaAtual()];
}

// Aplica um tema e guarda a escolha para a próxima visita.
function aplicarTema(tema) {
  if (tema === "light") {
    document.documentElement.dataset.theme = "light";
  } else {
    delete document.documentElement.dataset.theme; // sem atributo = escuro
  }

  try {
    localStorage.setItem(CHAVE_TEMA, tema);
  } catch (erro) {
    // Se não der para salvar, o tema só não fica lembrado.
  }

  atualizarBotaoDeTema();
}

function iniciarTema() {
  const botao = document.querySelector(".theme-toggle");
  if (!botao) return;

  // Cada clique inverte o tema: escuro → claro → escuro...
  botao.addEventListener("click", function () {
    aplicarTema(temaAtual() === "light" ? "dark" : "light");
  });

  atualizarBotaoDeTema();
}


/* ---------- 13. Começar tudo ---------- */

function iniciar() {
  iniciarRevelacao();                           // antes dos projetos, que usam o observador
  aplicarIdioma(escolherIdiomaInicial(), false); // traduz a página e desenha os projetos
  configurarBotoesDeIdioma();
  iniciarMenuMobile();
  iniciarRolagemSuave();
  iniciarBarraDeProgresso();
  iniciarLinkAtivo();
  iniciarTerminal();
  iniciarCopiaDeEmail();
  iniciarFotoReserva();
  iniciarTema();
}

iniciar();
