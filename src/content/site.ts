export type TileId =
  | "estudio"
  | "creatividad"
  | "marca"
  | "diseno"
  | "digital"
  | "software"
  | "motion"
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
  tagline: "Soluciones creativas, digitales y de software.",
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
      "Arqube diseña y construye experiencias donde la idea, la interfaz y el sistema trabajan juntos.",
    tone: "dark",
    accent: "#243044",
    onAccent: "#c9d7ea",
    sections: [
      {
        kicker: "Enfoque",
        title: "Una sola mesa para crear y construir.",
        body: "Juntamos dirección creativa, diseño digital y desarrollo de software para que un proyecto no se parta entre proveedores. La estrategia, la pieza visual y el producto salen del mismo criterio.",
      },
      {
        kicker: "Método",
        title: "Primero el problema, después la forma.",
        body: "Cada encargo empieza por entender qué tiene que ocurrir: una marca que se reconozca, un sitio que se recorra, un sistema que se use todos los días. La estética llega cuando esa función ya está clara.",
      },
      {
        kicker: "Oficio",
        title: "Los detalles hacen el trabajo.",
        body: "Cuidamos ritmo, tipografía, movimiento y código con el mismo rigor. Un sitio memorable se sostiene en decisiones pequeñas que se sienten, aunque no siempre se nombren.",
      },
    ],
  },
  {
    slug: "creatividad",
    index: "02",
    title: "Creatividad",
    navLabel: "Creatividad",
    eyebrow: "Ideas con forma",
    summary:
      "Conceptos, campañas y piezas que le dan voz a una marca sin perder claridad.",
    tone: "light",
    accent: "#f2c14e",
    onAccent: "#5a3b08",
    sections: [
      {
        kicker: "Dirección",
        title: "Una idea capaz de sostener un sistema.",
        body: "Buscamos un concepto que pueda vivir en un sitio, una presentación, una pieza social o un producto. Si solo funciona en un mockup, todavía no está listo.",
      },
      {
        kicker: "Narrativa",
        title: "Decir menos, decirlo mejor.",
        body: "Escribimos y componemos para que el mensaje se entienda rápido y se recuerde. El tono puede ser cercano, preciso o audaz, siempre alineado con la marca.",
      },
      {
        kicker: "Piezas",
        title: "Del concepto a la ejecución.",
        body: "Desarrollamos campañas, lanzamientos y contenidos con una mirada de estudio: composición, ritmo visual y consistencia en cada formato.",
      },
    ],
  },
  {
    slug: "marca",
    index: "03",
    title: "Marca",
    navLabel: "Marca",
    eyebrow: "Identidad",
    summary:
      "Sistemas visuales que ordenan cómo se ve, se lee y se siente una empresa.",
    tone: "light",
    accent: "#3dcfc4",
    onAccent: "#0b4a48",
    sections: [
      {
        kicker: "Sistema",
        title: "Una identidad que se puede usar.",
        body: "Definimos logo, color, tipografía, iconografía y reglas de aplicación. El objetivo es que el equipo pueda crear piezas nuevas sin perder el carácter de la marca.",
      },
      {
        kicker: "Voz",
        title: "Cómo habla la marca también diseña.",
        body: "Acompañamos la identidad con criterios de lenguaje: qué se dice, qué se omite y cómo suena en cada punto de contacto.",
      },
      {
        kicker: "Aplicación",
        title: "Del manual a la vida real.",
        body: "Llevamos el sistema a sitios, presentaciones, producto y piezas comerciales. Una marca útil se reconoce incluso cuando cambia el formato.",
      },
    ],
  },
  {
    slug: "diseno",
    index: "04",
    title: "Diseño",
    navLabel: "Diseño",
    eyebrow: "Interfaz y composición",
    summary:
      "Diseñamos interfaces, sitios y piezas digitales con jerarquía, ritmo y oficio.",
    tone: "light",
    accent: "#f05a28",
    onAccent: "#4a1208",
    sections: [
      {
        kicker: "Interfaz",
        title: "Claridad para quien usa, carácter para quien mira.",
        body: "Organizamos información, acciones y contenido para que cada pantalla se entienda. El diseño no decora el producto: lo hace usable.",
      },
      {
        kicker: "Tipografía",
        title: "La letra también es estructura.",
        body: "Trabajamos escala, peso y contraste para que títulos, textos y etiquetas tengan un rol preciso. Una buena jerarquía ahorra explicación.",
      },
      {
        kicker: "Sistema visual",
        title: "Componentes que se pueden repetir.",
        body: "Dejamos bases reutilizables: grillas, botones, tarjetas y estados. Así el sitio o el producto crece sin perder coherencia.",
      },
    ],
  },
  {
    slug: "digital",
    index: "05",
    title: "Digital",
    navLabel: "Digital",
    eyebrow: "Presencia y experiencia",
    summary:
      "Sitios, plataformas y experiencias digitales pensadas para recorrerse, no solo para verse.",
    tone: "light",
    accent: "#c6e04a",
    onAccent: "#2a4a12",
    sections: [
      {
        kicker: "Sitios",
        title: "Una web que cuenta y convierte.",
        body: "Diseñamos y desarrollamos sitios corporativos, de estudio y de producto. La navegación, el contenido y el movimiento trabajan para que la visita avance.",
      },
      {
        kicker: "Experiencia",
        title: "Cada interacción tiene un motivo.",
        body: "Usamos scroll, hover y transiciones para orientar, no para distraer. El movimiento explica la estructura del sitio.",
      },
      {
        kicker: "Contenido",
        title: "La plataforma tiene que poder crecer.",
        body: "Dejamos una arquitectura clara para sumar páginas, casos y servicios sin rehacer el sitio cada vez.",
      },
    ],
  },
  {
    slug: "software",
    index: "06",
    title: "Software",
    navLabel: "Software",
    eyebrow: "Producto y sistemas",
    summary:
      "Construimos herramientas, plataformas y software a medida con una base técnica sólida.",
    tone: "light",
    accent: "#ff8a2a",
    onAccent: "#5a2a08",
    sections: [
      {
        kicker: "Producto",
        title: "Software que se entiende desde el primer uso.",
        body: "Diseñamos y desarrollamos aplicaciones web, paneles y flujos internos. La interfaz y la lógica se piensan juntas.",
      },
      {
        kicker: "Arquitectura",
        title: "Una base que aguante el crecimiento.",
        body: "Elegimos estructuras claras, componentes reutilizables y un código que otro equipo pueda mantener. La velocidad inicial no puede hipotecar el sistema.",
      },
      {
        kicker: "Integración",
        title: "El software vive dentro de una operación.",
        body: "Conectamos formularios, datos, autenticación y servicios externos cuando el proyecto lo necesita, siempre con un alcance concreto.",
      },
    ],
  },
  {
    slug: "motion",
    index: "07",
    title: "Motion",
    navLabel: "Motion",
    eyebrow: "Tiempo y ritmo",
    summary:
      "Animación e interacción para que la marca y el producto se sientan vivos.",
    tone: "dark",
    accent: "#c9b0f0",
    onAccent: "#4a2460",
    sections: [
      {
        kicker: "Ritmo",
        title: "El movimiento también comunica.",
        body: "Definimos cómo entra, se desplaza y responde cada elemento. Una curva de aceleración cambia la percepción de peso, velocidad y cuidado.",
      },
      {
        kicker: "Interacción",
        title: "Invitar a probar, no solo a mirar.",
        body: "Diseñamos microinteracciones, transiciones de página y piezas animadas que hacen más clara la experiencia.",
      },
      {
        kicker: "Sistema",
        title: "Pocas reglas, aplicadas siempre.",
        body: "Duraciones, easings y estados se documentan para que el motion no dependa de una sola pieza heroica, sino de un lenguaje repetible.",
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
        title: "Marca, sitio, producto o las tres cosas.",
        body: "Trabajamos encargos puntuales y sistemas más largos. Si todavía no está definido el alcance, empezamos por ordenar el problema.",
      },
      {
        kicker: "Conversación",
        title: "Un primer mensaje basta.",
        body: "Escríbenos con el contexto, el plazo y lo que ya existe. Con eso podemos proponerte un siguiente paso realista.",
      },
      {
        kicker: "Estudio",
        title: "Arqube",
        body: "Soluciones creativas, digitales y de software. Chile.",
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
