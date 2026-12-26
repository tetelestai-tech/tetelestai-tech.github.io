import { AUDIENCE_PAGES } from "./audience-content.mjs";

// Portuguese service pages (redesign 2026-10). `label` and `intro` also feed the
// Service structured data; `intro` must stay identical to the visible hero lead.
export const SERVICE_PAGES = {
  // Pages per audience (20/11): law firms and notary offices of the Federal District.
  ...AUDIENCE_PAGES.pt,
  sites: {
    path: "/criacao-de-sites/",
    label: "Criação de sites",
    metaTitle: "Criação de sites para empresas | Tetelestai",
    metaDescription: "Site profissional para empresas: várias páginas, versão para celular, SEO e GEO e contato direto. Proposta por escrito, atendimento online em todo o Brasil.",
    eyebrow: "Criação de sites · todo o Brasil",
    heading: "Criação de sites para empresas de todo o Brasil",
    intro: "Um site com várias páginas para apresentar a empresa, explicar cada serviço e transformar visitas em contatos, pedidos e vendas. Preço e prazo vêm por escrito, depois de uma conversa.",
    ctaLabel: "Pedir orçamento do site",
    secondaryLabel: "Ver um site que fizemos",
    waMessage: "Olá! Quero um orçamento de site para o meu negócio.",
    facts: [["O que é", "Site institucional com várias páginas"], ["Para quem", "Empresas de qualquer porte e profissionais"], ["Inclui", "Celular, SEO, GEO e WhatsApp"], ["Preço", "Sob orçamento, por escrito"], ["Prazo", "Combinado na proposta"], ["Onde", "Online, no Brasil e no exterior"]],
    compare: {
      eyebrow: "Site ou landing page?", title: "Escolha pelo que o seu cliente precisa ver",
      options: [
        { badge: "Várias páginas", title: "Site completo", items: ["Uma página para cada serviço", "Galeria, sobre, perguntas e contato", "Mais chances de aparecer no Google para cada serviço", "Pode crescer com blog ou versão em inglês"], price: "Sob orçamento", cta: "Pedir orçamento do site" },
        { badge: "Uma página", title: "Landing page", items: ["Uma oferta e uma ação", "Primeira versão em até 2 dias úteis após pagamento e material completo", "Ideal para mandar no WhatsApp e na bio", "Pode virar um site completo depois"], price: "R$ 297 na contratação", priceNote: "5 primeiros contratos de oficinas e marcenarias do DF. Manutenção grátis por 30 dias a partir da publicação. R$ 97 por mês a partir do 31º dia. Preço regular de R$ 394 na contratação e depois R$ 97 por mês.", cta: "Ver a landing page" },
      ],
    },
    features: {
      eyebrow: "O que entra no site", title: "Feito para vender, não só para existir",
      items: [
        { k: "Páginas", title: "Uma página para cada serviço", text: "Texto claro sobre o que você faz, para quem e quanto custa, com chamada para o WhatsApp em cada página." },
        { k: "Google e IA", title: "SEO e GEO desde o início", text: "Títulos, descrições, dados estruturados e mapa do site para o Google e os assistentes de IA entenderem o que você faz e onde atende." },
        { k: "Celular", title: "Pensado para a tela pequena", text: "Rápido para abrir, fácil de ler e com botões grandes. É no celular que o seu cliente vai ver." },
        { k: "Fotos", title: "Seus trabalhos em destaque", text: "Galeria com fotos e vídeos reais, que mostram o resultado melhor do que qualquer texto." },
        { k: "Contato", title: "WhatsApp com mensagem pronta", text: "O cliente toca no botão e a conversa já começa dizendo de onde ele veio." },
        { k: "Sob medida", title: "Recursos combinados na proposta", text: "Formulários, integrações e outros recursos dependem de análise técnica e orçamento à parte." },
      ],
    },
    caseStudy: {
      key: "infinityProject", eyebrow: "Projeto em destaque", title: "Infinity Car Studio: estética automotiva no Guará II",
      items: ["Serviços de lavagem, higienização, polimento, vitrificação e PPF organizados logo no topo.", "Galeria com fotos e vídeos dos carros atendidos.", "Botões de WhatsApp, endereço e respostas para as dúvidas sobre agendamento."],
    },
    how: { eyebrow: "Como funciona", title: "Do primeiro contato ao site no ar" },
    faqTitle: { eyebrow: "Dúvidas", title: "Perguntas sobre criação de sites" },
    faqs: [
      { q: "Quanto custa um site completo?", a: "Depende do número de páginas e dos recursos. O preço sai por escrito depois de uma conversa pelo WhatsApp, junto com o prazo e o que está incluso. A promoção para oficinas e marcenarias do DF vale só para a landing page. Na landing page sem promoção, R$ 297 (site) + R$ 97 (primeira mensalidade) = R$ 394 na assinatura. Depois, R$ 97 por mês." },
      { q: "Quanto tempo leva para o site ficar pronto?", a: "O prazo do site institucional vem na proposta. Para a landing page, você recebe a primeira versão em até 2 dias úteis após a confirmação do pagamento e o recebimento de todo o material. Só publicamos com a sua aprovação." },
      { q: "O site aparece no Google e nos assistentes de IA?", a: "O site sai otimizado para SEO e GEO: títulos, descrições, dados estruturados, mapa do site e textos claros, que o Google e assistentes como ChatGPT, Gemini e Perplexity conseguem entender e citar. A posição nos resultados depende também da concorrência e do conteúdo ao longo do tempo." },
      { q: "Preciso ter textos e fotos prontos?", a: "Ajuda juntar o que você já tem. A proposta deixa combinado o que será usado, o que falta preparar e quem cuida de cada parte." },
      { q: "Domínio, hospedagem e manutenção estão inclusos?", a: "No site completo, domínio e hospedagem são pagos à parte. Na landing page, a mensalidade de R$ 97 inclui hospedagem, SSL, backup, uma atualização por mês, relatório mensal e SEO local básico, e o domínio .com.br fica incluso nos primeiros 12 meses, registrado no nome da empresa. Outras mudanças depois da entrega são combinadas conforme a necessidade." },
      { q: "Vocês atendem em todo o Brasil?", a: "Sim. O atendimento é online, para negócios de todo o Brasil e de outros países. A Tetelestai fica em Brasília." },
    ],
    final: { title: "Vamos conversar sobre o seu site?", text: "Conte quais serviços você oferece e para quem. A proposta vem com preço e prazo." },
  },
  landingPages: {
    path: "/criacao-de-landing-pages/",
    label: "Criação de landing pages",
    metaTitle: "Criação de landing page | Oferta para oficinas e marcenarias do DF",
    metaDescription: "5 primeiros contratos de oficinas e marcenarias do DF. Site por R$ 297 na contratação, 30 dias grátis a partir da publicação e R$ 97 por mês a partir do 31º dia.",
    eyebrow: "Oficinas e marcenarias do DF · 5 primeiros contratos",
    heading: "Landing page por R$ 297 na contratação",
    intro: "Você tem 30 dias de manutenção grátis a partir da publicação do site. A primeira mensalidade de R$ 97 vence no 31º dia. Depois, R$ 97 por mês. Fora da promoção, são R$ 394 na contratação e depois R$ 97 por mês.",
    ctaLabel: "Quero minha landing page",
    secondaryLabel: "Ver um exemplo no ar",
    waMessage: "Olá! Quero uma proposta de landing page. A promoção para oficinas e marcenarias do DF ainda está disponível?",
    price: "297.00",
    facts: [["Promoção no DF", "5 contratos no total entre oficinas e marcenarias"], ["Inclui", "1 página com até 5 seções"], ["Oferta e textos", "Sob medida para o seu negócio"], ["SEO e GEO", "Incluso"], ["Celular e WhatsApp", "Incluso"], ["Prazo", "Primeira versão em até 2 dias úteis após pagamento e material completo"], ["Mensalidade", "Hospedagem, SSL, backup e 1 atualização/mês"], ["Domínio .com.br", "12 meses inclusos, no seu nome"]],
    audience: {
      eyebrow: "Para quem é", title: "Para negócios que vendem pela conversa",
      items: [
        { k: "01", title: "Você vende pelo WhatsApp", text: "E precisa de um link para mandar quando o cliente pergunta “como funciona?” ou “quanto custa?”." },
        { k: "02", title: "Você tem uma oferta específica", text: "Um serviço, um produto ou uma campanha que merece uma página só dela." },
        { k: "03", title: "Você ainda não tem site", text: "Comece com uma página bem feita e transforme em site completo quando fizer sentido." },
      ],
    },
    anatomy: {
      eyebrow: "Exemplo de estrutura", title: "As 5 seções que mais ajudam a vender",
      aside: "A estrutura muda conforme o negócio e fica definida na proposta.",
      items: [
        { title: "Abertura", text: "O que você faz, para quem e o botão do WhatsApp." },
        { title: "Serviços ou produto", text: "O que o cliente pode contratar, com preço quando fizer sentido." },
        { title: "Como funciona", text: "Os passos, do primeiro contato à entrega." },
        { title: "Provas", text: "Fotos de trabalhos reais e avaliações de clientes." },
        { title: "Dúvidas e contato", text: "As perguntas que você mais responde no WhatsApp." },
      ],
    },
    caseStudy: {
      // Since 28/10 the live example is Respeitável Feijuca (Carlos); Juju stays in the portfolio.
      key: "feijucaProject", eyebrow: "Exemplo no ar", title: "Respeitável Feijuca",
      text: "A feijoada em vídeo na abertura, um vídeo curto em cada item do combo e a encomenda pelo WhatsApp com a mensagem pronta.",
    },
    how: { eyebrow: "Como funciona", title: "Três passos até a página no ar" },
    faqTitle: { eyebrow: "Dúvidas", title: "Perguntas sobre landing pages" },
    faqs: [
      { q: "A landing page substitui o site da empresa?", a: "Não necessariamente. Ela apresenta uma oferta específica, enquanto o site apresenta o negócio inteiro. As duas podem funcionar juntas, e a landing page pode virar um site depois." },
      { q: "Preciso fazer anúncio?", a: "Não. Você pode mandar o link no WhatsApp, colocar na bio do Instagram e divulgar onde quiser. Se fizer anúncio, a página recebe esse visitante." },
      { q: "O que está incluso na entrada e na mensalidade?", a: "Uma página com até 5 seções, com oferta e textos pensados para o seu negócio, otimizada para SEO e GEO, com versão para celular, botão de WhatsApp e uma rodada de ajustes. A manutenção, inclusive nos 30 dias grátis da promoção, inclui hospedagem, SSL, backup, uma atualização por mês, relatório mensal e SEO local básico, e o domínio .com.br fica incluso nos primeiros 12 meses, registrado no nome da empresa." },
      { q: "O que é GEO?", a: "É preparar a página para ser entendida e citada por assistentes de IA, como ChatGPT, Gemini e Perplexity: informações objetivas, perguntas respondidas na própria página e dados estruturados. Funciona junto com o SEO do Google." },
      { q: "Formulários e integrações estão inclusos?", a: "O botão abre a conversa no WhatsApp. Automação das respostas, formulários e integrações dependem de análise técnica e orçamento à parte." },
      { q: "O que eu mando para pedir a proposta?", a: "O que você vende, para quem, de onde vêm os visitantes, o que eles devem fazer na página e se você já tem domínio ou hospedagem." },
      { q: "Como funciona o pagamento?", a: "Você paga R$ 297 na contratação se o seu contrato estiver entre os 5 primeiros contratos da campanha, somando oficinas e marcenarias do DF. A manutenção é grátis por 30 dias corridos a partir da publicação do site aprovado. A publicação conta como dia 1. Os primeiros R$ 97 vencem no 31º dia. Depois, R$ 97 por mês. O pedido de cotação não reserva a promoção. No plano regular, R$ 297 (site) + R$ 97 (primeira mensalidade) = R$ 394 na assinatura. Depois, R$ 97 por mês." },
      { q: "Posso cancelar a mensalidade quando quiser?", a: "Sim. Sem prazo mínimo ou multa, com aviso de 30 dias. Se uma mensalidade vencer durante o aviso, ela será cobrada por inteiro, mesmo que o pedido tenha sido feito nos dias grátis. Valem as exceções do contrato. A página fica no ar até o fim do último mês pago. O domínio continua seu. Os arquivos do site são da Tetelestai desde o início. Você pode comprá-los em até 60 dias após o encerramento por seis mensalidades vigentes, hoje R$ 582." },
    ],
    final: { title: "Quer a sua landing page?", text: "Mande uma mensagem contando o que você vende. A proposta vem com preço e prazo." },
  },
};
