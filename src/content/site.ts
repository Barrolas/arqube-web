export type TileId =
  | "estudio"
  | "ia"
  | "automatizacion"
  | "sitios"
  | "marca"
  | "software"
  | "creatividad"
  | "contacto";

export type ChapterDemo = "whatsapp" | "form" | "chat" | "perimeter";

export type ChapterLink = {
  href: string;
  label: string;
  external?: boolean;
};

export type ChapterSection = {
  kicker: string;
  title: string;
  body: string;
  /** Ancla para el índice del capítulo. */
  id?: string;
  /** Demo que se muestra bajo la sección. */
  demo?: ChapterDemo;
  links?: ChapterLink[];
};

export type PortfolioDemo = {
  name: string;
  kicker: string;
  summary: string;
  href: string;
};

export type ChapterIndexItem = {
  /** id de la sección o del bloque de arquitectura al que lleva. */
  target: string;
  name: string;
  benefit: string;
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
  /** Índice resumen que se muestra antes de las secciones. */
  productIndex?: {
    kicker: string;
    items: ChapterIndexItem[];
  };
  sections: ChapterSection[];
  /** Bloque de arquitectura que cierra el capítulo. */
  architecture?: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
  };
};

export const site = {
  name: "Arqube",
  tagline: "IA, software y diseño para pymes.",
  email: "hola@arqube.com",
  location: "Chile",
};

export const nexoAquaDemoUrl = "https://barrolas.github.io/arqube-demo-piscinas/";
export const andenDemoUrl = "https://barrolas.github.io/arqube-demo-ecommerce/";

