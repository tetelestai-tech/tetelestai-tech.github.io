// Shared interface copy and homepage content (PT/EN).
// Positioning approved by Carlos on 2026-11-18: the homepage presents AI and automation for law firms and
// notary and registry offices (cartórios) in the Federal District, and asks for a free diagnosis over WhatsApp.
// Websites and landing pages (R$ 297 + R$ 97/month) live on their own pages. Texts come from the approved
// prototype (site-novo-2026-11/fonte/prototipo-home.html); do not add clients, figures or promises.

import { APP_STORE_LINKS, DE_ROLE_APP_STORE } from "./app-store-links.mjs";

const NB = " "; // non-breaking space between "R$" and the amount

export const UI = {
  pt: {
    lang: "pt-BR",
    skip: "Pular para o conteúdo",
    homeLabel: "Início",
    brandLabel: "Tetelestai — início",
    navLabel: "Navegação principal",
    nav: [
      ["sites", "Sites"], ["landingPages", "Landing pages"], ["portfolio", "Projetos"],
    ],
    // Anchors of the homepage header and menu.
    homeNav: [["#desafio", "Para quem"], ["#como", "Como funciona"], ["#preco", "Preço"], ["#duvidas", "Dúvidas"], ["/criacao-de-landing-pages/", "Sites"]],
    cta: "Pedir orçamento",
    ctaWhatsApp: "Pedir orçamento no WhatsApp",
    waDefault: "Olá! Vim pelo site da Tetelestai e quero um orçamento.",
    // Primary goal of the homepage (Carlos, 18/11): a free diagnosis through WhatsApp.
    ctaDiagnosis: "Pedir diagnóstico",
    ctaDiagnosisShort: "Diagnóstico",
    ctaDiagnosisLong: "Pedir diagnóstico grátis no WhatsApp",
    waDiagnosis: "Olá! Quero o diagnóstico de IA e automação.",
    // Under the final button (20/11): the e-mail as a second way in, and who answers first on WhatsApp (diagnosis pages).
    emailAlt: "Prefere e-mail?",
    agentNote: "Quem responde primeiro é a nossa assistente virtual de IA, o mesmo tipo de atendimento que oferecemos. Você pode pedir atendimento humano a qualquer momento.",
    // Preço e disponibilidade da campanha são confirmados na proposta.
    ctaLanding: "Pedir proposta",
    ctaLandingLong: "Pedir proposta de landing page",
    waLanding: "Olá! Quero uma proposta de landing page. A promoção para oficinas e marcenarias do DF ainda está disponível?",
    floatLabel: "Conversar no WhatsApp",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    languageLabel: "Idioma",
    breadcrumbLabel: "Caminho da página",
    visitSite: "Visitar o site",
    seeCase: "Ver como foi feito",
    safety: "No primeiro contato, não envie senhas, dados bancários, documentos de identidade, currículos completos ou outras informações sensíveis.",
    footer: {
      descriptor: "IA e automação · advocacia e cartórios",
      tagline: "Tecnologia com propósito.",
      location: "Brasília-DF · atendimento online",
      columns: [
        { title: "Também fazemos", links: [{ label: "Sites e landing pages", key: "landingPages" }, { label: "Projetos entregues", key: "portfolio" }] },
        { title: "Outros produtos", links: [
          { label: "Exato Teor", href: "https://exatoteor.com.br/" },
          { label: "De Rolê", href: DE_ROLE_APP_STORE.url, app: DE_ROLE_APP_STORE.id },
          { label: "À Mesa", href: "https://amesa.app/" },
          { label: "Tempo de Recarga", href: APP_STORE_LINKS.button, app: "6815378368" },
        ] },
      ],
      contact: "Contato",
      company: "Tetelestai Soluções em Tecnologia Ltda. · CNPJ 58.138.258/0001-39",
      otherLanguage: "English",
      verse: "Está consumado!",
      verseReference: "João 19:30",
    },
    notFound: {
      kicker: "Página não encontrada",
      title: "Este endereço não existe",
      text: "Volte ao início para conhecer as soluções da Tetelestai.",
      back: "Ir para o início",
      cta: "Pedir diagnóstico grátis no WhatsApp",
      linksLabel: "Páginas do site",
      links: [
        { key: "advocacia", title: "Escritórios de advocacia", text: "IA e WhatsApp para o primeiro atendimento e os pedidos de retorno." },
        { key: "cartorios", title: "Cartórios", text: "Atendimento inicial, listas de documentos e transcrição para ata notarial." },
        { key: "landingPages", title: "Sites e landing pages", text: "Página no ar com domínio, hospedagem e atualização mensal." },
        { key: "portfolio", title: "Projetos entregues", text: "Sites de clientes no ar e aplicativos na App Store." },
      ],
      metaTitle: "Página não encontrada | Tetelestai",
    },
  },
  en: {
    lang: "en",
    skip: "Skip to content",
    homeLabel: "Home",
    brandLabel: "Tetelestai — home",
    navLabel: "Primary navigation",
    nav: [
      ["sites", "Websites"], ["landingPages", "Landing pages"], ["portfolio", "Projects"],
    ],
    homeNav: [["#desafio", "Who it's for"], ["#como", "How it works"], ["#preco", "Pricing"], ["#duvidas", "FAQ"], ["/en/landing-pages/", "Websites"]],
    cta: "Get a quote",
    ctaWhatsApp: "Get a quote on WhatsApp",
    waDefault: "Hi! I found Tetelestai's website and I'd like a quote.",
    ctaDiagnosis: "Request a diagnosis",
    ctaDiagnosisShort: "Diagnosis",
    ctaDiagnosisLong: "Request a free diagnosis on WhatsApp",
    waDiagnosis: "Hello! I'd like the AI and automation diagnosis.",
    emailAlt: "Prefer email?",
    agentNote: "The first reply comes from our AI virtual assistant, the same kind of service we offer. You can ask for a person at any time.",
    ctaLanding: "Get a quote",
    ctaLandingLong: "Get a landing page quote",
    waLanding: "Hi! I’d like a landing page quote. Is the offer for auto repair and woodworking shops in the Federal District still available?",
    floatLabel: "Chat on WhatsApp",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    languageLabel: "Language",
    breadcrumbLabel: "Breadcrumb",
    visitSite: "Visit the website (Portuguese)",
    seeCase: "See how it was made",
    safety: "Do not send passwords, banking details, identity documents, full CVs or other sensitive information in the first contact.",
    footer: {
      descriptor: "AI and automation · law firms and notary offices",
      tagline: "Technology with purpose.",
      location: "Based in Brasília · online support",
      columns: [
        { title: "We also offer", links: [{ label: "Websites and landing pages", key: "landingPages" }, { label: "Delivered projects", key: "portfolio" }] },
        { title: "Other products", links: [
          { label: "Exato Teor", href: "https://exatoteor.com.br/" },
          { label: "De Rolê", href: DE_ROLE_APP_STORE.url, app: DE_ROLE_APP_STORE.id },
          { label: "À Mesa", href: "https://amesa.app/" },
          { label: "Tempo de Recarga", href: APP_STORE_LINKS.button, app: "6815378368" },
        ] },
      ],
      contact: "Contact",
      company: "Tetelestai Soluções em Tecnologia Ltda. · CNPJ 58.138.258/0001-39",
      otherLanguage: "Português",
      verse: "It is finished!",
      verseReference: "John 19:30",
    },
    notFound: {
      kicker: "Page not found",
      title: "This address does not exist",
      text: "Return home to explore Tetelestai's solutions.",
      back: "Go to the homepage",
      cta: "Request a free diagnosis on WhatsApp",
      linksLabel: "Pages of the site",
      links: [
        { key: "advocacia", title: "Law firms", text: "AI and WhatsApp for initial inquiries and callback requests." },
        { key: "cartorios", title: "Notary offices", text: "First contact, document checklists and transcription for notarial records." },
        { key: "landingPages", title: "Websites and landing pages", text: "A page live with domain, hosting and a monthly update." },
        { key: "portfolio", title: "Delivered projects", text: "Client websites live and apps on the App Store." },
      ],
      metaTitle: "Page not found | Tetelestai",
    },
  },
};

