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
        // TODO: translate
        capabilities: "Capabilities",
        // TODO: translate
        products: "Parts",
        // TODO: translate
        quality: "Quality",
        customers: "Clientes",
        // TODO: translate
        works: "Projects",
        about: "Nosotros",
        faq: "Preguntas",
        contact: "Contacto",
        // TODO: translate
        enquiry: "Request a quote",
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
    // TODO: translate
    enquire: "Request a quote",
    callPhone: "Llamar al {phone}",
    // TODO: translate
    drawingNumber: "Drawing {number}",
    switchToDark: "Cambiar al modo oscuro",
    switchToLight: "Cambiar al modo claro",
    photoPlaceholder: "Foto:",
    stars: "{score} de 5 estrellas",
    hero: {
      // TODO: translate
      title: "Parts made to your drawing.",
      // TODO: translate
      intro: city
        ? `${name} machines and fabricates parts to print in ${city}, from the first article to the production run. Send the drawing and the quantity, and we quote.`
        : `${name} machines and fabricates parts to print, from the first article to the production run. Send the drawing and the quantity, and we quote.`,
      spec: {
        founded: "Fundada en",
        // TODO: translate
        location: "Plant",
        // TODO: translate
        certified: "Certified",
        // TODO: translate
        hours: "Open",
      },
    },
    products: {
      // TODO: translate
      title: "Parts we make",
      // TODO: translate
      intro:
        "Examples from each part family. Yours will be made to your own drawing.",
      // TODO: translate
      seeAll: "All parts",
      // TODO: translate
      count: "{count} example parts",
      // TODO: translate
      countOne: "1 example part",
      featured: {
        // TODO: translate
        title: "Recent parts",
        // TODO: translate
        intro: "A few of the parts that run on our floor every month.",
      },
      detail: {
        // TODO: translate
        sku: "Part number",
        // TODO: translate
        highlights: "What it takes",
        specs: "Especificaciones",
        minimumOrder: "Pedido mínimo",
        leadTime: "Plazo de entrega",
        downloads: "Descargas",
        // TODO: translate
        related: "Related parts",
        // TODO: translate
        enquire: "Request a quote for this part",
        showImage: "Ver la foto {number}",
      },
    },
    capabilities: {
      // TODO: translate
      title: "What we can make",
      // TODO: translate
      intro:
        "The processes, materials and tolerances we work to, under one roof.",
      // TODO: translate
      seeAll: "All capabilities",
      // TODO: translate
      processes: "Processes",
      // TODO: translate
      materials: "Materials",
      // TODO: translate
      tolerance: "Tolerance",
      // TODO: translate
      capacity: "Capacity",
    },
    quality: {
      // TODO: translate
      title: "Quality",
      // TODO: translate
      intro:
        "The certificates we hold and how every part is checked before it ships.",
      // TODO: translate
      certificates: "Certificates",
      // TODO: translate
      number: "Certificate no.",
      // TODO: translate
      issuer: "Issued by",
      // TODO: translate
      validUntil: "Valid until",
      // TODO: translate
      document: "{name} certificate (PDF)",
      // TODO: translate
      inspection: "How we inspect",
      // TODO: translate
      seeAll: "Our quality system",
    },
    customers: {
      // TODO: translate
      title: "Who we make parts for",
      intro: "",
      seeAll: "Todos los clientes",
      otherGroup: "Y también",
    },
    works: {
      // TODO: translate
      title: "Projects",
      intro:
        "Algunos trabajos recientes: lo que necesitaba el cliente, lo que hicimos y cómo resultó.",
      // TODO: translate
      seeAll: "All projects",
      // TODO: translate
      readStory: "Read the project",
      // TODO: translate
      productTitle: "Projects with this part",
      play: "Reproducir video",
    },
    stats: {
      title: "En cifras",
    },
    strengths: {
      // TODO: translate
      title: "Why buyers choose us",
      intro: "",
    },
    equipment: {
      // TODO: translate
      title: "Machines on the floor",
      intro: "",
    },
    process: {
      // TODO: translate
      title: "From drawing to delivery",
      intro: "",
    },
    testimonials: {
      title: "Lo que dicen nuestros clientes",
    },
    credentials: {
      // TODO: translate
      title: "Why buyers trust us",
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
      // TODO: translate
      whatsappMessage: `Hi ${name}, I’d like a quote on a part.`,
    },
    cta: {
      rfq: {
        // TODO: translate
        title: "Send us the drawing.",
        // TODO: translate
        intro:
          "A drawing or a model, the material and the quantity are enough. An engineer reads every request and quotes within two business days.",
      },
      twoView: {
        // TODO: translate
        title: "Start a project",
        // TODO: translate
        quoteTitle: "Request a quote",
        // TODO: translate
        quoteBody:
          "Send a link to your drawings, the material and the quantity. We quote within two business days.",
        // TODO: translate
        callTitle: "Talk to an engineer",
        // TODO: translate
        callBody:
          "For a question about a design, a tolerance or a rush order, call us.",
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      all: "Todas las preguntas",
    },
    enquiry: {
      // TODO: translate
      title: "Request a quote",
      // TODO: translate
      intro:
        "The drawing, the material and the quantity are enough to start. An engineer reads every request and replies within two business days.",
    },
    contact: {
      // TODO: translate
      addressTitle: "Plant",
      phoneTitle: "Teléfono",
      faxTitle: "Fax",
      emailTitle: "Correo",
      hoursTitle: "Horario",
      mapTitle: `Mapa para llegar a ${name}`,
    },
    footer: {
      // TODO: translate
      drawnBy: "Drawn by",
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
      // TODO: translate
      product: "Part",
      quantity: "Cantidad",
      // TODO: translate
      material: "Material",
      // TODO: translate
      drawingsUrl: "Link to your drawings",
      // TODO: translate
      drawingsHint:
        "A shared folder or a file transfer link to your drawings or models (PDF, STEP, DXF).",
      // TODO: translate
      message: "Tell us about the part",
      // TODO: translate
      submit: "Send request",
      // TODO: translate
      reply:
        "We reply within two business days. Your details and drawings are only used to quote.",
      notification: {
        // TODO: translate
        subject: `New quote request from the ${name} website`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}
