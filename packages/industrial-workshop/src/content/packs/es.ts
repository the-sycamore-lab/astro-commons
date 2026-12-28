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
        customers: "Clientes",
        works: "Nuestro trabajo",
        blog: "Notas de la planta",
        about: "Nosotros",
        faq: "Preguntas",
        contact: "Contacto",
        enquiry: "Pedir cotización",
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
    enquire: "Pedir cotización",
    hotline: "Línea directa",
    callPhone: "Llamar al {phone}",
    ticketNumber: "N.º {number}",
    sectionNumber: "Hoja {number}",
    switchToDark: "Cambiar al modo oscuro",
    switchToLight: "Cambiar al modo claro",
    photoPlaceholder: "Foto:",
    stars: "{score} de 5 estrellas",
    hero: {
      title: "Hecho a pedido, en nuestra propia planta.",
      intro: city
        ? `${name} fabrica a pedido en ${city}. Cuéntanos el producto y la cantidad: cotizamos, hacemos una muestra, producimos el trabajo y lo enviamos.`
        : `${name} fabrica a pedido. Cuéntanos el producto y la cantidad: cotizamos, hacemos una muestra, producimos el trabajo y lo enviamos.`,
      ticket: {
        founded: "Fundada en",
        location: "Taller",
        hours: "Planta abierta",
      },
    },
    products: {
      title: "Nuestros productos",
      intro:
        "Todo lo que fabricamos, por categoría. Dinos qué necesitas y en qué cantidad, y te cotizamos.",
      seeAll: "Todos los productos",
      count: "{count} productos",
      countOne: "1 producto",
      featured: {
        title: "Los más pedidos",
        intro: "Los trabajos que vuelven a la planta cada semana.",
      },
      detail: {
        sku: "SKU",
        highlights: "Lo destacado",
        specs: "Especificaciones",
        minimumOrder: "Pedido mínimo",
        leadTime: "Plazo de entrega",
        downloads: "Descargas",
        related: "Productos relacionados",
        enquire: "Pedir cotización de este producto",
        showImage: "Ver la foto {number}",
      },
    },
    customers: {
      title: "Para quién fabricamos",
      intro: "",
      seeAll: "Todos los clientes",
      otherGroup: "Y también",
    },
    works: {
      title: "Nuestro trabajo",
      intro:
        "Algunos trabajos recientes: lo que necesitaba el cliente, lo que hicimos y cómo resultó.",
      seeAll: "Todos los trabajos",
      readStory: "Leer la historia",
      productTitle: "Trabajos hechos con este producto",
      play: "Reproducir video",
    },
    blog: {
      title: "Notas desde la planta",
      intro:
        "Lo que aprendemos al hacer cada trabajo, por escrito: cómo preparar un pedido, qué elegir y las novedades de la planta.",
      seeAll: "Todas las notas",
      readMore: "Leer la nota",
      by: "Por {author}",
      more: "Más notas desde la planta",
    },
    stats: {
      title: "En cifras",
    },
    strengths: {
      title: "Por qué nos eligen",
      intro: "",
    },
    equipment: {
      title: "Con qué lo fabricamos",
      intro: "",
    },
    process: {
      title: "Cómo funciona un pedido",
      intro: "",
    },
    samples: {
      action: "Pedir el paquete de muestras",
    },
    testimonials: {
      title: "Lo que dicen nuestros clientes",
    },
    credentials: {
      title: "Por qué confían en nosotros",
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
      whatsappMessage: `Hola, ${name}. Quisiera preguntar por sus productos.`,
    },
    cta: {
      hotline: {
        title: "Llama a la planta.",
        intro:
          "Quien contesta maneja las máquinas. Dinos qué necesitas y te decimos cómo y para cuándo.",
        titleWithoutPhone: "Empieza un trabajo.",
        introWithoutPhone:
          "Dinos el producto y la cantidad, y te decimos cómo y para cuándo.",
      },
      split: {
        title: "Empieza un trabajo",
        writeTitle: "Escríbenos",
        writeBody:
          "Envía el producto, la cantidad y un enlace a tu arte. Cotizamos en un día hábil.",
        callTitle: "Llámanos",
        callBody:
          "Para un trabajo urgente o una duda rápida, llama a la planta.",
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      all: "Todas las preguntas",
    },
    enquiry: {
      title: "Pide una cotización",
      intro:
        "Con el producto y la cantidad basta para empezar. Leemos cada solicitud nosotros mismos y respondemos en un día hábil.",
    },
    contact: {
      addressTitle: "Taller",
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
      product: "Producto",
      quantity: "Cantidad",
      message: "Cuéntanos qué necesitas",
      submit: "Enviar solicitud",
      reply:
        "Respondemos en un día hábil. Tus datos solo se usan para responderte.",
      notification: {
        subject: `Nueva solicitud desde el sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}