export const HOME = {
  pt: {
    path: "/",
    metaTitle: "IA e automação para advocacia e cartórios do DF | Tetelestai",
    metaDescription: "IA e automação para escritórios de advocacia e cartórios do DF. Atendimento inicial e acesso a listas de documentos pelo WhatsApp.",
    hero: {
      eyebrow: "IA e automação · Distrito Federal",
      title: "IA e automação para escritórios de advocacia e cartórios do DF.",
      lede: "Atendimento inicial no WhatsApp para quem precisa de um retorno do escritório ou da lista de documentos do cartório.",
      cta: "Pedir diagnóstico grátis no WhatsApp",
      secondary: "Ver como funciona",
      note: "De 30 a 45 minutos, por vídeo ou visita. Termina em proposta por escrito.",
      ficha: {
        label: "Ilustração: exemplo de uma ficha com as informações da conversa no WhatsApp",
        // Two examples, law firm first (approved on 2026-11-18): the opening must not read as "only notarial records".
        // The law firm example shows intake and hand-off only, never an answer to a legal question (OAB 205/2021).
        switchLabel: "Exemplo de atendimento",
        tagLabel: "Primeiro contato",
        messageNote: "Mensagem recebida fora do expediente",
        title: "Ficha de atendimento",
        terms: ["Assunto", "Próximo passo", "Preferência de retorno", "Responsável"],
        examples: [
          { name: "Escritório", when: "terça, 19h42", message: "Boa noite. Queria um retorno do escritório pela manhã.", values: ["Pedido de retorno", "Combinar a conversa", "Manhã, a confirmar", "Equipe do escritório"] },
          { name: "Cartório", when: "quarta, 17h48", message: "Boa tarde. Quais documentos preciso levar para fazer uma procuração?", values: ["Procuração", "Consultar o link da lista", "Sem pedido de retorno", "Equipe do cartório"] },
        ],
        foot: "Ilustração do fluxo, sem dados de clientes.",
      },
    },
    // "{sites}" and "{apps}" are counted from the portfolio data, never typed by hand.
    // Offer strip (Carlos chose "Caminho B" on 2026-12-15): what the buyer gets and what it costs to start.
    // Same figures and terms as the price block and the FAQ below; change the three together.
    factsLabel: "Resumo da oferta",
    facts: [
      { title: "Diagnóstico grátis", text: "De 30 a 45 minutos, por vídeo ou visita." },
      { title: "Proposta em três opções", text: "Por escrito, em PDF, com o que entra, o preço e o prazo." },
      { title: `A partir de R$${NB}2.500`, text: `De implantação, mais R$${NB}500 por mês.` },
      { title: "Sem multa para sair", text: "Mínimo de 3 meses. Depois, 30 dias de aviso." },
    ],
    challenge: {
      eyebrow: "Para quem", title: "Qual é o seu desafio hoje?", lead: "O trabalho começa pelo que mais toma tempo da sua equipe.",
      cards: [
        {
          title: "Escritório de advocacia",
          items: [
            ["O cliente chama à noite e fica sem resposta.", "A IA identifica o assunto. Se o cliente pedir um retorno e ainda não tiver indicado o turno, ela pergunta se ele prefere manhã ou tarde."],
            ["A agenda vive em mensagens soltas.", "A IA registra a preferência de turno. O escritório combina o horário com o cliente."],
            ["O cliente tem uma dúvida jurídica.", "O agente oferece atendimento pela equipe sem avaliar o caso."],
          ],
          rule: ["Regra da OAB respeitada.", "O agente não responde consulta jurídica e não fala de honorários (Provimento 205/2021)."],
          // Page of this audience (20/11).
          link: { label: "Ver a página para escritórios de advocacia", key: "advocacia" },
        },
        {
          title: "Cartório",
          items: [
            ["O balcão responde as mesmas perguntas o dia todo.", "O atendimento inicial informa o horário da equipe e indica o link da lista do cartório."],
            ["Transcrever conversa para ata notarial toma horas.", "Em um serviço separado, o Exato Teor organiza texto, áudio e mídia para o escrevente conferir."],
            ["Os atos são marcados por telefone.", "A IA oferece atendimento humano e aguarda a resposta. O cartório confirma a data e o horário."],
          ],
          rule: ["O cartório não cobra nada em nosso nome.", "As ferramentas ficam na conta da serventia, sob a responsabilidade do titular."],
          // Page of this audience (20/11).
          link: { label: "Ver a página para cartórios", key: "cartorios" },
        },
      ],
    },
    how: {
      eyebrow: "Como funciona", title: "Do diagnóstico à operação, em três passos.",
      steps: [
        ["Diagnóstico grátis", "De 30 a 45 minutos, por vídeo ou visita. Você mostra como o atendimento acontece hoje e onde ele trava."],
        ["Proposta por escrito", "Três opções em PDF, com o que entra em cada uma, o preço e o prazo. Sem promessa de resultado."],
        ["Implantação e acompanhamento", "Antes de ativar, testamos com sua equipe e aguardamos sua aprovação. Depois, revisamos o atendimento toda semana."],
      ],
    },
    offer: {
      eyebrow: "O que entregamos", title: "Quatro frentes. Você escolhe por onde começar.",
      items: [
        ["Atendimento inicial no WhatsApp", "A IA identifica o assunto e oferece atendimento humano. A pessoa pode pedir um retorno do escritório ou consultar a lista do cartório."],
        ["Recursos sob avaliação", "Agendamento, remarcação, lembretes, consulta de andamento e integração com sistemas exigem avaliação técnica e orçamento à parte."],
        ["Automação de documentos", "Avaliamos à parte quais campos podem ser preenchidos automaticamente. A equipe confere os dados."],
        ["Treinamento da equipe", "Para a sua equipe usar IA no trabalho com segurança."],
      ],
      price: {
        eyebrow: "Preço",
        title: `A partir de R$${NB}2.500 de implantação + R$${NB}500 por mês.`,
        items: [
          "Implantação em duas partes: 50% no aceite e 50% na entrega.",
          "Mínimo de 3 meses de mensalidade. Depois, cancelamento com 30 dias de aviso, sem multa.",
          "A mensalidade cobre a revisão semanal das conversas, ajustes e suporte.",
          "A plataforma do agente e a API do WhatsApp ficam na sua conta e são pagas à parte.",
        ],
        cta: "Pedir diagnóstico grátis",
      },
    },
    commitments: {
      eyebrow: "Compromissos", title: "O que vale em todo projeto.",
      items: [
        ["WhatsApp só pela API oficial", "Sem aplicativo paralelo e sem disparo em massa. É o caminho que a própria Meta oferece para automatizar o atendimento."],
        ["Ferramentas em seu nome", "As ferramentas são contratadas no nome do escritório ou da serventia. Se o contrato acabar, elas continuam suas."],
        ["Dentro das regras da profissão", "Seguimos o Provimento 205/2021 da OAB e o Código de Normas dos cartórios do DF no que a automação pode e não pode fazer."],
        ["Uma pessoa revisa toda semana", "Com os acessos definidos no projeto, uma pessoa revisa o atendimento e informa os ajustes."],
      ],
    },
    who: {
      eyebrow: "Quem faz", title: "Engenharia de banco, aplicada ao seu atendimento.",
      cards: [
        { title: "Quem constrói", text: "A parte técnica é conduzida por um engenheiro de software com 14 anos de liderança técnica em banco. Sigilo, auditoria e operação que não pode parar fazem parte da formação de quem entrega." },
        { title: "Exato Teor", text: "Produto da TETELESTAI no ar. Transcreve conversas de WhatsApp para ata notarial, com texto, áudio e mídia organizados para conferência.", link: { label: "Conhecer o Exato Teor", href: "https://exatoteor.com.br/" } },
      ],
    },
    faqTitle: { eyebrow: "Dúvidas", title: "Antes de pedir o diagnóstico." },
    faqs: [
      { q: "Quanto custa?", a: `A partir de R$${NB}2.500 de implantação e R$${NB}500 por mês. O valor do seu caso sai na proposta, depois do diagnóstico, com três opções.` },
      { q: "Escritório de advocacia pode usar atendimento automático?", a: "Pode, com limites. O atendimento pessoal e a responsabilidade continuam com o advogado. Na triagem proposta, o agente não solicita documentos, não responde consulta jurídica e não fala de honorários." },
      { q: "Onde ficam os dados dos meus clientes?", a: "Depende das ferramentas usadas no projeto. Antes de ativar, identificamos quais plataformas processam as mensagens, onde ficam salvas e quem pode acessá-las." },
      { q: "Preciso trocar o número do WhatsApp?", a: "Depende de como o número é usado hoje. Isso é visto no diagnóstico, antes de qualquer mudança." },
      { q: "Em quanto tempo fica pronto?", a: "O prazo depende do que for escolhido e vem escrito na proposta." },
      { q: "E se eu quiser cancelar?", a: "Há um mínimo de 3 meses de mensalidade. Depois disso, basta avisar com 30 dias de antecedência, sem multa." },
      { q: "Vocês garantem mais clientes ou mais atos?", a: "Não. A proposta é facilitar o primeiro atendimento e reduzir tarefas repetitivas. Os resultados dependem também da rotina da sua equipe." },
    ],
    final: {
      title: "Peça o diagnóstico e veja o que dá para automatizar.",
      text: "Em 30 a 45 minutos, conversamos sobre o que sua equipe repete todos os dias e o que dá para automatizar.",
      cta: "Pedir diagnóstico grátis no WhatsApp",
      note: "No primeiro contato, não envie senhas, dados bancários, documentos de identidade nem informações de clientes.",
    },
    // Visible description of the Service structured data (same sentence as the hero text).
    serviceName: "IA e automação para escritórios de advocacia e cartórios",
    serviceArea: "Distrito Federal",
  },
  en: {
    path: "/en/",
    metaTitle: "AI and automation for law firms and notary offices in Brasília | Tetelestai",
    metaDescription: "AI and automation for law firms and notary offices in the Federal District. Initial inquiries and document checklists on WhatsApp.",
    hero: {
      eyebrow: "AI and automation · Federal District",
      title: "AI and automation for law firms and notary and registry offices in the Federal District.",
      lede: "WhatsApp support for people requesting a callback from a law firm or a document checklist from a notary office.",
      cta: "Request a free diagnosis on WhatsApp",
      secondary: "See how it works",
      note: "30 to 45 minutes, by video or on-site visit. It ends in a written proposal.",
      ficha: {
        label: "Illustration: sample record based on a WhatsApp conversation",
        switchLabel: "Service example",
        tagLabel: "First contact",
        messageNote: "Message received outside business hours",
        title: "Service record",
        terms: ["Subject", "Next step", "Preferred callback time", "Responsible team"],
        examples: [
          { name: "Law firm", when: "Tuesday, 7:42 pm", message: "Good evening. I'd like a call back in the morning.", values: ["Callback request", "Arrange the call", "Morning, to be confirmed", "Office team"] },
          { name: "Notary office", when: "Wednesday, 5:48 pm", message: "Good afternoon. What documents do I need for a power of attorney?", values: ["Power of attorney", "Open the checklist link", "No callback requested", "Notary office team"] },
        ],
        foot: "Illustration of the flow, with no client data.",
      },
    },
    factsLabel: "Offer summary",
    facts: [
      { title: "Free diagnosis", text: "30 to 45 minutes, by video or on-site visit." },
      { title: "Proposal with three options", text: "In writing, as a PDF, with what is included, the price and the timeline." },
      { title: `From R$${NB}2,500`, text: `In setup, plus R$${NB}500 per month.` },
      { title: "No fee to leave", text: "Minimum of 3 months. After that, 30 days' notice." },
    ],
    challenge: {
      eyebrow: "Who it's for", title: "What is your challenge today?", lead: "The work starts with what takes your team the most time.",
      cards: [
        {
          title: "Law firm",
          items: [
            ["The client messages at night and gets no answer.", "The assistant identifies the topic. If the client asks for a callback without giving a preference, it asks whether morning or afternoon works best."],
            ["The calendar lives in scattered messages.", "The assistant records the client’s preference. The firm agrees on a time with the client."],
            ["The client has a legal question.", "The assistant offers to put the client in touch with the team without assessing the case."],
          ],
          rule: ["Brazilian Bar Association (OAB) rule respected.", "The agent does not answer legal consultations and does not discuss fees (Provimento 205/2021)."],
          // Page of this audience (20/11).
          link: { label: "See the page for law firms", key: "advocacia" },
        },
        {
          title: "Notary and registry office",
          items: [
            ["The counter answers the same questions all day.", "The assistant shares staff hours and a link to the checklist approved by the notary office."],
            ["Transcribing a conversation for a notarial record takes hours.", "Exato Teor is a separate service that organizes text, audio and media for the clerk to check."],
            ["Notarial acts are booked by phone.", "The assistant offers to connect the person with staff and waits for a reply. The office confirms the date and time."],
          ],
          rule: ["The notary office charges nothing in our name.", "The tools stay in the account of the office (serventia), under the responsibility of its titular notary."],
          // Page of this audience (20/11).
          link: { label: "See the page for notary offices", key: "cartorios" },
        },
      ],
    },
    how: {
      eyebrow: "How it works", title: "From diagnosis to operation, in three steps.",
      steps: [
        ["Free diagnosis", "30 to 45 minutes, by video or on-site visit. You show how service works today and where it gets stuck."],
        ["Written proposal", "Three options in PDF, with what each one includes, the price and the timeline. No promise of results."],
        ["Setup and follow-up", "We test with your team and wait for your approval before going live. We then review the service every week."],
      ],
    },
    offer: {
      eyebrow: "What we deliver", title: "Four fronts. You choose where to start.",
      items: [
        ["First-contact service on WhatsApp", "The assistant identifies the topic and offers help from staff. People can request a callback from the firm or check the notary office’s document list."],
        ["Features subject to review", "Scheduling, rescheduling, reminders, status checks and system integrations require a technical assessment and a separate quote."],
        ["Document automation", "We separately assess which fields can be filled in automatically. Your team checks the data."],
        ["Team training", "So that your team uses AI at work safely."],
      ],
      price: {
        eyebrow: "Pricing",
        title: `From R$${NB}2,500 in setup + R$${NB}500 per month.`,
        items: [
          "Setup in two parts: 50% on acceptance and 50% on delivery.",
          "Minimum of 3 months of monthly fees. After that, cancellation with 30 days' notice, with no fee.",
          "The monthly fee covers the weekly review of conversations, adjustments and support.",
          "The agent platform and the WhatsApp API stay in your account and are paid separately.",
        ],
        cta: "Request a free diagnosis",
      },
    },
    commitments: {
      eyebrow: "Commitments", title: "What holds for every project.",
      items: [
        ["WhatsApp only through the official API", "No parallel app and no mass messaging. It is the path Meta itself offers to automate customer service."],
        ["Tools in your name", "The tools are contracted in the name of the firm or the notary and registry office. If the contract ends, they stay yours."],
        ["Within the rules of the profession", "We follow the Brazilian Bar Association's (OAB) Provimento 205/2021 and the Federal District notary offices' Code of Norms on what automation can and cannot do."],
        ["A person reviews it every week", "A reviewer uses the access agreed for the project to assess the service and report changes."],
      ],
    },
    who: {
      eyebrow: "Who does it", title: "Banking engineering, applied to your customer service.",
      cards: [
        { title: "Who builds it", text: "The technical side is led by a software engineer with 14 years of technical leadership in banking. Confidentiality, auditing and operations that cannot stop are part of the background of whoever delivers." },
        { title: "Exato Teor", text: "A TETELESTAI product that is live. It transcribes WhatsApp conversations for notarial records, with text, audio and media organized for checking.", link: { label: "Learn about Exato Teor", href: "https://exatoteor.com.br/" } },
      ],
    },
    faqTitle: { eyebrow: "FAQ", title: "Before you request the diagnosis." },
    faqs: [
      { q: "How much does it cost?", a: `From R$${NB}2,500 in setup and R$${NB}500 per month. The amount for your case comes in the proposal, after the diagnosis, with three options.` },
      { q: "Can a law firm use automated customer service?", a: "Yes, within limits. The lawyer remains responsible for personal service. In the proposed intake process, the assistant does not request documents. It does not answer legal consultations and does not discuss fees." },
      { q: "Where is my clients' data kept?", a: "That depends on the tools used in the project. Before activation, we identify which platforms process messages, where they are stored and who can access them." },
      { q: "Do I need to change my WhatsApp number?", a: "It depends on how the number is used today. That is looked at in the diagnosis, before any change." },
      { q: "How long does it take?", a: "The timeline depends on what you choose and is written in the proposal." },
      { q: "What if I want to cancel?", a: "There is a minimum of 3 months of monthly fees. After that, just give 30 days' notice, with no fee." },
      { q: "Do you guarantee more clients or more notarial acts?", a: "No. The aim is to help with first contact and reduce repetitive tasks. Results also depend on how your team works." },
    ],
    final: {
      title: "Request the diagnosis and see what can be automated.",
      text: "In 30 to 45 minutes, we discuss what your team does repeatedly and what could be automated.",
      cta: "Request a free diagnosis on WhatsApp",
      note: "In the first contact, do not send passwords, banking details, identity documents or client information.",
    },
    serviceName: "AI and automation for law firms and notary offices",
    serviceArea: "Distrito Federal",
  },
};

