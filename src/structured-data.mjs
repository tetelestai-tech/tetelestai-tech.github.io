import { servicesFor, portfolioFor } from './localized-content.mjs';
import { HOME, UI } from './home-content.mjs';
import { APPS, CLIENT_PROJECTS } from './portfolio-content.mjs';
import { APP_STORE_LINKS, DE_ROLE_APP_STORE } from './app-store-links.mjs';
import { INSTAGRAM_URL, ORIGIN, WHATSAPP_LINK } from './contact.mjs';

const ORGANIZATION_ID = `${ORIGIN}/#organization`;
const WEBSITE_ID = `${ORIGIN}/#website`;
const AREA_SERVED = [{ "@type": "Country", name: "Brasil" }];

// Only facts that are visible on the site: no people, ratings, opening hours, street address or results.
function organizationNode(locale) {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Tetelestai",
    alternateName: "Tetelestai Tech",
    legalName: "Tetelestai Soluções em Tecnologia Ltda.",
    taxID: "58.138.258/0001-39",
    url: `${ORIGIN}/`,
    logo: { "@type": "ImageObject", url: `${ORIGIN}/assets/tetelestai-symbol.png` },
    image: `${ORIGIN}/assets/tetelestai-share.png`,
    slogan: UI[locale].footer.tagline,
    description: HOME[locale].metaDescription,
    address: { "@type": "PostalAddress", addressLocality: "Brasília", addressRegion: "DF", addressCountry: "BR" },
    areaServed: AREA_SERVED,
    contactPoint: { "@type": "ContactPoint", contactType: "sales", url: WHATSAPP_LINK, availableLanguage: ["pt-BR", "en"] },
    sameAs: [INSTAGRAM_URL],
  };
}

const faqNode = (url, faqs) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: faqs.map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
});

function breadcrumbNode(url, locale, trail) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: trail.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: `${ORIGIN}${path}` })),
  };
}

export function pageStructuredData({ page, locale, title, description }) {
  const service = servicesFor(locale)[page];
  const portfolio = portfolioFor(locale);
  const portfolioDoc = portfolio[page];
  if (page !== "home" && !service && !portfolioDoc) return null;

  const homePath = HOME[locale].path;
  const path = service?.path ?? portfolioDoc?.path ?? homePath;
  const url = `${ORIGIN}${path}`;
  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Tetelestai",
    url: `${ORIGIN}/`,
    inLanguage: ["pt-BR", "en"],
    publisher: { "@id": ORGANIZATION_ID },
  };
  const webpage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale === "en" ? "en" : "pt-BR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
  const graph = [organizationNode(locale), website, webpage];

  if (page !== "home") {
    const home = UI[locale].homeLabel;
    const trail = [[home, homePath]];
    if (portfolioDoc && page !== "portfolio") trail.push([portfolio.portfolio.label, portfolio.portfolio.path]);
    trail.push([service?.label ?? portfolioDoc.label, path]);
    const crumbs = breadcrumbNode(url, locale, trail);
    webpage.breadcrumb = { "@id": crumbs["@id"] };
    graph.push(crumbs);
  }

  if (page === "home") {
    // The homepage offer (AI and automation for law firms and notary offices) from its visible opening text; no price node.
    const home = HOME[locale];
    const serviceId = `${url}#service`;
    graph.push({
      "@type": "Service",
      "@id": serviceId,
      url,
      name: home.serviceName,
      serviceType: home.serviceName,
      description: home.hero.lede,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: { "@type": "AdministrativeArea", name: home.serviceArea },
    });
    webpage.mainEntity = { "@id": serviceId };
  }

  if (service) {
    const serviceId = `${url}#service`;
    const node = {
      "@type": "Service",
      "@id": serviceId,
      url,
      name: service.label,
      serviceType: service.label,
      description: service.intro,
      provider: { "@id": ORGANIZATION_ID },
      // Audience pages (20/11) serve the Federal District, like the homepage; the other services, Brazil.
      areaServed: service.serviceArea ? { "@type": "AdministrativeArea", name: service.serviceArea } : AREA_SERVED,
    };
    if (page === "landingPages") {
      const en = locale === "en";
      const offer = (name, total, firstMonth, description) => ({
        "@type": "Offer", name, url, description, price: total, priceCurrency: "BRL",
        priceSpecification: {
          "@type": "CompoundPriceSpecification", priceCurrency: "BRL", price: total,
          priceComponent: [
            { "@type": "UnitPriceSpecification", name: service.label, price: service.price, priceCurrency: "BRL" },
            { "@type": "UnitPriceSpecification", name: en ? "First month" : "Primeira mensalidade", price: firstMonth, priceCurrency: "BRL" },
          ],
        },
      });
      node.offers = [
        { ...offer(service.eyebrow, service.price, "0.00", service.intro),
          eligibleRegion: { "@type": "AdministrativeArea", name: "Distrito Federal, Brasil" } },
        offer(en ? "Regular price" : "Preço regular", "394.00", "97.00",
          en ? "R$ 394 at signing, then R$ 97 per month." : "R$ 394 na contratação e depois R$ 97 por mês."),
      ];
    }
    graph.push(node);
    webpage.mainEntity = { "@id": serviceId };
  }

  const faqs = service?.faqs ?? (page === "home" ? HOME[locale].faqs : null);
  if (faqs) graph.push(faqNode(url, faqs));

  if (page === "portfolio") {
    const cases = CLIENT_PROJECTS.map(item => portfolio[item.key]);
    const apps = [[APPS.recarga, APP_STORE_LINKS.button, "UtilitiesApplication"], [APPS.deRole, DE_ROLE_APP_STORE.url, "GameApplication"]];
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#projects`,
      itemListElement: [
        ...cases.map((item, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "CreativeWork", name: item.name, url: `${ORIGIN}${item.path}`, creator: { "@id": ORGANIZATION_ID } } })),
        ...apps.map(([app, store, category], index) => ({ "@type": "ListItem", position: cases.length + index + 1, item: { "@type": "SoftwareApplication", name: app.name, operatingSystem: "iOS", applicationCategory: category, url: store, author: { "@id": ORGANIZATION_ID }, offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" } } })),
      ],
    });
  } else if (portfolioDoc) {
    graph.push({
      "@type": "CreativeWork",
      "@id": `${url}#case`,
      name: portfolioDoc.name,
      description,
      url,
      image: `${ORIGIN}${portfolioDoc.desktop}`,
      creator: { "@id": ORGANIZATION_ID },
      inLanguage: webpage.inLanguage,
      about: { "@type": "Organization", name: portfolioDoc.name, url: portfolioDoc.url },
    });
    webpage.mainEntity = { "@id": `${url}#case` };
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function serializeStructuredData(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}
