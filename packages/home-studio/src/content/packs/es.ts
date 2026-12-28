import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Spanish wording, for the company in the given locale. Written in the studio's voice ("nosotros"). */
export async function es(locale: string): Promise<LocalePack> {
  const { name, city, email, duration } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "Servicios",
        useCases: "Casos de uso",
        guides: "Guías",
        about: "Nosotros",
        faq: "Preguntas",
        contact: "Contacto",
        book: "Agendar llamada",
        home: "Inicio",
        works: "Proyectos",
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
    startProject: "Empezar un proyecto",
    bookCall: "Agendar una llamada",
    switchToDark: "Cambiar a modo oscuro",
    switchToLight: "Cambiar a modo claro",
    readMore: "Leer más",
    photoPlaceholder: "Captura:",
    stars: "{score} de 5 estrellas",
    hero: {
      title:
        "Sitios web y herramientas que ayudan a crecer a los pequeños negocios.",
      intro: city
        ? `${name} es un estudio pequeño en ${city}. Diseñamos sitios web, montamos tiendas en línea y reservas, y te ayudamos a que te encuentren, en lenguaje claro y a un precio justo.`
        : `${name} es un estudio pequeño. Diseñamos sitios web, montamos tiendas en línea y reservas, y te ayudamos a que te encuentren, en lenguaje claro y a un precio justo.`,
      servicesLabel: "Lo que hacemos",
    },
    services: {
      title: "Lo que hacemos",
      intro:
        "Pocas cosas, bien hechas. Cada proyecto empieza con una conversación sobre tu negocio, no con una plantilla.",
      seeAll: "Todos los servicios",
      price: "Inversión",
      timeline: "Plazo",
      detail: {
        deliverables: "Qué recibes",
        related: "Otros servicios",
        askTitle: "¿Es lo que necesitas?",
        askBody:
          "Cuéntanos un poco sobre tu negocio y te diremos con honestidad si este es el mejor punto de partida.",
      },
    },
    useCases: {
      title: "Hecho para negocios como el tuyo",
      intro:
        "Ya hemos resuelto estos problemas, así que no pagas para que aprendamos en tu proyecto.",
      seeAll: "Todos los casos de uso",
      detail: {
        features: "Qué configuramos",
        service: "Parte de",
        askTitle: "¿Se parece a tu negocio?",
        askBody:
          "Agenda una llamada y cuéntanos cómo trabajas hoy. Te proponemos qué se puede simplificar.",
      },
    },
    guides: {
      title: "Guías para nuestros clientes",
      intro:
        "Notas claras, paso a paso, para lo que todo dueño de negocio acaba haciendo en línea. Gratis, trabajes con nosotros o no.",
      seeAll: "Todas las guías",
      updated: "Actualizada",
      detail: {
        more: "Más guías",
        askTitle: "¿Prefieres que lo hagamos nosotros?",
        askBody: "Lo hacemos para nuestros clientes como parte de {service}.",
        askBodyNoService:
          "Lo hacemos para nuestros clientes cada semana. Cuéntanos qué necesitas.",
      },
    },
    works: {
      title: "Proyectos seleccionados",
      intro:
        "Algunos proyectos recientes para negocios locales: qué necesitaban, qué construimos y cómo resultó.",
      seeAll: "Todos los proyectos",
      readStory: "Leer el proyecto",
      serviceTitle: "Proyectos como este",
      play: "Reproducir video",
    },
    blog: {
      title: "Notas del estudio",
      intro:
        "Lo que estamos construyendo, lo que hemos aprendido y alguna que otra opinión, escrito por quienes hacen el trabajo.",
      seeAll: "Todas las entradas",
      readMore: "Leer la entrada",
      by: "Por {author}",
      more: "Más notas del estudio",
    },
    process: {
      title: "Cómo trabajamos",
      intro:
        "Pasos claros, un precio cerrado y una persona a la que siempre puedes llamar.",
      steps: [
        {
          title: "Hablamos",
          body: "Una llamada corta sobre tu negocio, tus clientes y lo que no está funcionando.",
        },
        {
          title: "Planeamos",
          body: "Una propuesta por escrito con alcance, precio y plazo. Sin sorpresas después.",
        },
        {
          title: "Construimos",
          body: "Diseñamos y construimos a la vista, con una versión de prueba que puedes revisar cada semana.",
        },
        {
          title: "Lanzamos y acompañamos",
          body: "Publicamos juntos, te enseñamos a manejarlo y seguimos disponibles después.",
        },
      ],
    },
    principles: {
      title: "En qué creemos",
      intro: "",
    },
    clients: {
      title: "Confían en nosotros",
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
      affiliations: "Miembros de",
      insurance: "Seguro",
      bonded: "Con fianza",
      license: "Licencia",
      guarantees: "Nuestros compromisos",
    },
    contactLinks: {
      title: "O escríbenos directamente",
      call: "Llamar",
      text: "SMS",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Correo",
      whatsappMessage: `Hola, ${name}. Me gustaría hablar de un proyecto.`,
    },
    cta: {
      band: {
        title: "¿Tienes un proyecto en mente?",
        intro:
          "Cuéntanos dónde estás y adónde quieres llegar. Respondemos en un día hábil.",
      },
      split: {
        title: "Dos formas de empezar",
        enquireTitle: "Escríbenos",
        enquireBody:
          "Envíanos unas líneas sobre tu negocio y lo que necesitas. Respondemos en un día hábil.",
        bookTitle: "Hablemos",
        bookBody: duration
          ? `Elige un horario para una llamada gratuita. Dura ${duration} y no hace falta preparar nada.`
          : "Elige un horario para una llamada gratuita. No hace falta preparar nada.",
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      all: "Todas las preguntas",
    },
    contact: {
      formTitle: "Cuéntanos sobre tu proyecto",
      formIntro:
        "Con unas líneas basta. Leemos cada mensaje y respondemos en un día hábil.",
      emailTitle: "Correo",
      phoneTitle: "Teléfono",
      studioTitle: "Estudio",
      hoursTitle: "Horario",
      bookTitle: "¿Prefieres hablar?",
      bookBody: duration
        ? `Agenda una llamada gratuita cuando te venga bien. Dura ${duration}.`
        : "Agenda una llamada gratuita cuando te venga bien.",
    },
    book: {
      expectTitle: "Qué esperar",
      expect: [
        {
          title: "Una conversación real",
          body: "Hablarás con quien trabajaría en tu proyecto, no con un vendedor.",
        },
        {
          title: "Consejo honesto",
          body: "Si una opción más simple o más barata te conviene, incluso hacerlo tú mismo, te lo diremos.",
        },
        {
          title: "Un siguiente paso claro",
          body: "Si encajamos, te enviamos una propuesta por escrito en pocos días.",
        },
      ],
      duration: "Duración",
      chooseBody:
        "Nuestro calendario se abre en otra pestaña. Elige cualquier horario libre y recibirás una invitación con un enlace de video.",
      choose: "Elegir un horario",
      schedulerTitle: `Agendar una llamada con ${name}`,
      noScheduler: `Escribe a ${email} con algunos horarios que te vengan bien y te enviaremos una invitación.`,
    },
    footer: {
      statement: "Construyamos algo útil.",
      studio: "Estudio",
      pages: "Páginas",
      guides: "Guías",
      social: "En otros sitios",
      privacy: "Privacidad",
    },
    form: {
      name: "Tu nombre",
      email: "Correo",
      company: "Nombre del negocio",
      website: "Sitio web actual, si tienes",
      service: "¿Qué necesitas?",
      notSure: "Aún no lo sé",
      budget: "Presupuesto",
      timeline: "Plazo",
      message: "Cuéntanos sobre tu negocio y el proyecto",
      submit: "Enviar consulta",
      reply:
        "Respondemos en un día hábil. Tus datos solo se usan para responderte.",
      notification: {
        subject: `Nueva consulta desde el sitio de ${name}`,
        from: `Sitio de ${name}`,
      },
    },
  };
}
