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
        capabilities: "Capacidades",
        products: "Piezas",
        quality: "Calidad",
        customers: "Clientes",
        works: "Proyectos",
        blog: "Notas del taller",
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
    callPhone: "Llamar al {phone}",
    drawingNumber: "Plano {number}",
    switchToDark: "Cambiar al modo oscuro",
    switchToLight: "Cambiar al modo claro",
    photoPlaceholder: "Foto:",
    stars: "{score} de 5 estrellas",
    hero: {
      title: "Piezas fabricadas según tu plano.",
      intro: city
        ? `${name} maquina y fabrica piezas según plano en ${city}, desde el primer artículo hasta la serie de producción. Envíanos el plano y la cantidad, y te cotizamos.`
        : `${name} maquina y fabrica piezas según plano, desde el primer artículo hasta la serie de producción. Envíanos el plano y la cantidad, y te cotizamos.`,
      spec: {
        founded: "Fundada en",
        location: "Planta",
        certified: "Certificada",
        hours: "Horario",
      },
    },
    products: {
      title: "Piezas que fabricamos",
      intro:
        "Ejemplos de cada familia de piezas. La tuya se fabricará según tu propio plano.",
      seeAll: "Todas las piezas",
      count: "{count} piezas de ejemplo",
      countOne: "1 pieza de ejemplo",
      featured: {
        title: "Piezas recientes",
        intro: "Algunas de las piezas que pasan por nuestra planta cada mes.",
      },
      detail: {
        sku: "Número de pieza",
        highlights: "Lo que se necesita",
        specs: "Especificaciones",
        minimumOrder: "Pedido mínimo",
        leadTime: "Plazo de entrega",
        downloads: "Descargas",
        related: "Piezas relacionadas",
        enquire: "Solicitar cotización de esta pieza",
        showImage: "Ver la foto {number}",
      },
    },
    capabilities: {
      title: "Lo que podemos fabricar",
      intro:
        "Los procesos, materiales y tolerancias con los que trabajamos, bajo un mismo techo.",
      seeAll: "Todas las capacidades",
      processes: "Procesos",
      materials: "Materiales",
      tolerance: "Tolerancia",
      capacity: "Capacidad",
    },
    quality: {
      title: "Calidad",
      intro:
        "Los certificados que tenemos y cómo se revisa cada pieza antes de enviarse.",
      certificates: "Certificados",
      number: "N.º de certificado",
      issuer: "Emitido por",
      validUntil: "Válido hasta",
      document: "Certificado {name} (PDF)",
      inspection: "Cómo inspeccionamos",
      seeAll: "Nuestro sistema de calidad",
    },
    customers: {
      title: "Para quién fabricamos piezas",
      intro: "",
      seeAll: "Todos los clientes",
      otherGroup: "Y también",
    },
    works: {
      title: "Proyectos",
      intro:
        "Algunos trabajos recientes: lo que necesitaba el cliente, lo que hicimos y cómo resultó.",
      seeAll: "Todos los proyectos",
      readStory: "Leer el proyecto",
      productTitle: "Proyectos con esta pieza",
      play: "Reproducir video",
    },
    blog: {
      title: "Notas desde el taller",
      intro:
        "Lo que vamos aprendiendo en las máquinas, contado por quienes las operan.",
      seeAll: "Todas las notas",
      readMore: "Leer la nota",
      by: "Por {author}",
      more: "Más notas del taller",
    },
    stats: {
      title: "En cifras",
    },
    strengths: {
      title: "Por qué nos eligen los compradores",
      intro: "",
    },
    equipment: {
      title: "Máquinas en planta",
      intro: "",
    },
    process: {
      title: "Del plano a la entrega",
      intro: "",
    },
    testimonials: {
      title: "Lo que dicen nuestros clientes",
    },
    credentials: {
      title: "Por qué confían en nosotros los compradores",
      reviewCount: "{count} reseñas",
      platformLink: "Reseñas en {platform}",
      experience: "Experiencia",
      years: "{years} años en el negocio",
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
      whatsappMessage: `Hola ${name}, quisiera una cotización de una pieza.`,
    },
    cta: {
      rfq: {
        title: "Envíanos el plano.",
        intro:
          "Basta con un plano o un modelo, el material y la cantidad. Un ingeniero lee cada solicitud y cotiza en un plazo de dos días hábiles.",
      },
      twoView: {
        title: "Inicia un proyecto",
        quoteTitle: "Solicitar cotización",
        quoteBody:
          "Envíanos un enlace a tus planos, el material y la cantidad. Cotizamos en un plazo de dos días hábiles.",
        callTitle: "Habla con un ingeniero",
        callBody:
          "Si tienes una duda sobre un diseño, una tolerancia o un pedido urgente, llámanos.",
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      all: "Todas las preguntas",
    },
    enquiry: {
      title: "Solicitar cotización",
      intro:
        "Basta con el plano, el material y la cantidad para empezar. Un ingeniero lee cada solicitud y responde en un plazo de dos días hábiles.",
    },
    contact: {
      addressTitle: "Planta",
      phoneTitle: "Teléfono",
      faxTitle: "Fax",
      emailTitle: "Correo",
      hoursTitle: "Horario",
      mapTitle: `Mapa para llegar a ${name}`,
    },
    footer: {
      drawnBy: "Dibujado por",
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
      product: "Pieza",
      quantity: "Cantidad",
      material: "Material",
      drawingsUrl: "Enlace a tus planos",
      drawingsHint:
        "Una carpeta compartida o un enlace de transferencia de archivos con tus planos o modelos (PDF, STEP, DXF).",
      message: "Cuéntanos sobre la pieza",
      submit: "Enviar solicitud",
      reply:
        "Respondemos en un plazo de dos días hábiles. Tus datos y planos solo se usan para cotizar.",
      notification: {
        subject: `Nueva solicitud de cotización desde el sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}
