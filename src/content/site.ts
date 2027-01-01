export type TileId =
  | "estudio"
  | "ia"
  | "automatizacion"
  | "sitios"
  | "marca"
  | "software"
  | "creatividad"
  | "contacto";

export type ChapterSection = {
  kicker: string;
  title: string;
  body: string;
};

export type Chapter = {
  slug: TileId;
  index: string;
  title: string;
  navLabel: string;
  eyebrow: string;
  summary: string;
  tone: "light" | "dark";
  accent: string;
  onAccent: string;
  sections: ChapterSection[];
};

export const site = {
  name: "Arqube",
  tagline: "IA, software y diseño para pymes.",
  email: "hola@arqube.com",
  location: "Chile",
};

export const chapters: Chapter[] = [
  {
    slug: "estudio",
    index: "01",
    title: "Estudio",
    navLabel: "Estudio",
    eyebrow: "Quiénes somos",
    summary:
      "Somos un estudio creativo-tecnológico para pymes. Entendemos el problema, diseñamos, construimos y acompañamos.",
    tone: "dark",
    accent: "#243044",
    onAccent: "#c9d7ea",
    sections: [
      {
        kicker: "Para quién",
        title: "Pymes, microempresas y startups.",
        body: "Trabajamos con negocios que necesitan operar mejor, verse claros y crecer sin armar un área interna para cada herramienta. El público no es una casilla del menú: atraviesa todo el estudio.",
      },
      {
        kicker: "Qué hacemos",
        title: "IA, automatización, sitios, marca y software.",
        body: "Juntamos soluciones técnicas y creativas en un mismo criterio. Un chatbot, un sitio o una identidad no se piensan por separado si el negocio necesita que trabajen juntos.",
      },
      {
        kicker: "Cómo trabajamos",
        title: "Diagnóstico, implementación y mantención.",
        body: "Partimos por entender procesos y presencia digital, construimos lo acordado y dejamos una base para acompañar después. La seguridad se revisa en cada entrega.",
      },
      {
        kicker: "Pilares",
        title: "Inteligencia, ingeniería, confianza y creatividad.",
        body: "La seguridad es sello de cada solución. En cada entrega definimos accesos, alcance y traspaso de datos, y dejamos la información cuidada dentro del entorno de trabajo.",
      },
    ],
  },
  {
    slug: "ia",
    index: "02",
    title: "IA",
    navLabel: "IA",
    eyebrow: "Asistencia y criterio",
    summary:
      "Chatbots con tus datos y generación de textos para fichas, catálogos y el trabajo diario.",
    tone: "light",
    accent: "#3dcfc4",
    onAccent: "#0b4a48",
    sections: [
      {
        kicker: "Chatbots",
        title: "Una conversación útil, no un contestador.",
        body: "Diseñamos flujos para preguntas frecuentes, derivación y captura de contexto. El bot resuelve lo repetible y deja lo delicado en manos de una persona. La demo de abajo simula un WhatsApp de atención: menú, pedido y cierre, sin recibir mensajes reales.",
      },
      {
        kicker: "Generación",
        title: "Borradores para fichas, catálogos y formularios.",
        body: "Además de conversar, la IA puede redactar a partir de la ficha o de un prompt. En la demo un cursor de ejemplo escribe la instrucción, pulsa Generar con IA y aparece título y descripción según el producto. El equipo revisa el borrador antes de publicar. Sirve para catálogos, fichas, textos de sitio y piezas internas.",
      },
      {
        kicker: "Datos propios",
        title: "Conversar con la información de tu pyme.",
        body: "Armamos la base para preguntarle a tus datos: datalakes o repositorios ordenados, una capa medallion que pasa el dato de bronce crudo a plata limpio y oro listo para el negocio, capas semánticas que traducen tablas a conceptos, y conectores a lo que ya usas. Así el chat y la generación hablan de stock, pedidos o clientes con el mismo lenguaje del equipo. La demo de abajo es una simulación: consulta datos ficticios y cita la fuente.",
      },
      {
        kicker: "Seguridad",
        title: "La información se queda en el perímetro de la nube.",
        body: "Estas soluciones se aplican dentro de entornos cloud perimetrizados. El datalake, la capa medallion, RAG, el chat y la generación trabajan sobre tu información dentro de ese perímetro. Nuestra seguridad llega hasta ahí: acceso definido, alcance de la solución y traspaso de datos. La animación de abajo muestra ese límite: el trabajo ocurre dentro y la información se queda ahí.",
      },
      {
        kicker: "RAG",
        title: "Respuestas apoyadas en tu data, no en ocurrencias.",
        body: "Usamos RAG para recuperar fragmentos de tus documentos y registros antes de responder. El modelo se apoya en esa evidencia y puede citar la fuente. Eso reduce alucinaciones: si el dato no está en tu información, el asistente lo dice en vez de inventarlo.",
      },
      {
        kicker: "Asistentes",
        title: "Ayuda dentro del trabajo diario.",
        body: "Además del chat externo, armamos asistentes internos: buscar un procedimiento, redactar un borrador o guiar un proceso, siempre con límites claros y con la misma disciplina de fuentes.",
      },
      {
        kicker: "GEO",
        title: "Que la marca se pueda citar.",
        body: "Evaluamos cómo ordenar contenido para que respuestas de IA reconozcan a la pyme. Esta línea sigue en evaluación y no se vende como resultado garantizado.",
      },
    ],
  },
  {
    slug: "automatizacion",
    index: "03",
    title: "Automatización",
    navLabel: "Automatización",
    eyebrow: "Menos trabajo repetido",
    summary:
      "Procesos, inventario e integraciones para que la operación no dependa de copiar y pegar.",
    tone: "light",
    accent: "#c6e04a",
    onAccent: "#2a4a12",
    sections: [
      {
        kicker: "Procesos",
        title: "Lo rutinario puede correr solo.",
        body: "Mapeamos formularios, avisos y pasos que hoy se hacen a mano. Automatizamos lo estable y dejamos excepciones visibles para el equipo.",
      },
      {
        kicker: "Inventario",
        title: "Saber qué hay, sin planillas sueltas.",
        body: "Ordenamos stock, movimientos y alertas para negocios que venden o producen. El objetivo es una fuente clara, no un sistema más para mantener.",
      },
      {
        kicker: "Integraciones",
        title: "Las herramientas tienen que hablarse.",
        body: "Conectamos formularios, datos y servicios que la pyme ya usa. Cada integración entra con un alcance concreto y un responsable del dato.",
      },
      {
        kicker: "Pagos",
        title: "Cobrar en línea, cuando esté validado.",
        body: "Transbank/Webpay y Mercado Pago están por investigar. No prometemos un medio de pago hasta revisar requisitos, costos y seguridad.",
      },
    ],
  },
  {
    slug: "sitios",
    index: "04",
    title: "Sitios",
    navLabel: "Sitios",
    eyebrow: "Presencia y recorrido",
    summary:
      "Sitios y e-commerce pensados para recorrerse, entenderse y convertirse en una conversación.",
    tone: "light",
    accent: "#f05a28",
    onAccent: "#4a1208",
    sections: [
      {
        kicker: "Sitio corporativo",
        title: "Una web que explica y orienta.",
        body: "Diseñamos sitios para pymes que necesitan presentar oferta, generar confianza y dejar un siguiente paso claro. El contenido y la navegación trabajan juntos.",
      },
      {
        kicker: "E-commerce",
        title: "Vender con un flujo entendible.",
        body: "Armamos catálogo, ficha y compra con datos ficticios mientras no haya un caso real. El pago en ambiente de pruebas queda para la demo.",
      },
      {
        kicker: "Experiencia",
        title: "Cada interacción tiene un motivo.",
        body: "Usamos scroll, hover y transiciones para orientar. El movimiento explica la estructura; no compite con el mensaje.",
      },
      {
        kicker: "Demo",
        title: "El e-commerce de prueba viene después.",
        body: "Este capítulo deja el servicio listo. La demo navegable se incorpora cuando exista, sin inventar un cliente.",
      },
    ],
  },
  {
    slug: "marca",
    index: "05",
    title: "Marca",
    navLabel: "Marca",
    eyebrow: "Identidad y voz",
    summary:
      "Cómo se ve y se lee la empresa: identidad, voz y un sistema visual que se puede usar.",
    tone: "light",
    accent: "#f2c14e",
    onAccent: "#5a3b08",
    sections: [
      {
        kicker: "Identidad",
        title: "Una marca reconocible en cualquier soporte.",
        body: "Definimos nombre visual, color, tipografía y reglas básicas. La identidad tiene que servir al equipo, no quedarse en un tablero.",
      },
      {
        kicker: "Voz",
        title: "Cómo habla la marca también diseña.",
        body: "Acompañamos el sistema con criterios de lenguaje: qué se dice, qué se omite y cómo suena en el sitio, una propuesta o un mensaje.",
      },
      {
        kicker: "Sistema visual",
        title: "Piezas que se pueden repetir.",
        body: "Dejamos bases reutilizables para que una pyme cree materiales nuevos sin perder carácter. Marca no reemplaza a Creatividad: ordena el sistema.",
      },
      {
        kicker: "Aplicación",
        title: "Del criterio a la vida real.",
        body: "Llevamos la identidad a sitio, presentaciones y piezas comerciales. Una marca útil se reconoce aunque cambie el formato.",
      },
    ],
  },
  {
    slug: "software",
    index: "06",
    title: "Software",
    navLabel: "Software",
    eyebrow: "Herramientas a medida",
    summary:
      "Apps, paneles y sistemas internos con una base técnica clara y un traspaso posible.",
    tone: "light",
    accent: "#ff8a2a",
    onAccent: "#5a2a08",
    sections: [
      {
        kicker: "Apps y paneles",
        title: "Software que se entiende desde el primer uso.",
        body: "Diseñamos y desarrollamos aplicaciones web, paneles y flujos internos. La interfaz y la lógica se piensan juntas.",
      },
      {
        kicker: "Sistemas internos",
        title: "Una herramienta para el día a día.",
        body: "Cuando la planilla ya no alcanza, armamos un sistema acotado: roles, estados y datos que el equipo pueda mantener.",
      },
      {
        kicker: "Arquitectura",
        title: "Una base que aguante el crecimiento.",
        body: "Elegimos estructuras claras y un código que otro equipo pueda seguir. La velocidad inicial no puede hipotecar el sistema.",
      },
      {
        kicker: "Traspaso",
        title: "La entrega incluye cómo seguir.",
        body: "Dejamos documentación breve, accesos ordenados y una revisión de seguridad acorde al alcance. El acompañamiento posterior se acuerda aparte.",
      },
    ],
  },
  {
    slug: "creatividad",
    index: "07",
    title: "Creatividad",
    navLabel: "Creatividad",
    eyebrow: "Diseño aplicado",
    summary:
      "Soluciones creativas: piezas, campañas e interfaces que le dan forma a lo que la pyme necesita mostrar.",
    tone: "dark",
    accent: "#c9b0f0",
    onAccent: "#4a2460",
    sections: [
      {
        kicker: "Soluciones creativas",
        title: "Una idea que se puede construir.",
        body: "Buscamos un concepto capaz de vivir en un sitio, una pieza o una interfaz. Si solo funciona en un mockup, todavía no está listo.",
      },
      {
        kicker: "Diseño",
        title: "Claridad para quien usa, carácter para quien mira.",
        body: "Organizamos información, acciones y contenido. El diseño no decora el producto: lo hace usable y reconocible.",
      },
      {
        kicker: "Piezas",
        title: "Del concepto a la ejecución.",
        body: "Desarrollamos piezas gráficas y digitales con composición, ritmo y consistencia. Creatividad cubre la pieza; Marca cubre el sistema.",
      },
      {
        kicker: "Campañas",
        title: "Decir menos, decirlo mejor.",
        body: "Acompañamos lanzamientos y contenidos con un tono cercano y preciso. No inventamos casos ni resultados de clientes.",
      },
    ],
  },
  {
    slug: "contacto",
    index: "08",
    title: "Contacto",
    navLabel: "Contacto",
    eyebrow: "Hablemos",
    summary:
      "Cuéntanos qué quieres construir. Respondemos con una conversación concreta.",
    tone: "dark",
    accent: "#8b2458",
    onAccent: "#ffb7c5",
    sections: [
      {
        kicker: "Proyecto",
        title: "IA, sitio, software, marca o una mezcla.",
        body: "Trabajamos encargos puntuales y acompañamientos más largos. Si el alcance todavía no está claro, empezamos por ordenar el problema.",
      },
      {
        kicker: "Conversación",
        title: "Un primer mensaje basta.",
        body: "Escríbenos con el contexto, el plazo y lo que ya existe. Con eso podemos proponerte un siguiente paso realista.",
      },
      {
        kicker: "Estudio",
        title: "Arqube",
        body: "IA, software y diseño para pymes. Chile.",
      },
    ],
  },
];

export const chapterBySlug = Object.fromEntries(
  chapters.map((chapter) => [chapter.slug, chapter]),
) as Record<TileId, Chapter>;

export function isTileId(value: string): value is TileId {
  return value in chapterBySlug;
}
