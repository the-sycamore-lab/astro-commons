import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Spanish wording, for the company in the given locale. */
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
  } = await getCompanyFacts(locale);
  const onSource = reviewSource ? ` en ${reviewSource}` : "";
  return {
    nav: {
      links: {
        services: "Lo que arreglamos",
        specials: "Ofertas",
        serviceAreas: "Dónde trabajamos",
        reviews: "Opiniones",
        about: "Nuestra familia",
        faq: "Preguntas",
        contact: "Contacto",
        home: "Inicio",
        works: "Trabajos hechos",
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
    callPhone: `Llamar al ${phone}`,
    bookOnline: "Reserve una visita en línea",
    requestService: "Pida una visita",
    switchToDark: "Cambiar a modo oscuro",
    switchToLight: "Cambiar a modo claro",
    photoPlaceholder: "Foto:",
    starsLabel: "de 5 estrellas",
    ratedValue: `Calificación de ${rating}${onSource}`,
    header: {
      hours: "Abierto {days}, {time}",
      answeredBy: "Normalmente contesta {name}.",
      call: "Llámenos",
    },
    hero: {
      photo: {
        title: "Somos una familia que arregla cosas, y con gusto le ayudamos.",
        caption: "De izquierda a derecha: {names}",
        ratingWithCount: `Calificación de ${rating} de ${reviewCount} vecinos${onSource}`,
        photoAlt: `La familia de ${name} frente al taller`,
        photoBrief:
          "Toda la familia en la escalera de entrada, con ropa de trabajo, riendo un poco",
      },
      letter: {
        title: `Una nota de ${name}`,
        greeting: "Querido vecino:",
        body: [
          "Somos un pequeño negocio familiar. Cuando llama, contesta uno de nosotros, y uno de nosotros llega a su puerta.",
          "Le damos el precio antes de empezar, limpiamos antes de irnos y, si algo que arreglamos falla, volvemos.",
          "Gracias por pensar en nosotros. Con gusto le ayudamos.",
        ],
        signOff: "Con cariño,",
        photoAlt: `La familia de ${name}`,
        photoBrief: "Foto de la familia, recortada en cuadrado",
      },
    },
    credentials: {
      label: "Licencias y credenciales",
      since: founded ? `Negocio familiar desde ${founded}` : "Negocio familiar",
      reviewCount: "{count} reseñas",
      bonded: "Afianzados",
      promises: "Lo que prometemos",
    },
    family: {
      title: "Conozca a la familia",
      intro:
        "Somos pocos, así que nos llegará a conocer. Estas son las personas con quienes hablará y que llegarán a su puerta.",
      portrait: "Retrato de {name}",
      since: "Con nosotros desde {year}",
      askAbout: "Pregúntele por {topic}",
    },
    story: {
      title: "Cómo empezamos",
      milestones: "En el camino",
    },
    community: {
      title: "Cuando no estamos trabajando",
      intro: city
        ? `${city} nos ha tratado bien. Aquí nos encontrará fuera del trabajo.`
        : "Aquí nos encontrará fuera del trabajo.",
    },
    pricing: {
      title: "Lo que cuestan las cosas",
      intro:
        "Sin cargos sorpresa ni ventas de más. Estos son nuestros precios habituales, y siempre le diremos el total antes de empezar.",
    },
    promises: {
      title: "Lo que prometemos",
      intro:
        "En cada trabajo, venga quien venga de la familia. Si fallamos en una, díganos.",
    },
    services: {
      title: "En qué podemos ayudarle",
      listTitle: "Todo lo que hacemos",
      seeAll: "Ver todo lo que hacemos",
      priceFrom: "Normalmente desde",
      freeEstimate: "Presupuesto gratis",
      detail: {
        signs: "Puede que note",
        related: "Suele hacerse junto con",
        book: "Pregúntenos por esto",
        priceNote:
          "Le confirmamos el precio antes de empezar cualquier trabajo.",
        photoBrief: "en curso",
      },
    },
    works: {
      title: "Trabajos para nuestros vecinos",
      intro:
        "Algunos trabajos de estos últimos meses, con las fotos que tomamos ese día y lo que encontramos al llegar.",
      seeAll: "Ver todos nuestros trabajos",
      readStory: "Leer cómo fue",
      serviceTitle: "Trabajos parecidos que hemos hecho",
      areaTitle: "Trabajos que hemos hecho cerca",
      play: "Reproducir video",
    },
    blog: {
      title: "Consejos de nuestra familia",
      intro:
        "Lo que hemos aprendido arreglando las casas de nuestros vecinos, escrito para que a usted también le sirva.",
      seeAll: "Leer todos los consejos",
      readMore: "Leer el consejo completo",
      by: "Escrito por {author}",
      more: "Más consejos nuestros",
    },
    reviews: {
      leave: "Déjenos una reseña",
      notes: { title: "Notas de nuestros vecinos" },
      quote: { title: "Palabras amables de los vecinos" },
      summary: reviewCount
        ? `Promedio de ${rating} en ${reviewCount} reseñas${onSource}.`
        : `Promedio de ${rating}${onSource}.`,
      readMore: "Lea más de nuestros vecinos",
      readOn: `Léalas${onSource || " en línea"}`,
    },
    cta: {
      card: {
        title: "¿Algo no funciona bien?",
        body: "Llámenos y buscamos un horario que le convenga.",
        bodyWithName: "Llámenos. {name} buscará un horario que le convenga.",
      },
      band: {
        title: "Estamos aquí cerca.",
        body: "Llame y contestará alguien de la familia.",
      },
    },
    specials: {
      seeAll: "Ver las ofertas del mes",
      title: "Ofertas para vecinos",
      intro: "Mencione la oferta cuando llame. Una por visita.",
      expires: "Válida hasta",
      claim: "Llame para usarla",
      promo: "{amount} {title}.",
    },
    areas: {
      title: city ? `Alrededor de ${city}` : "Dónde trabajamos",
      intro:
        "¿No ve su pueblo? Llame de todos modos. Si podemos llegar, iremos.",
      mapTitle: `Mapa de la zona de ${name}`,
      postalCodesCovered: "Códigos postales que cubrimos:",
    },
    contact: {
      callOrText: "Llame o escriba",
      hours: "Cuándo abrimos",
      visit: "Visítenos",
      mapTitle: `Mapa a ${name}`,
    },
    faq: {
      title: "Preguntas que nos hacen",
      all: "Ver todas las preguntas",
    },
    contactLinks: {
      call: "Llámenos",
      text: "Envíenos un mensaje",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Escríbanos un correo",
      whatsappMessage:
        "¡Hola! Quisiera preguntar por una reparación en mi casa.",
    },
    footer: {
      thanks: years
        ? `Gracias por su confianza durante estos ${years} años.`
        : "Gracias por su visita.",
      aroundHere: "Dónde trabajamos",
      allAreas: "Todos los pueblos",
      findUs: "Encuéntrenos",
      rights: "Todos los derechos reservados.",
      privacy: "Privacidad",
      sitemap: "Mapa del sitio",
    },
    form: {
      name: "Su nombre",
      phone: "Teléfono",
      email: "Correo electrónico",
      address: "Dirección",
      postalCode: "Código postal",
      service: "¿En qué podemos ayudarle?",
      somethingElse: "Otra cosa",
      date: "Un día que le convenga",
      window: {
        label: "Hora del día",
        any: "Cualquier hora",
        morning: "Mañana (8–12)",
        afternoon: "Tarde (12–4)",
        evening: "Noche (4–7)",
      },
      details: "Cuéntenos qué pasa",
      smsConsent:
        "Envíenme un mensaje para confirmar la visita y avisar cuando vengan en camino.",
      callback: `Le devolvemos la llamada el mismo día en horario de oficina. Si es urgente, llame al ${phone}.`,
      notification: {
        subject: `Nueva solicitud de visita desde el sitio de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}
