import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Spanish wording, addressing the visitor as "usted", in the first person of
 * the one person who runs the business.
 */
export async function es(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    rating,
    reviewCount,
    reviewSource,
    ownerFirstName,
    hourly,
    years,
    founded,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "Servicios y precios",
        specials: "Ofertas",
        serviceAreas: "Dónde trabajo",
        reviews: "Reseñas",
        about: "Sobre mí",
        faq: "Preguntas",
        contact: "Contacto",
        home: "Inicio",
        works: "Trabajos hechos",
        blog: "Cuaderno",
      },
      main: "Principal",
      footer: "Pie de página",
      breadcrumb: "Ruta de navegación",
      language: "Idioma",
    },
    skipToContent: "Saltar al contenido",
    menu: "Menú",
    logoHome: `Inicio de ${name}`,
    callPhone: `Llamar al ${phone}`,
    bookOnline: "Reservar en línea",
    requestService: "Enviar una orden de trabajo",
    switchToDark: "Cambiar a modo oscuro",
    switchToLight: "Cambiar a modo claro",
    photoPlaceholder: "Foto:",
    starsLabel: "de 5 estrellas",
    ratedValue: `Calificación de ${rating}`,
    fromReviews: `en ${reviewCount} reseñas`,
    onSource: `en ${reviewSource}`,
    header: {
      callOrText: "Llame o escriba",
    },
    stamp: {
      licensed: "Con licencia y seguro",
    },
    credentials: {
      title: "Compruébelo antes",
      intro:
        "Antes de dejar entrar a alguien en su casa, infórmese. Aquí está todo lo que puedo mostrarle, con enlaces para comprobarlo.",
      sheet: "Credenciales en archivo",
      ratings: "Calificaciones",
      reviews: "reseñas",
      license: "N.º de licencia",
      insured: "Seguro",
      bond: "Fianza",
      bonded: "Afianzado",
      inBusiness: "En el oficio",
      years: years ? `${years} años, desde ${founded}` : "",
      certifications: "Certificaciones",
      affiliations: "Miembro de",
      guarantees: "Garantizado",
    },
    hero: {
      ticket: {
        title: "Los trabajos pequeños de su lista, bien hechos.",
        intro:
          "Reparaciones, instalaciones, parches y montaje. Le doy el precio antes de empezar y limpio antes de irme.",
        orTicket: "o llene una orden de trabajo",
      },
      rates: {
        title: "Tarifas justas, por escrito antes de empezar.",
        intro:
          "Sin facturas sorpresa. Tarifa fija para los trabajos comunes, por hora para todo lo demás, y le digo cuál aplica por teléfono.",
        card: "Tarifas",
        jobs: "Trabajos comunes",
      },
    },
    owner: {
      portrait: "Retrato de",
      portraitBrief:
        "El dueño con ropa de trabajo, frente a la puerta de un cliente",
      credentials: "Registro, seguro y certificados",
    },
    rates: {
      title: "Tarifas y condiciones",
      intro: "Las mismas para todos. Si algo no está aquí, pregunte.",
      hourly: "Tarifa por hora",
      minimum: "Cargo mínimo",
      tripFee: "Cargo por traslado",
      notes: "La letra pequeña",
    },
    notOffered: {
      title: "Lo que no hago",
      intro:
        "Algunos trabajos necesitan un especialista con licencia o un equipo más grande. Le digo a quién llamar.",
    },
    services: {
      title: "Lista de precios",
      seeAll: "Ver la lista completa",
      quote: "Consultar",
      unlisted: hourly
        ? `¿No está en la lista? La mayoría de los trabajos pequeños se cobran a ${hourly}.`
        : "¿No está en la lista? Pregunte: casi todo trabajo pequeño lo hago.",
      detail: {
        includes: "Qué incluye el precio",
        related: "Trabajos parecidos",
        price: "Tarifa fija",
        book: "Orden para este trabajo",
        photoBrief: "antes y después",
      },
    },
    works: {
      title: "Trabajos terminados",
      intro: "Algunas órdenes que cerré hace poco, con fotos del día.",
      seeAll: "Ver todos mis trabajos",
      readStory: "Leer la orden completa",
      serviceTitle: "Trabajos como este que he hecho",
      areaTitle: "Trabajos que hice en la zona",
      play: "Reproducir video",
    },
    blog: {
      title: "De mi cuaderno",
      intro:
        "Consejos y cosas que he aprendido en el trabajo, apuntados entre visitas.",
      seeAll: "Ver todo el cuaderno",
      readMore: "Leer la nota",
      by: "Escrito por {author}",
      more: "Más de mi cuaderno",
    },
    reviews: {
      leave: "Déjeme una reseña",
      punchList: {
        title: "Aprobado por los clientes",
      },
      indexCards: {
        title: "En sus palabras",
      },
      readMore: "Leer más reseñas",
      date: "en",
    },
    specials: {
      seeAll: "Ver las ofertas",
      title: "Ofertas",
      intro:
        "Mencione la oferta al llamar o al enviar su orden. Una por visita.",
      expires: "Válida hasta",
      claim: "Pedir por teléfono",
    },
    cta: {
      stamp: {
        title: "¿Tiene una lista? Yo me encargo.",
        intro:
          "Llámeme o escríbame entre trabajos, o mande una foto de lo que hay que arreglar. Le respondo el mismo día.",
      },
      tearOff: {
        title: "Manitas para lo pequeño.",
        intro:
          "Puertas que se atoran, agujeros en la pared, repisas, muebles por armar. Tome un número.",
        tab: ownerFirstName ? `${ownerFirstName} ${phone}` : phone,
      },
    },
    areas: {
      title: city ? `Dónde trabajo en ${city} y alrededores` : "Dónde trabajo",
      intro:
        "Si su calle no aparece, llame de todos modos. Voy un poco más lejos por una lista más larga.",
      base: "Mi base",
      mapTitle: `Mapa de la zona de servicio de ${name}`,
      postalCodesCovered: "Códigos postales:",
    },
    contact: {
      sendText: "Enviar un mensaje",
      pickUp:
        "Casi siempre estoy en un trabajo y puede que no conteste. Deje un mensaje y le llamo el mismo día.",
      email: "Correo",
      calendar: "Mi agenda",
      hours: "Horario de trabajo",
      based: "Con base en",
      mapTitle: `Mapa de dónde trabaja ${name}`,
      message: "O escríbame",
    },
    contactLinks: {
      call: "Llamar",
      text: "Envíeme un mensaje",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Escríbame un correo",
      whatsappMessage: ownerFirstName
        ? `Hola ${ownerFirstName}, tengo un trabajo para usted: `
        : "Hola, tengo un trabajo para usted: ",
    },
    faq: {
      title: "Lo que me preguntan",
      all: "Todas las preguntas",
    },
    guarantees: {
      title: "Mis condiciones, claras",
      intro: "Si no cumplo alguna, dígamelo y lo arreglo.",
    },
    process: {
      title: "Cómo va un trabajo",
      steps: [
        {
          title: "Usted envía una orden",
          body: "Llame, escriba o llene el formulario. Una foto del problema me ayuda a traer las piezas correctas.",
        },
        {
          title: "Le devuelvo la llamada",
          body: "El mismo día, con un precio o un rango, y el primer día libre en mi agenda.",
        },
        {
          title: "Hago el trabajo",
          body: "A tiempo y con lonas en el piso. Si algo cambia, se lo digo antes de seguir.",
        },
        {
          title: "Lo revisamos juntos",
          body: "Usted revisa el trabajo antes de que me vaya. Me llevo el desorden y las piezas viejas.",
        },
      ],
    },
    form: {
      title: "Orden de trabajo",
      name: "Su nombre",
      phone: "Teléfono",
      email: "Correo electrónico",
      address: "Dirección",
      postalCode: "Código postal",
      service: "Qué hay que hacer",
      choose: "Elija un trabajo",
      list: "Una lista de trabajos pequeños",
      somethingElse: "Otra cosa",
      date: "Un día que le convenga",
      window: {
        label: "Hora del día",
        any: "Cualquier hora",
        morning: "Mañana",
        afternoon: "Tarde",
      },
      details: "Describa el trabajo",
      smsConsent:
        "Envíenme un mensaje para confirmar el día y avisar cuando voy en camino.",
      submit: "Enviar la orden",
      callback: `Le llamo el mismo día. ¿Más rápido? Llame al ${phone}.`,
      notification: {
        subject: `Nueva orden de trabajo – sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
    footer: {
      keep: "Guarde esta parte.",
      work: "Trabajos que hago",
      area: "Dónde trabajo",
      credentials: "Credenciales",
      allAreas: "Todas las zonas",
      rights: "Todos los derechos reservados.",
      privacy: "Privacidad",
      sitemap: "Mapa del sitio",
    },
  };
}
