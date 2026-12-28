import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Spanish wording, addressing the visitor as "usted". */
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
    generations,
  } = await getCompanyFacts(locale);
  const ordinals = [
    "Primera generación",
    "Segunda generación",
    "Tercera generación",
    "Cuarta generación",
    "Quinta generación",
    "Sexta generación",
  ];
  const generation = ordinals[generations - 1]?.toLocaleLowerCase(locale);
  return {
    nav: {
      links: {
        services: "Servicios",
        works: "Trabajos realizados",
        blog: "Notas del taller",
        specials: "Ofertas",
        serviceAreas: "Zonas de servicio",
        reviews: "Reseñas",
        about: "Nuestra historia",
        faq: "Preguntas",
        contact: "Contacto",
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
    callPhone: `Llamar al ${phone}`,
    bookOnline: "Reservar en línea",
    requestService: "Solicitar una visita",
    switchToDark: "Cambiar a modo oscuro",
    switchToLight: "Cambiar a modo claro",
    photoPlaceholder: "Foto:",
    starsLabel: "de 5 estrellas",
    seal: {
      established: founded ? `Desde ${founded}` : "Empresa familiar",
      label: founded ? `${name}, fundada en ${founded}` : name,
    },
    header: {
      since: founded ? `Empresa familiar desde ${founded}` : "Empresa familiar",
      callUs: "Llame al taller",
    },
    hero: {
      seal: {
        kicker: [city, generation].filter(Boolean).join(", "),
        title:
          "Nuestro apellido va en la camioneta, así que el trabajo se hace bien.",
      },
      storefront: {
        title:
          "La misma familia, el mismo teléfono, la misma calidad de trabajo.",
        visit: "Visite el taller",
        photoAlt: `La fachada del taller de ${name}`,
        photoBrief:
          "La fachada del taller con el letrero pintado y una camioneta estacionada enfrente",
      },
    },
    credentials: {
      title: "Credenciales",
      license: "Licencia",
      insured: "Seguro",
      bonded: "Fianza",
      bondedValue: "Afianzados",
      rating: "Calificación",
      reviewCount: "{count} reseñas",
      verify: "Compruébelo en {platform}",
      years: "En el oficio",
      yearsValue: years ? `${years} años` : "",
      certifications: "Certificaciones",
      guarantees: "Garantías",
      memberOf: "Miembros de",
    },
    timeline: {
      title: "La familia detrás del nombre",
      intro: years
        ? `${years} años, de padres a hijos, con la misma promesa cada vez.`
        : "De padres a hijos, con la misma promesa cada vez.",
      ordinals,
    },
    services: {
      title: "Lo que hacemos",
      ledgerTitle: "Nuestro trabajo, por oficio",
      seeAll: "Ver todos los servicios",
      priceFrom: "desde",
      priceStartingAt: "Desde",
      freeEstimate: "Presupuesto gratis",
      detail: {
        signs: "Señales de que es hora de llamar",
        related: "Trabajos relacionados",
        available247: "Atendemos emergencias de día y de noche",
        book: "Pida este trabajo",
        photoBrief: "en curso",
      },
    },
    staff: "profesionales con licencia",
    reviews: {
      title: "Cartas del vecindario",
      columnTitle: "Lo que nos cuentan nuestros clientes",
      leave: "Déjenos una reseña",
      readMore: "Leer más reseñas",
      readOn: `Léalas en ${reviewSource || "Google"}`,
      date: "en",
      average: `${rating} de promedio`,
      fromReviews: `en ${reviewCount} reseñas`,
      onSource: `en ${reviewSource}`,
    },
    guarantee: {
      title: "Nuestra garantía de mano de obra",
      intro:
        "Ponemos nuestro apellido en cada trabajo. Si no resiste, llámenos y volvemos a dejarlo bien.",
      signed: "Firmado",
    },
    specials: {
      seeAll: "Ver todas las ofertas",
      title: "Ofertas actuales",
      intro: "Mencione la oferta al llamar. Una por visita.",
      expires: "Válida hasta el",
      claim: "Llame para aprovecharla",
    },
    works: {
      title: "Del libro de trabajos",
      intro:
        "Algunos trabajos del libro de la familia, con las fotos que tomamos ese día.",
      seeAll: "Ver el libro de trabajos completo",
      readStory: "Leer las notas del trabajo",
      serviceTitle: "Trabajos como este, de nuestro libro",
      areaTitle: "Trabajos que hicimos cerca",
      play: "Reproducir video",
    },
    blog: {
      title: "Notas del taller",
      intro:
        "Lo que la familia ha aprendido en sótanos ajenos, anotado entre un trabajo y otro.",
      seeAll: "Leer todas las notas del taller",
      readMore: "Leer la nota",
      by: "Por {author}",
      more: "Más notas del taller",
    },
    cta: {
      signboard: {
        title: "Llame al taller. Le atiende una persona real.",
        body: "Citas de lunes a sábado, normalmente dentro de la semana.",
      },
      card: {
        title: "Tenga nuestro número a mano",
        intro:
          "La mayor parte de nuestro trabajo viene de clientes que nos vuelven a llamar años después.",
      },
    },
    footer: {
      motto: "Si lleva nuestro nombre, respondemos por ello.",
      visit: "Visítenos o llame",
      allAreas: "Todas las zonas",
      rights: "Todos los derechos reservados.",
      privacy: "Privacidad",
      sitemap: "Mapa del sitio",
    },
    areas: {
      title: city ? `Servimos a ${city} y sus vecinos` : "Dónde trabajamos",
      intro: "¿No ve su localidad? Llame y pregunte. Si podemos llegar, vamos.",
      home: "Nuestra base",
      mapTitle: `Mapa de la zona de servicio de ${name}`,
      postalCodesCovered: "Códigos postales cubiertos:",
    },
    contact: {
      callOrText: "Llame o escriba",
      hours: "Horario del taller",
      shop: "El taller",
      mapTitle: `Mapa para llegar a ${name}`,
    },
    contactLinks: {
      call: `Llamar al ${phone}`,
      text: "Enviar un mensaje",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Escribir un correo",
      whatsappMessage: `Hola, ${name}: quisiera consultar por un trabajo.`,
    },
    faq: {
      title: "Preguntas frecuentes",
      all: "Todas las preguntas",
    },
    team: {
      title: "La familia y el equipo",
      portrait: "Retrato de",
      since: "Desde",
    },
    form: {
      name: "Nombre completo",
      phone: "Teléfono",
      email: "Correo electrónico",
      address: "Dirección",
      postalCode: "Código postal",
      service: "¿Qué necesita?",
      somethingElse: "Otra cosa",
      date: "Fecha preferida",
      window: {
        label: "Horario",
        any: "Cualquier hora",
        morning: "Mañana (8–12)",
        afternoon: "Tarde (12–4)",
        evening: "Noche (4–7)",
      },
      details: "Cuéntenos qué pasa",
      smsConsent: "Envíenme un mensaje para confirmar la cita.",
      callback: `Le devolvemos la llamada el mismo día hábil. Si no puede esperar, llame al ${phone}.`,
      notification: {
        subject: `Nueva solicitud de servicio – sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}
