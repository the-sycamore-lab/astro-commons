import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Spanish wording, for the company in the given locale. Written in the owner's first person. */
export async function es(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    years,
    founded,
    rating,
    reviewCount,
    reviewSource,
    ownerName,
    firstName,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "Servicios",
        specials: "Descuentos",
        serviceAreas: "Dónde trabajo",
        reviews: "Reseñas",
        about: "Sobre mí",
        faq: "Preguntas",
        contact: "Contacto",
        home: "Inicio",
        works: "Trabajos",
        blog: "Blog",
      },
      main: "Principal",
      footer: "Pie de página",
      breadcrumb: "Ruta de navegación",
      language: "Idioma",
    },
    skipToContent: "Saltar al contenido",
    menu: "Menú",
    logoHome: `Inicio de ${name}`,
    textMe: "Mándeme un mensaje",
    textPhone: `Enviar un mensaje al ${phone}`,
    callPhone: `Llamar al ${phone}`,
    callShort: "Llamar",
    textOrCall: "Mensaje o llamada",
    bookOnline: "Reservar una hora",
    requestService: "Enviar una solicitud",
    switchToDark: "Cambiar a modo oscuro",
    switchToLight: "Cambiar a modo claro",
    photoPlaceholder: "Foto:",
    starsLabel: "de 5 estrellas",
    availability: {
      updated: "Actualizado:",
    },
    hero: {
      title: `Hola, soy ${firstName}.`,
      titleNoOwner: `Hola, le saluda ${name}.`,
      intro: city
        ? `Trabajo en casas de ${city} y sus alrededores, y trabajo solo: quien contesta su mensaje es quien llega a arreglarlo.`
        : "Trabajo solo: quien contesta su mensaje es quien llega a arreglarlo.",
      orCall: `o llame al ${phone}`,
      signoff: "Hasta pronto,",
      photoAlt: ownerName ? `Retrato de ${ownerName}` : `Retrato en ${name}`,
      photoBrief: "Retrato de medio cuerpo al aire libre, con luz natural",
    },
    owner: {
      title: "Un poco sobre mí",
      credentials: "Licencias y formación",
    },
    credentials: {
      title: "Con licencia, asegurado, y cada trabajo lo hago yo",
      intro:
        "Sin subcontratistas ni desconocidos. Esto es lo que puede comprobar antes de que vaya a su casa.",
      bonded: "Con fianza",
      ratingCount: "{count} reseñas en {platform}",
      ratingOn: "en {platform}",
      years: years ? `${years} años en el negocio, desde ${founded}` : "",
      memberOf: "Miembro de",
      promises: "Prometido en cada trabajo",
    },
    promises: {
      title: "Lo que prometo en cada trabajo",
      intro: "Si no cumplo alguna, dígamelo y lo arreglo.",
    },
    process: {
      title: "Cómo funciona",
      steps: [
        {
          title: "Usted me escribe",
          body: "Cuénteme qué pasa. Una foto o un video corto ayuda mucho.",
        },
        {
          title: "Le respondo con un precio aproximado",
          body: "Normalmente en unas horas, junto con el primer día que puedo ir.",
        },
        {
          title: "Voy y le doy un precio fijo",
          body: "Antes de empezar y por escrito. No cambia una vez que dice que sí.",
        },
        {
          title: "Lo arreglo y limpio",
          body: "Después le enseño lo que hice y le mando la factura por mensaje.",
        },
      ],
    },
    services: {
      title: "Lo que hago y lo que suele costar",
      seeAll: "Todos los servicios y precios",
      usually: "Normalmente",
      priceOnSite: "Precio en el lugar",
      note: "Son rangos habituales, no presupuestos. Le doy un precio fijo antes de empezar y no cambia.",
      detail: {
        price: "Precio habitual",
        signs: "Cuándo llamarme",
        related: "Otras cosas que hago",
        textAbout: "Escríbame sobre esto",
        textAboutBody:
          "Mándeme una foto del problema y le digo si puedo arreglarlo y cuánto costaría más o menos.",
        photoBrief: "en curso",
      },
    },
    works: {
      title: "Trabajos que hice hace poco",
      intro:
        "Unas notas de trabajos recientes, escritas al terminar el día, con fotos cuando me acordé de sacarlas.",
      seeAll: "Todos los trabajos que he contado",
      readStory: "Leer mis notas",
      serviceTitle: "Trabajos como este que he hecho",
      areaTitle: "Trabajos que hice cerca",
      play: "Reproducir video",
    },
    blog: {
      title: "De mi cuaderno",
      intro:
        "Cosas que termino explicando en los trabajos, puestas por escrito para que las tenga antes de necesitarme.",
      seeAll: "Todo lo que he escrito",
      readMore: "Leer el resto",
      by: "Escrito por {author}",
      more: "Más de mi cuaderno",
    },
    reviews: {
      title: "En sus palabras",
      listTitle: "Todas las reseñas",
      summary: rating
        ? [
            `${rating} de 5`,
            reviewCount && `en ${reviewCount} reseñas`,
            reviewSource && `en ${reviewSource}`,
          ]
            .filter(Boolean)
            .join(" ") + "."
        : "",
      leave: "Déjeme una reseña",
      readMore: "Leer más reseñas",
    },
    cta: {
      textCard: {
        title: "La forma más rápida de contactarme es un mensaje.",
        intro:
          "Cuando suena el teléfono suelo estar debajo de un fregadero. Los mensajes los contesto entre trabajos, casi siempre en una o dos horas.",
        example: firstName
          ? `Hola ${firstName}, el fregadero de la cocina desagua muy lento. Le mando una foto. ¿Podría venir a verlo esta semana?`
          : "Hola, el fregadero de la cocina desagua muy lento. Le mando una foto. ¿Podría venir a verlo esta semana?",
        exampleLabel: "Un ejemplo de primer mensaje",
        titleNoText: "La forma más rápida de contactarme es una llamada.",
        introNoText:
          "Si estoy en un trabajo le devuelvo la llamada, normalmente en una o dos horas.",
      },
      plain: {
        title: "¿Algo no funciona como debería?",
        intro: "Cuénteme. Le respondo hoy mismo.",
        textOrCall: "Mensaje o llamada",
        call: "Llamada",
      },
    },
    specials: {
      title: "Pequeños descuentos",
      intro: "Solo mencione el descuento en su mensaje. Uno por visita.",
      expires: "Hasta el",
    },
    areas: {
      title: "Dónde trabajo",
      intro: city
        ? `Me quedo cerca de ${city}, así no paga mi tiempo de manejo.`
        : "Me quedo cerca de casa, así no paga mi tiempo de manejo.",
      mapTitle: `Mapa de la zona que cubre ${name}`,
      postalCodesCovered: "Códigos postales:",
    },
    contact: {
      textTitle: "Mensaje",
      textBody:
        "Lo mejor para casi todo. Mande una foto si puede y le contesto entre trabajos.",
      callTitle: "Llamada",
      callBody:
        "Si no contesto, estoy con un cliente. Deje un mensaje y le devuelvo la llamada.",
      emailTitle: "Correo",
      emailBody: "Para papeles, facturas y todo lo que no sea urgente.",
      hours: "Cuándo trabajo",
      base: "Dónde estoy",
      mapTitle: `Mapa para llegar a ${name}`,
      formTitle: "¿Prefiere escribirlo?",
      formIntro: "Llene esto y le devuelvo un mensaje o una llamada.",
      messageTitle: "Aplicaciones",
      messageBody:
        "Si prefiere una aplicación, también contesto ahí, entre trabajos.",
    },
    contactLinks: {
      call: "Llamar",
      text: "Mensaje",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Correo",
      whatsappMessage: firstName
        ? `Hola ${firstName}, encontré su sitio web y tengo una pregunta.`
        : "Hola, encontré su sitio web y tengo una pregunta.",
    },
    faq: {
      title: "Algunas respuestas honestas",
      all: "Todas las preguntas",
    },
    footer: {
      signoff: "Gracias por leer hasta aquí.",
      signoffBody:
        "Si algo gotea o no funciona bien, mándeme un mensaje. Prefiero saberlo pronto.",
      reach: "Contácteme",
      hours: "Horario",
      pages: "Páginas",
      privacy: "Privacidad",
    },
    form: {
      name: "Su nombre",
      phone: "Teléfono",
      email: "Correo electrónico",
      address: "Dirección",
      postalCode: "Código postal",
      service: "¿Qué necesita?",
      somethingElse: "Otra cosa",
      details: "¿Qué está pasando?",
      textBack: "Respóndame por mensaje en vez de llamar",
      submit: "Enviar",
      callback: `Respondo en unas horas los días laborables. Si entra agua por el techo, llame al ${phone}.`,
      notification: {
        subject: `Nueva solicitud desde el sitio de ${name}`,
        from: `Sitio de ${name}`,
      },
    },
  };
}