export const portfolioDemos: PortfolioDemo[] = [
  {
    name: "Andén",
    kicker: "E-commerce",
    summary:
      "Tienda para recorrer el catálogo, armar el pedido y completar la compra.",
    href: andenDemoUrl,
  },
  {
    name: "NexoAqua",
    kicker: "Operación",
    summary:
      "Sistema para coordinar visitas, rutas, bitácora e informe de cada piscina.",
    href: nexoAquaDemoUrl,
  },
];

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
        body: "Trabajamos con negocios que necesitan operar mejor, verse claros y crecer sin armar un área interna para cada herramienta. Te acompañamos en cada solución, desde la idea hasta la puesta en marcha.",
      },
      {
        kicker: "Qué hacemos",
        title: "IA, automatización, sitios, marca y software.",
        body: "Juntamos soluciones técnicas y creativas en un mismo criterio. Un chatbot, un sitio o una identidad no se piensan por separado si el negocio necesita que trabajen juntos.",
      },
      {
        kicker: "Cómo trabajamos",
        title: "Diagnóstico, implementación y mantención.",
        body: "Partimos por entender procesos y presencia digital, construimos lo acordado y dejamos una base para acompañar después. La seguridad va integrada desde el inicio de cada entrega.",
      },
      {
        kicker: "Pilares",
        title: "Inteligencia, ingeniería, confianza y creatividad.",
        body: "Diseñamos cada solución con la seguridad desde el inicio: cuidamos tus datos, el alcance de cada acceso y el traspaso.",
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
    productIndex: {
      kicker: "Lo que hacemos con IA",
      items: [
        {
          target: "chatbots",
          name: "Chatbots",
          benefit: "Atienden a tus clientes y resuelven las consultas frecuentes.",
        },
        {
          target: "generacion",
          name: "Generación",
          benefit: "Borradores de fichas, catálogos y textos listos para que los revises.",
        },
        {
          target: "datos-propios",
          name: "Datos propios",
          benefit: "Conversa con la información de tu pyme y recibe respuestas con su fuente.",
        },
        {
          target: "seguridad",
          name: "Seguridad",
          benefit: "Tu información se trabaja segura, dentro del perímetro de la nube.",
        },
        {
          target: "rag",
          name: "RAG",
          benefit: "Respuestas apoyadas en tus documentos y registros.",
        },
        {
          target: "asistentes",
          name: "Asistentes",
          benefit: "Ayuda a tu equipo a buscar, redactar o seguir un proceso.",
        },
        {
          target: "geo",
          name: "GEO",
          benefit: "Tu contenido ordenado para que las respuestas de IA puedan citar tu marca.",
        },
        {
          target: "arquitectura",
          name: "Arquitectura",
          benefit: "Cómo tus datos llegan a una respuesta citada, con seguridad desde el inicio.",
        },
      ],
    },
    sections: [
      {
        id: "chatbots",
        demo: "whatsapp",
        kicker: "Chatbots",
        title: "Una conversación útil, no un contestador.",
        body: "Diseñamos flujos para preguntas frecuentes, derivación y captura de contexto. El bot resuelve lo repetible y deja lo delicado en manos de una persona. En la demo de abajo puedes ver un WhatsApp de atención en acción: menú, pedido y cierre.",
      },
      {
        id: "generacion",
        demo: "form",
        kicker: "Generación",
        title: "Borradores para fichas, catálogos y formularios.",
        body: "Además de conversar, la IA puede redactar a partir de la ficha o de un prompt. En la demo un cursor de ejemplo escribe la instrucción, pulsa Generar con IA y aparece título y descripción según el producto. El equipo revisa el borrador antes de publicar. Sirve para catálogos, fichas, textos de sitio y piezas internas.",
      },
      {
        id: "datos-propios",
        demo: "chat",
        kicker: "Datos propios",
        title: "Conversar con la información de tu pyme.",
        body: "Armamos la base para preguntarle a tus datos: datalakes o repositorios ordenados, una capa medallion que pasa el dato de bronce crudo a plata limpio y oro listo para el negocio, capas semánticas que traducen tablas a conceptos, y conectores a lo que ya usas. Así el chat y la generación hablan de stock, pedidos o clientes con el mismo lenguaje del equipo. En la demo de abajo puedes ver cómo consulta datos de ejemplo y cita la fuente.",
      },
      {
        id: "seguridad",
        demo: "perimeter",
        kicker: "Seguridad",
        title: "La información se queda en el perímetro de la nube.",
        body: "Estas soluciones se aplican dentro de entornos cloud perimetrizados. El datalake, la capa medallion, RAG, el chat y la generación trabajan sobre tu información dentro de ese perímetro. Diseñamos la seguridad desde el inicio: acceso definido, alcance de la solución y traspaso de datos. La animación de abajo muestra ese límite: el trabajo ocurre dentro y la información se queda ahí.",
      },
      {
        id: "rag",
        kicker: "RAG",
        title: "Respuestas apoyadas en tu data, no en ocurrencias.",
        body: "Usamos RAG para recuperar fragmentos de tus documentos y registros antes de responder. El modelo se apoya en esa evidencia y puede citar la fuente. Eso reduce alucinaciones: si el dato no está en tu información, el asistente lo dice en vez de inventarlo.",
      },
      {
        id: "asistentes",
        kicker: "Asistentes",
        title: "Ayuda dentro del trabajo diario.",
        body: "Además del chat externo, armamos asistentes internos: buscar un procedimiento, redactar un borrador o guiar un proceso, siempre con límites claros y con la misma disciplina de fuentes.",
      },
      {
        id: "geo",
        kicker: "GEO",
        title: "Que la marca se pueda citar.",
        body: "Ordenamos el contenido de tu pyme para que las respuestas de IA puedan reconocer y citar tu marca.",
      },
    ],
    architecture: {
      id: "arquitectura",
      kicker: "Arquitectura",
      title: "Así llegan tus datos a una respuesta citada.",
      intro:
        "Aquí te mostramos cómo funciona por dentro: tus fuentes se ordenan, se preparan y se convierten en respuestas con su fuente, con tu información segura dentro del perímetro de la nube desde el inicio.",
    },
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
        title: "Cobra en línea.",
        body: "Integramos pagos en línea con Transbank/Webpay y Mercado Pago en tu sitio o e-commerce. Los dejamos configurados de forma segura y probados antes de salir a producción.",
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
    productIndex: {
      kicker: "En este capítulo",
      items: [
        {
          target: "soluciones",
          name: "Soluciones",
          benefit: "Una tienda y un sistema de operación, listos para recorrer.",
        },
        {
          target: "sitio-corporativo",
          name: "Sitio corporativo",
          benefit: "Una web que explica la oferta y deja un siguiente paso claro.",
        },
        {
          target: "ecommerce",
          name: "E-commerce",
          benefit: "Catálogo, ficha y compra con pagos en línea.",
        },
        {
          target: "experiencia",
          name: "Experiencia",
          benefit: "Scroll, hover y transiciones que orientan el recorrido.",
        },
        {
          target: "tu-tienda",
          name: "Tu tienda",
          benefit: "Un e-commerce a la medida de tus productos y tu marca.",
        },
      ],
    },
    sections: [
      {
        id: "sitio-corporativo",
        kicker: "Sitio corporativo",
        title: "Una web que explica y orienta.",
        body: "Diseñamos sitios para pymes que necesitan presentar oferta, generar confianza y dejar un siguiente paso claro. El contenido y la navegación trabajan juntos.",
      },
      {
        id: "ecommerce",
        kicker: "E-commerce",
        title: "Vender con un flujo entendible.",
        body: "Armamos el catálogo, las fichas de producto y el proceso de compra, con pagos en línea integrados, para que tus clientes compren de forma simple y segura.",
      },
      {
        id: "experiencia",
        kicker: "Experiencia",
        title: "Cada interacción tiene un motivo.",
        body: "Usamos scroll, hover y transiciones para orientar. El movimiento explica la estructura; no compite con el mensaje.",
      },
      {
        id: "tu-tienda",
        kicker: "Tu tienda",
        title: "Una tienda online lista para vender.",
        body: "Diseñamos tu e-commerce a la medida de tus productos y de tu marca, con un recorrido de compra claro desde el catálogo hasta el pago.",
      },
      {
        id: "soluciones",
        kicker: "Soluciones",
        title: "Una tienda para vender. Un sistema para operar.",
        body: "Cada ficha muestra el recorrido de la solución. Ábrela para revisarla e interactuar.",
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
        body: "Dejamos bases reutilizables para que una pyme cree materiales nuevos sin perder carácter. Así cada pieza nueva mantiene el carácter de tu marca.",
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
        body: "Desarrollamos piezas gráficas y digitales con composición, ritmo y consistencia. Cada pieza sigue el estilo de tu marca para que se reconozca como tuya.",
      },
      {
        kicker: "Campañas",
        title: "Decir menos, decirlo mejor.",
        body: "Acompañamos tus lanzamientos y contenidos con un tono cercano y preciso, pensado para tu público.",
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