// Shared building blocks reused by several pages.
export const SITE_STEPS = {
  pt: [
    { k: "Passo 1", title: "Você apresenta sua empresa", text: "Conte quais serviços oferece, para quem e o que o cliente precisa encontrar no site." },
    { k: "Passo 2", title: "Você recebe o orçamento", text: "O site institucional é sob orçamento. A proposta detalha as páginas, os recursos, o preço, o prazo e os ajustes incluídos." },
    { k: "Passo 3", title: "Você revisa o site", text: "Confira as páginas e peça os ajustes combinados na proposta. Só publicamos o site com a sua aprovação." },
  ],
  en: [
    { k: "Step 1", title: "Tell us about your business", text: "Tell us what you offer, who you serve and what customers need to find on your website." },
    { k: "Step 2", title: "Get a custom quote", text: "We quote each website individually. The proposal lists the pages, features, price, timeline and included revisions." },
    { k: "Step 3", title: "Review your website", text: "Check the pages and request the changes agreed in the proposal. We only publish the website with your approval." },
  ],
};

export const HOW_STEPS = {
  pt: [
    { k: "Passo 1", title: "Você conta o que vende", text: "Pelo WhatsApp: o que você oferece, para quem e o que o cliente precisa fazer depois de ler a página." },
    { k: "Passo 2", title: "Você recebe a proposta", text: "A gente confirma por escrito se a oferta ainda está disponível, o valor, o prazo e o que está incluso. Pedir uma proposta não reserva a promoção." },
    { k: "Passo 3", title: "A página vai ao ar", text: "Você recebe a primeira versão em até 2 dias úteis após a confirmação do pagamento e o recebimento de todo o material. Você pode pedir uma rodada de ajustes. Só publicamos com a sua aprovação." },
  ],
  en: [
    { k: "Step 1", title: "Tell us what you sell", text: "On WhatsApp: what you offer, who it's for and what customers should do after reading the page." },
    { k: "Step 2", title: "Get a written proposal", text: "We confirm availability, price, timing and what’s included in writing. Requesting a quote does not reserve the offer." },
    { k: "Step 3", title: "Your page goes live", text: "You receive the first version within 2 business days of payment confirmation and receipt of all materials. You can request one round of changes. We only publish with your approval." },
  ],
};

