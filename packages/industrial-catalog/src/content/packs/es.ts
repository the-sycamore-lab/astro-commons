import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Spanish wording (neutral Latin American), for the company in the given
 * locale, addressing the visitor as tú. Written in the manufacturer's voice
 * ("nosotros").
 */
export async function es(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        products: "Productos",
        distributors: "Distribuidores",
        downloads: "Descargas",
        quality: "Calidad",
        customers: "Clientes",
        works: "Casos de estudio",
        blog: "Noticias",
        about: "Nosotros",
        faq: "Preguntas",
        contact: "Contacto",
        enquiry: "Solicitar cotización",
        home: "Inicio",
      },
      main: "Principal",
      footer: "Pie de página",
      breadcrumb: "Ruta de navegación",
      language: "Idioma",
    },
    skipToContent: "Saltar al contenido",
    menu: "Menú",
    logoHome: `Inicio de ${name}`,
    enquire: "Solicitar cotización",
    findDistributor: "Encuentra un distribuidor",
    callPhone: "Llamar al {phone}",
    folio: "pág. {number}",
    switchToDark: "Cambiar al modo oscuro",
    switchToLight: "Cambiar al modo claro",
    photoPlaceholder: "Foto:",
    stars: "{score} de 5 estrellas",
    hero: {
      title: "Toda la gama, por número de parte.",
      intro: city
        ? `${name} diseña y fabrica sus propias líneas de productos en ${city}. Busca la pieza, descarga su ficha técnica y cómprala con un distribuidor cercano o directamente en la fábrica.`
        : `${name} diseña y fabrica sus propias líneas de productos. Busca la pieza, descarga su ficha técnica y cómprala con un distribuidor cercano o directamente en la fábrica.`,
      browse: "Ver la gama",
      contents: "En este catálogo",
      edition: "Catálogo {year}",
    },
    products: {
      title: "La gama",
      intro:
        "Todas las líneas de productos que fabricamos, por sección. Cada pieza tiene su número, sus especificaciones y su ficha técnica.",
      seeAll: "Toda la gama",
      count: "{count} piezas",
      countOne: "1 pieza",
      index: "Secciones del catálogo",
      section: "Sección",
      featured: {
        title: "Las más especificadas",
        intro:
          "Las piezas que los distribuidores tienen en existencia y que los ingenieros piden por número.",
      },
      detail: {
        sku: "N.º de parte",
        highlights: "Características",
        specs: "Especificaciones",
        minimumOrder: "Pedido mínimo",
        leadTime: "Plazo de entrega",
        downloads: "Fichas técnicas y descargas",
        related: "Piezas relacionadas",
        enquire: "Solicitar cotización de esta pieza",
        showImage: "Ver la foto {number}",
      },
    },
    customers: {
      title: "Especificado por",
      intro: "",
      seeAll: "Todos los clientes",
      otherGroup: "Y también",
    },
    works: {
      title: "Casos de estudio",
      intro:
        "Dónde han trabajado nuestras piezas: qué necesitaba la instalación, qué suministramos y cómo ha resistido el uso.",
      seeAll: "Todos los casos de estudio",
      readStory: "Leer el caso de estudio",
      productTitle: "Dónde está instalada esta pieza",
      play: "Reproducir video",
    },
    blog: {
      title: "Notas desde la planta",
      intro: "Noticias y notas técnicas de quienes fabrican las piezas.",
      seeAll: "Todas las notas",
      readMore: "Leer la nota",
      by: "Por {author}",
      more: "Más notas desde la planta",
    },
    stats: {
      title: "En cifras",
    },
    strengths: {
      title: "Por qué comprar al fabricante",
      intro: "",
    },
    testimonials: {
      title: "Lo que dicen nuestros clientes",
    },
    credentials: {
      title: "Aprobaciones y acreditaciones",
      reviewCount: "{count} reseñas",
      platformLink: "Reseñas en {platform}",
      experience: "Experiencia",
      years: "{years} años en el oficio",
      certifications: "Certificaciones",
      affiliations: "Miembro de",
      insurance: "Seguro",
      bonded: "Afianzada",
      license: "Licencia",
      exportMarkets: "Enviamos a",
      guarantees: "Nuestras promesas",
    },
    contactLinks: {
      title: "O contáctanos directamente",
      call: "Llamar",
      text: "Mensaje de texto",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Correo",
      whatsappMessage: `Hola ${name}, quisiera hacer una consulta sobre una pieza.`,
    },
    cta: {
      distributor: {
        title: "Cómpralo cerca de ti.",
        intro:
          "Nuestros distribuidores tienen la gama en existencia. Encuentra el que atiende tu zona o pide una cotización a la fábrica.",
        titleWithoutDistributors: "Pregunta a la fábrica.",
        introWithoutDistributors:
          "Envíanos el número de parte y la cantidad, y cotizamos en un plazo de un día hábil.",
      },
      twoWays: {
        title: "Dos formas de comprar",
        distributorTitle: "Con un distribuidor",
        distributorBody:
          "Piezas en existencia, entrega local y las condiciones de cuenta que ya tienes.",
        factoryTitle: "Directo de fábrica",
        factoryBody:
          "Cantidades para proyectos, fabricaciones especiales y todo lo que no está en existencia, cotizado por nosotros.",
      },
    },
    distributors: {
      title: "Encuentra un distribuidor",
      intro:
        "Nuestras piezas están en existencia con distribuidores de toda la región. Compra con el que atiende tu zona o pídenos una cotización.",
      seeAll: "Todos los distribuidores",
      area: "Cobertura",
      phone: "Teléfono",
      email: "Correo",
      website: "Sitio web",
    },
    downloads: {
      title: "Descargas",
      intro:
        "Las fichas técnicas de cada pieza que tiene una, y nuestros catálogos y guías, en PDF.",
      general: "Catálogos y guías",
      products: "Fichas técnicas por pieza",
      seeAll: "Todas las descargas",
    },
    quality: {
      title: "Calidad",
      intro:
        "Los certificados que tenemos, con sus números para que puedas verificarlos, y cómo se prueba cada pieza antes de enviarla.",
      certificates: "Certificados",
      number: "N.º",
      issuer: "Emitido por",
      validUntil: "Válido hasta",
      document: "{name} (PDF)",
      inspection: "Cómo probamos",
      seeAll: "Nuestro sistema de calidad",
    },
    faq: {
      title: "Preguntas frecuentes",
      all: "Todas las preguntas",
    },
    enquiry: {
      title: "Solicitar cotización",
      intro:
        "Basta con el número de parte y la cantidad para empezar. Un ingeniero lee cada solicitud y responde en un plazo de un día hábil.",
    },
    contact: {
      addressTitle: "Fábrica",
      phoneTitle: "Teléfono",
      faxTitle: "Fax",
      emailTitle: "Correo",
      hoursTitle: "Horario",
      mapTitle: `Mapa para llegar a ${name}`,
    },
    footer: {
      company: "Empresa",
      pages: "Páginas",
      social: "En otros sitios",
      privacy: "Privacidad",
    },
    form: {
      name: "Tu nombre",
      company: "Empresa",
      email: "Correo",
      phone: "Teléfono",
      product: "Número de parte o producto",
      quantity: "Cantidad",
      message: "Cuéntanos sobre la aplicación",
      submit: "Enviar solicitud",
      reply:
        "Respondemos en un día hábil. Tus datos solo se usan para responderte.",
      notification: {
        subject: `Nueva solicitud de cotización desde el sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}
