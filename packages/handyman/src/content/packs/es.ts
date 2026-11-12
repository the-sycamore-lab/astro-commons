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
    technicians,
    rating,
    reviewCount,
    reviewSource,
    affiliations,
    membershipName,
  } = await getCompanyFacts(locale);
  return {
    copy: {
      heroFormTitle: "Bien hecho, con precio por adelantado, terminado hoy.",
      heroFormRequestTitle: "Solicite una visita",
      heroLiveryTitle:
        "¿Algo se descompuso? Un profesional con licencia puede llegar hoy mismo.",
      heroPickerTitle: "Díganos qué pasa. Le enviamos a la persona indicada.",
      heroPickerPhotoAlt: `Técnico de ${name} en la puerta de un cliente`,
      heroPickerPhotoBrief:
        "Técnico uniformado en la puerta de un cliente, con la camioneta detrás",
      ctaEmergencyTitle: "¿Es urgente? Llame ahora.",
      ctaReadyTitle: "Listos cuando usted lo esté.",
      ctaReadyBody: "Citas el mismo día, de lunes a sábado.",
      ctaSplitEmergencyBody: "Algo se descompuso y no puede esperar a mañana.",
      ctaSplitBookBody:
        "Elija el horario que le convenga. Le confirmamos por mensaje y le enviamos una foto de su técnico antes de que llegue.",
      staff: "técnicos con licencia",
      areasTitle: city
        ? `Servimos a ${city} y sus alrededores`
        : "Servimos a toda la zona",
      guaranteesIntro:
        "Cada trabajo, cada técnico. Si no cumplimos una de estas promesas, avísenos y lo arreglamos.",
      guaranteesPhotoAlt:
        "Técnico colocando una lona protectora antes de empezar",
      guaranteesPhotoBrief:
        "Técnico con cubrezapatos colocando una lona protectora en una casa",
      membershipBody:
        "Detecte los problemas pequeños antes de que se vuelvan reparaciones grandes. Una visita al año, y tiene prioridad cuando algo falla.",
      processSteps: [
        {
          title: "Llame o reserve en línea",
          body: "Le atiende una persona real. Le damos una ventana de llegada de dos horas.",
        },
        {
          title: "Le avisamos cuando vamos en camino",
          body: "Con el nombre y la foto de su técnico, para que sepa quién toca a la puerta.",
        },
        {
          title: "Usted aprueba el precio",
          body: "Su técnico diagnostica el problema y le muestra opciones con precios fijos.",
        },
        {
          title: "Reparado, limpio y garantizado",
          body: "Probamos el trabajo, limpiamos y lo respaldamos con una garantía por escrito.",
        },
      ],
      servicesCategoriesTitle: "Nuestros servicios",
    },
    ui: {
      navServices: "Servicios",
      navSpecials: "Ofertas",
      navServiceAreas: "Zonas de servicio",
      navReviews: "Reseñas",
      navAbout: "Nosotros",
      navFaq: "Preguntas",
      navContact: "Contacto",
      navMain: "Principal",
      navFooter: "Pie de página",
      navBreadcrumb: "Ruta de navegación",
      navLanguage: "Idioma",
      breadcrumbHome: "Inicio",
      skipToContent: "Saltar al contenido",
      menu: "Menú",
      logoHome: `Inicio de ${name}`,
      callPhone: `Llamar al ${phone}`,
      bookOnline: "Reservar en línea",
      requestService: "Solicitar servicio",
      leaveReview: "Déjenos una reseña",
      switchToDark: "Cambiar a modo oscuro",
      switchToLight: "Cambiar a modo claro",
      photoPlaceholder: (caption: string) => `Foto: ${caption}`,
      starsLabel: (rating: string) => `${rating} de 5 estrellas`,
      seeAllSpecials: "Ver todas las ofertas",

      footerYears: years && `${years} años`,
      footerStaff: (staff: string) => technicians && `${technicians} ${staff}`,
      footerFacts: (facts: string) => `${facts}, un solo número de teléfono.`,
      footerAllAreas: "Todas las zonas",
      footerGetInTouch: "Contáctenos",
      footerRights: "Todos los derechos reservados.",
      footerPrivacy: "Privacidad",
      footerSitemap: "Mapa del sitio",

      ratedValue: rating && `Calificación de ${rating}`,
      ratingAverage: rating && `${rating} de promedio`,
      byNeighbors: reviewCount && `de ${reviewCount} vecinos`,
      fromReviews: reviewCount && `en ${reviewCount} reseñas`,
      reviewCount: reviewCount && `${reviewCount} reseñas`,
      onSource: reviewSource && `en ${reviewSource}`,
      yearsServingCity:
        years && city && `${years} años al servicio de las familias de ${city}`,
      yearsInCity: years && city && `${years} años en ${city}`,
      yearsInBusiness: years && `${years} años en el negocio`,
      licensedEmployees: "Empleados con licencia y antecedentes verificados",
      open247: "Abierto 24/7",
      sameDayService: "Servicio el mismo día",
      priceAgreed: "Precio acordado antes de empezar",
      pickerQuestion: "¿Con qué necesita ayuda?",
      pickerZip: "Código postal",
      pickerNext: "Siguiente",
      pickerRatherTalk: "¿Prefiere hablar?",

      trustCredentials: "Credenciales",
      trustSince: founded && `Desde ${founded}, ${years ?? "0"} años`,
      trustStars: rating && `${rating} estrellas`,
      ledgerFacts: "Datos de la empresa",
      ledgerFounded: "Año de fundación",
      ledgerJobs: "Trabajos realizados",
      ledgerStaff: (staff: string) => `${staff} en plantilla`,
      ledgerAverageOf: reviewCount && `Promedio de ${reviewCount} reseñas`,
      ledgerAverage: "Calificación promedio",
      ledgerMemberOf: affiliations && `Miembro de ${affiliations}.`,
      ledgerFamilyOwned: years && `Empresa familiar desde hace ${years} años.`,

      ctaEmergencyTitle: "Es una emergencia",
      ctaWaitTitle: "Puede esperar un par de días",

      servicesTitle: "Lo que reparamos",
      servicesIndexTitle: "Servicios",
      servicesSeeAll: "Ver todos los servicios",
      priceFrom: (price: string) => `Desde ${price}`,
      priceStartingAt: "Desde",
      freeEstimate: "Presupuesto gratis",
      serviceSigns: "Señales de que lo necesita",
      serviceRelated: "Servicios relacionados",
      serviceAvailable247: "Disponible 24/7",
      serviceBook: "Reservar este servicio",
      servicePhotoBrief: (title: string) => `${title} en curso`,

      areasIntro:
        "¿No ve su localidad? Llámenos. Si podemos llegar en menos de una hora, vamos.",
      areasMapTitle: `Mapa de la zona de servicio de ${name}`,
      zipCodesCovered: (zips: string) => `Códigos postales cubiertos: ${zips}`,

      contactCallOrText: "Llame o escriba",
      contactSendText: "Enviar un mensaje",
      contactHours: "Horario de atención",
      contactShop: "Taller",
      contactMapTitle: `Mapa para llegar a ${name}`,

      specialsTitle: "Ofertas actuales",
      specialsIntro: "Mencione la oferta al llamar o reservar. Una por visita.",
      specialsExpires: (date: string) => `Vence el ${date}`,
      specialsClaim: "Aprovechar por teléfono",

      faqTitle: "Preguntas frecuentes",
      faqAll: "Todas las preguntas",
      financingAsk: "Pregunte por el financiamiento",
      guaranteesTitle: "Nuestras promesas, por escrito",
      membershipCancel: "Cancele cuando quiera.",
      membershipJoin: membershipName && `Únase a ${membershipName}`,
      processTitle: "Cómo funciona una visita",
      teamTitle: "Las personas con quienes hablará",
      teamPortrait: (memberName: string) => `Retrato de ${memberName}`,
      teamSince: (role: string, year: string) => `${role}, desde ${year}`,

      reviewsGridTitle: "Lo que dicen los vecinos",
      reviewsSpotlightTitle: "Calificados por las personas a quienes servimos",
      reviewsReadMore: "Leer más reseñas",
      reviewsReadOn: `Léalas en ${reviewSource ?? "Google"}`,
      reviewDate: (date: string, source: string) => `${date} en ${source}`,

      formName: "Nombre completo",
      formPhone: "Teléfono",
      formEmail: "Correo electrónico",
      formAddress: "Dirección",
      formZip: "Código postal",
      formService: "¿Qué necesita?",
      formSomethingElse: "Otra cosa",
      formDate: "Fecha preferida",
      formWindow: "Horario",
      formWindowAny: "Cualquier hora",
      formWindowMorning: "Mañana (8–12)",
      formWindowAfternoon: "Tarde (12–4)",
      formWindowEvening: "Noche (4–7)",
      formDetails: "Cuéntenos qué pasa",
      formSmsConsent:
        "Envíenme por mensaje los avisos de la cita y la hora de llegada del técnico.",
      formCallback: `Le devolvemos la llamada en menos de 15 minutos en horario de atención. En una emergencia, llame al ${phone}.`,
      formEmailSubject: `Nueva solicitud de servicio – sitio web de ${name}`,
      formEmailFrom: `Sitio web de ${name}`,
    },
  };
}
