import "bootstrap-icons/font/bootstrap-icons.css";
import styles from "./RagDiagram.module.css";

const STEPS = [
  {
    id: "fuentes",
    icon: "folder2-open",
    label: "Fuentes",
    detail: "ERP, planillas, documentos",
    tone: "fuentes",
  },
  {
    id: "lago",
    icon: "hdd-stack",
    label: "Datalake",
    detail: "Datos ordenados y trazables",
    tone: "lago",
  },
  {
    id: "capa",
    icon: "diagram-3",
    label: "Capa semántica",
    detail: "Conceptos del negocio",
    tone: "capa",
  },
  {
    id: "rag",
    icon: "search",
    label: "RAG",
    detail: "Recupera evidencia",
    tone: "rag",
  },
  {
    id: "chat",
    icon: "chat-dots",
    label: "Chat",
    detail: "Respuesta con fuente",
    tone: "chat",
  },
] as const;

const MEDALLION = [
  {
    id: "bronce",
    icon: "database",
    label: "Bronce",
    detail: "Dato crudo, tal como llega de cada fuente.",
    tone: "bronce",
  },
  {
    id: "plata",
    icon: "funnel",
    label: "Plata",
    detail: "Limpio, cruzado y trazable entre sistemas.",
    tone: "plata",
  },
  {
    id: "oro",
    icon: "gem",
    label: "Oro",
    detail: "Listo para preguntar, reportar o generar.",
    tone: "oro",
  },
] as const;

const USES = [
  {
    id: "consultar",
    icon: "chat-dots",
    label: "Consultar",
    detail: "El chat responde con evidencia de tu información.",
  },
  {
    id: "generar",
    icon: "stars",
    label: "Generar",
    detail: "Fichas, descripciones y borradores para revisar.",
  },
] as const;

function BiIcon({ name }: { name: string }) {
  return <i className={`bi bi-${name} ${styles.glyph}`} aria-hidden="true" />;
}

export function RagDiagram() {
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        De tus datos a una respuesta citada
      </figcaption>
      <ol className={styles.flow}>
        {STEPS.map((step, index) => (
          <li
            key={step.id}
            className={`${styles.step} ${styles[step.tone]}`}
          >
            <span className={styles.index}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={styles.icon}>
              <BiIcon name={step.icon} />
            </span>
            <strong>{step.label}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>

      <div className={styles.layer}>
        <p className={styles.layerTitle}>
          Capa medallion · cómo se prepara el dato
        </p>
        <ol className={styles.medals}>
          {MEDALLION.map((item, index) => (
            <li
              key={item.id}
              className={`${styles.medal} ${styles[item.tone]}`}
            >
              <span className={styles.index}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.icon}>
                <BiIcon name={item.icon} />
              </span>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.layer}>
        <p className={styles.layerTitle}>Uso y explotación</p>
        <ul className={styles.uses}>
          {USES.map((item) => (
            <li key={item.id} className={styles.use}>
              <span className={styles.icon}>
                <BiIcon name={item.icon} />
              </span>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.layer}>
        <p className={styles.layerTitle}>Seguridad · perímetro cloud</p>
        <div className={styles.perimeter}>
          <span className={styles.icon}>
            <BiIcon name="shield-lock" />
          </span>
          <span className={styles.icon}>
            <BiIcon name="cloud-check" />
          </span>
          <strong>Entorno de nube delimitado</strong>
          <span>
            Estas soluciones se aplican dentro de entornos cloud
            perimetrizados. La información se mantiene segura y dentro del
            perímetro de la nube.
          </span>
        </div>
      </div>

      <p className={styles.note}>
        Las fuentes entran al datalake. La capa medallion ordena el dato:
        bronce crudo, plata limpio y oro listo para el negocio. La capa
        semántica traduce ese oro a conceptos; RAG recupera evidencia para el
        chat o para generar textos. Todo el recorrido corre dentro del
        perímetro cloud. Si no hay fuente, no inventa.
      </p>
    </figure>
  );
}
