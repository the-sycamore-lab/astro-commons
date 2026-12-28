import { getCompanyFacts } from "./company-facts";
import { esGroupText } from "./es-group";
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
        industries: "Industrias",
        products: "Productos",
        locations: "Ubicaciones",
        distributors: "Distribuidores",
        downloads: "Descargas",
        quality: "Calidad",
        customers: "Clientes",
        works: "Casos prácticos",
        blog: "Notas",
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
    findDistributor: "Encontrar un distribuidor",
    contactSales: "Contactar a ventas",
    callPhone: "Llamar al {phone}",
    switchToDark: "Cambiar al modo oscuro",
    switchToLight: "Cambiar al modo claro",
    photoPlaceholder: "Foto:",
    stars: "{score} de 5 estrellas",
    hero: {
      title:
        "Fabricado en plantas propias y enviado a las industrias que construyen.",
      intro: city
        ? `${name} opera desde ${city} y fabrica cada pieza en plantas propias. Encuentra lo que suministramos a tu industria y habla con la oficina de ventas de tu región.`
        : `${name} fabrica cada pieza en plantas propias. Encuentra lo que suministramos a tu industria y habla con la oficina de ventas de tu región.`,
      industries: "Industrias que atendemos",
      browse: "Ver productos",
      markets: "Mercados que atendemos",
    },
    products: {
      title: "Líneas de producto",
      intro:
        "Todas las líneas que fabricamos, con sus números de parte, especificaciones y hojas de datos.",
      seeAll: "Todos los productos",
      count: "{count} productos",
      countOne: "1 producto",
      schedule: {
        category: "Línea de producto",
        summary: "Resumen",
        count: "Productos",
        partNumbers: "Números de parte",
      },
      featured: {
        title: "Los más especificados",
        intro:
          "Las piezas que más piden nuestros clientes, en todas las líneas.",
      },
      detail: {
        sku: "N.º de parte",
        highlights: "Características",
        specs: "Especificaciones",
        minimumOrder: "Pedido mínimo",
        leadTime: "Plazo de entrega",
        downloads: "Hojas de datos y descargas",
        related: "Productos relacionados",
        industries: "Se usa en",
        enquire: "Solicitar cotización de este producto",
        showImage: "Ver la foto {number}",
      },
    },
    customers: {
      title: "Entre nuestros clientes",
      intro: "",
      seeAll: "Todos los clientes",
      otherGroup: "Y también",
    },
    works: {
      title: "Casos prácticos",
      intro:
        "Dónde trabajaron nuestras piezas: lo que necesitaba la obra, lo que suministramos y cómo ha respondido con el tiempo.",
      seeAll: "Todos los casos prácticos",
      readStory: "Leer el caso práctico",
      productTitle: "Dónde trabaja este producto",
      play: "Reproducir video",
    },
    blog: {
      title: "Notas desde las plantas",
      intro:
        "Lo que nuestros ingenieros y oficinas de ventas han aprendido en la línea y en el banco de pruebas, por escrito para quienes especifican y compran nuestras piezas.",
      seeAll: "Todas las notas",
      readMore: "Leer la nota",
      by: "Por {author}",
      more: "Más notas",
    },
    stats: {
      title: "En cifras",
    },
    strengths: {
      title: "Por qué nos eligen los compradores",
      intro: "",
    },
    testimonials: {
      title: "Lo que dicen nuestros clientes",
    },
    credentials: {
      title: "Aprobaciones y membresías",
      reviewCount: "{count} reseñas",
      platformLink: "Reseñas en {platform}",
      experience: "Experiencia",
      years: "{years} años de trayectoria",
      certifications: "Certificaciones",
      affiliations: "Miembro de",
      insurance: "Seguro",
      bonded: "Con fianza",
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
      whatsappMessage: `Hola ${name}, quisiera hablar con ventas sobre un producto.`,
    },
    ...esGroupText(),
    distributors: {
      title: "Encontrar un distribuidor",
      intro:
        "Nuestras piezas también están en inventario de distribuidores. Compra al que cubre tu zona o pídenos una cotización.",
      seeAll: "Todos los distribuidores",
      area: "Cubre",
      phone: "Teléfono",
      email: "Correo",
      website: "Sitio web",
    },
    downloads: {
      title: "Descargas",
      intro:
        "Hojas de datos de cada producto que tiene una, y nuestros catálogos e informes, en PDF.",
      general: "Catálogos e informes",
      products: "Hojas de datos por producto",
      seeAll: "Todas las descargas",
    },
    quality: {
      title: "Calidad",
      intro:
        "Los certificados que tenemos, con sus números para que los verifiques, y cómo se prueba cada lote antes de enviarse.",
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
        "Basta con el número de parte, el volumen anual y el país de entrega para empezar. La oficina de ventas de ese país responde en dos días hábiles.",
    },
    contact: {
      addressTitle: "Oficina central",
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
      product: "Producto o número de parte",
      quantity: "Volumen anual",
      country: "País de entrega",
      message: "Cuéntanos sobre el programa",
      submit: "Enviar solicitud",
      reply:
        "Respondemos en dos días hábiles. Tus datos solo se usan para responderte.",
      notification: {
        subject: `Nueva solicitud de cotización desde el sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}
