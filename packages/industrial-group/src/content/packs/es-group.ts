import type { GroupPack } from "./group-pack";

/**
 * Spanish wording for what a group with several sites adds: the calls to
 * action, industries, locations, sales offices, history and equipment. Spread into the
 * locale's pack in ./es.ts.
 */
export function esGroupText(): GroupPack {
  return {
    cta: {
      salesDesk: {
        title: "Habla con la oficina de ventas de tu región",
        intro:
          "Cada región tiene su propio equipo de ventas, en su zona horaria y su idioma. Cuéntales la pieza y el volumen, y te cotizarán.",
      },
      correspondence: {
        title: "Escríbenos o llámanos",
        writeTitle: "Escríbenos",
        writeBody:
          "Envía los números de parte, los volúmenes y el país de entrega. La cotización llega en dos días hábiles.",
        callTitle: "Llámanos",
        callBody:
          "Para un programa en curso, una fecha de entrega o una duda sobre un plano.",
      },
    },
    industries: {
      title: "Industrias a las que atendemos",
      intro:
        "Los mercados a los que van nuestras piezas y lo que fabricamos para cada uno.",
      seeAll: "Todas las industrias",
      more: "{industry}: productos y casos prácticos",
      products: "Productos para esta industria",
      works: "Casos prácticos",
    },
    locations: {
      title: "Plantas y oficinas",
      intro:
        "Dónde fabricamos, almacenamos y vendemos, con lo que tiene cada sede y cómo llegar.",
      seeAll: "Todas las ubicaciones",
      site: "Sede",
      role: "Función",
      address: "Dirección",
      headcount: "Personal",
      certificates: "Certificados",
      coordinates: "Coordenadas",
      map: "{name} en el mapa",
      position: "{latitude}, {longitude}",
    },
    sales: {
      title: "Oficinas de ventas",
      intro:
        "Habla primero con el equipo de tu región: ellos manejan tus precios, inventario y fechas de entrega.",
      phone: "Teléfono",
      email: "Correo",
    },
    timeline: {
      title: "Nuestra historia",
      intro: "",
    },
    equipment: {
      title: "Líneas y máquinas",
      intro: "Lo que opera en nuestras plantas.",
    },
  };
}