export const LANDING_RECEIPT = {
  pt: {
    bonus: { label: "Primeira mensalidade", amount: "R$ 97", free: "GRÁTIS" },
    title: "Oficinas e marcenarias do DF", place: "5 primeiros contratos", total: "R$ 297", split: "Na contratação. Manutenção grátis por 30 dias a partir da publicação. R$ 97 por mês a partir do 31º dia. Fora da promoção, R$ 394 na contratação e depois R$ 97 por mês.",
    note: "O prazo começa após a confirmação do pagamento e o recebimento de todo o material. Só publicamos com a sua aprovação.", cta: "Quero minha landing page",
    rows: [["Página", "1, até 5 seções"], ["Oferta e textos", "sob medida"], ["SEO e GEO", "incluso"], ["Celular e WhatsApp", "incluso"], ["Ajustes", "1 rodada"], ["Primeira versão", "até 2 dias úteis"], ["Mensalidade", "hospedagem, SSL, backup, 1 atualização"], ["Domínio .com.br", "1º ano incluso"], ["Cancelamento", "30 dias de aviso, sem multa"]],
  },
  en: {
    bonus: { label: "First month", amount: "R$ 97", free: "FREE" },
    title: "Auto repair and woodworking shops in the Federal District", place: "First 5 contracts", total: "R$ 297", split: "At signing. Get 30 days of free maintenance from launch, then pay R$ 97 per month starting on day 31. Regular price is R$ 394 at signing, then R$ 97 per month.",
    note: "The timeline starts once payment is confirmed and we have all your materials. We only publish with your approval.", cta: "I want my landing page",
    rows: [["Page", "1, up to 5 sections"], ["Offer and copy", "tailored"], ["SEO and GEO", "included"], ["Mobile + WhatsApp", "included"], ["Revisions", "1 round"], ["First version", "within 2 business days"], ["Monthly fee", "hosting, SSL, backups, 1 update"], [".com.br domain", "1st year included"], ["Cancellation", "30 days' notice, no fee"]],
  },
};
