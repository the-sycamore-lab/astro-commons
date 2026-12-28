import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Spanish wording (neutral Latin American), for the company in the given
 * locale, addressing the visitor as usted. Written in the manufacturer's voice
 * ("nosotros").
 */
export async function es(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        products: "Productos",
        customers: "Clientes",
        blog: "Noticias",
        about: "Nosotros",
        faq: "Preguntas frecuentes",
        contact: "Contacto",
        enquiry: "Solicitar cotización",
        home: "Inicio",
      },
      allProducts: "Todos los productos",
      hotItems: "Más solicitados",
      main: "Principal",
      footer: "Pie de página",
      breadcrumb: "Ruta de navegación",
      language: "Idioma",
    },
    skipToContent: "Saltar al contenido",
    menu: "Menú",
    logoHome: `Inicio de ${name}`,
    enquire: "Solicitar cotización",
    hotline: "Línea de atención al cliente",
    callPhone: "Llamar al {phone}",
    switchToDark: "Cambiar al modo oscuro",
    switchToLight: "Cambiar al modo claro",
    photoPlaceholder: "Foto:",
    hero: {
      title: "Impresión de calidad,",
      highlight: city ? `hecha en ${city}` : "en nuestra propia fábrica",
      intro: `${name} imprime a pedido en su propia fábrica. Indíquenos el tamaño, la cantidad y los colores, y nosotros cotizamos, hacemos la prueba, imprimimos y entregamos.`,
      browse: "Ver productos",
    },
    products: {
      title: "Lo que fabricamos",
      intro: "Todas nuestras líneas de productos bajo un mismo techo.",
      seeAll: "Ver todos los productos",
      count: "{count} productos",
      countOne: "1 producto",
      featured: {
        title: "Más solicitados",
        intro: "Nuestros productos más pedidos.",
        seeAll: "Todos los productos",
      },
      category: {
        highlights: "Lo que ofrecemos",
        products: "Productos",
        others: "Otras categorías",
      },
      detail: {
        sku: "Modelo",
        highlights: "Características",
        specs: "Especificaciones",
        minimumOrder: "Pedido mínimo",
        leadTime: "Tiempo de producción",
        downloads: "Descargas",
        related: "Más en esta categoría",
        showImage: "Foto {number} de {total}",
        openFull: "Abrir la foto en tamaño completo",
      },
      quote: {
        title: "Solicite una cotización",
        body: "Para más detalles, llámenos o escríbanos. Incluya lo siguiente para que podamos cotizar rápidamente:",
        include: [
          "Tamaño del producto",
          "Cantidad",
          "Colores de impresión",
          "Acabado",
        ],
        or: "O envíenos sus datos con el formulario de cotización.",
        action: "Agregar a la solicitud de cotización",
      },
    },
    customers: {
      title: "Nuestros clientes",
      intro:
        "Algunas de las marcas y organizaciones con las que trabajamos, desde nombres internacionales hasta favoritos locales.",
      seeAll: "Ver todos los clientes",
      otherGroup: "Y también",
    },
    blog: {
      title: "Noticias de la fábrica",
      intro: "Novedades y notas prácticas de nuestra planta de producción.",
      seeAll: "Todas las noticias",
      readMore: "Leer el artículo",
      by: "Por {author}",
      more: "Más noticias",
    },
    stats: {
      title: "Datos clave",
    },
    strengths: {
      title: `Por qué ${name}`,
      intro:
        "Preimpresión e impresión en nuestra propia fábrica: producción rápida, alta calidad y buen precio.",
    },
    equipment: {
      title: "Bien equipados, con control de calidad",
      intro: "Las prensas y máquinas con las que se hace cada trabajo.",
    },
    commitment: {
      title: "Nuestro compromiso",
    },
    contactLinks: {
      title: "O contáctenos directamente",
      call: "Llamar",
      text: "Mensaje de texto",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Correo",
      whatsappMessage: `Hola, ${name}. Quisiera solicitar una cotización.`,
    },
    cta: {
      hotline: {
        title: "Línea de atención al cliente",
        titleWithoutPhone: "Cuéntenos sobre su trabajo",
        introWithoutPhone:
          "Envíenos el tamaño, la cantidad y los colores, y le responderemos con una cotización.",
        action: "Contáctenos",
      },
      band: {
        title: "¿Listo para imprimir?",
        intro:
          "Indíquenos el tamaño, la cantidad y los colores, y le responderemos con una cotización.",
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      intro:
        "Respuestas rápidas sobre pedidos. Para cualquier otra consulta, llame a nuestra línea de atención.",
      all: "Todas las preguntas",
    },
    enquiry: {
      detailsTitle: "Sus datos",
      jobTitle: "Detalles del trabajo",
      asideTitle: "¿Prefiere hablar con nosotros?",
      asideBody:
        "Llame a nuestra línea de atención al cliente, o envíe su arte y sus requisitos directamente por correo.",
    },
    contact: {
      addressTitle: "Dirección",
      phoneTitle: "Tel.",
      faxTitle: "Fax",
      emailTitle: "Correo",
      quoteEmailTitle: "Cotizaciones",
      hoursTitle: "Horario de atención",
      mapTitle: `Mapa para llegar a ${name}`,
      openMap: "Abrir en Google Maps",
      formTitle: "Envíenos un mensaje",
    },
    footer: {
      products: "Productos",
      company: "Empresa",
      contact: "Contacto",
      social: "Síganos",
      privacy: "Privacidad",
      rights: "Todos los derechos reservados.",
    },
    form: {
      name: "Persona de contacto",
      company: "Empresa",
      email: "Correo",
      phone: "Tel.",
      product: "Producto",
      material: "Material",
      colors: "Colores",
      size: "Tamaño",
      quantity: "Cantidad",
      message: "Mensaje",
      submit: "Enviar",
      reply:
        "Respondemos en un día hábil. Sus datos solo se usan para responderle.",
      notification: {
        subject: `Nueva solicitud de cotización desde el sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}
