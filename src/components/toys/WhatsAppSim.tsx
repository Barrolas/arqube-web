"use client";

import { useEffect, useRef, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Mark } from "@/components/brand/Mark";
import styles from "./WhatsAppSim.module.css";

type ChatMessage = {
  id: string;
  from: "bot" | "user";
  text: string;
  time: string;
  options?: string[];
  selected?: string;
};

type CursorState = {
  x: number;
  y: number;
  visible: boolean;
  clicking: boolean;
};

const MENU = [
  "Estado de mi pedido",
  "Horario y retiro",
  "Cambios y devoluciones",
];

const FOLLOW = [
  "Gracias, eso era todo",
  "Cambiar la dirección",
  "Hablar con una persona",
];

const STATIC_MESSAGES: ChatMessage[] = [
  {
    id: "greet",
    from: "bot",
    text: "Hola, soy el asistente de Tienda Norte. Elige una opción o escribe tu consulta.",
    time: "10:14",
  },
  {
    id: "pick-order",
    from: "user",
    text: "Estado de mi pedido",
    time: "10:14",
  },
  {
    id: "ask-id",
    from: "bot",
    text: "Claro. Escríbeme el número de pedido y te digo en qué va.",
    time: "10:15",
  },
  {
    id: "order-id",
    from: "user",
    text: "1058",
    time: "10:15",
  },
  {
    id: "order-status",
    from: "bot",
    text: "El pedido 1058 ya salió de bodega. Llega mañana entre 10:00 y 14:00, a Av. Providencia 1200.",
    time: "10:15",
  },
  {
    id: "thanks",
    from: "user",
    text: "Gracias, eso era todo",
    time: "10:16",
  },
  {
    id: "bye",
    from: "bot",
    text: "Perfecto. Si necesitas algo más, escríbeme por aquí.",
    time: "10:16",
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

function afterPaint() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

export function WhatsAppSim() {
  const reduced = usePrefersReducedMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [waiting, setWaiting] = useState(false);
  const [composer, setComposer] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [cursor, setCursor] = useState<CursorState>({
    x: 28,
    y: 120,
    visible: false,
    clicking: false,
  });

  useEffect(() => {
    const thread = threadRef.current;
    if (!thread) return;
    thread.scrollTop = thread.scrollHeight;
  }, [messages, waiting, composer, leaving]);

  useEffect(() => {
    if (reduced) {
      return;
    }

    let cancelled = false;
    let timer = 0;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    const typeInto = async (
      full: string,
      setter: (value: string) => void,
      delay: number,
    ) => {
      for (let index = 1; index <= full.length; index += 1) {
        if (cancelled) return;
        setter(full.slice(0, index));
        await wait(delay);
      }
    };

    const streamBot = async (
      id: string,
      full: string,
      time: string,
      options?: string[],
    ) => {
      setWaiting(true);
      await wait(760);
      if (cancelled) return;
      setWaiting(false);
      setMessages((current) => [
        ...current,
        { id, from: "bot", text: "", time, options: undefined },
      ]);
      await typeInto(
        full,
        (value) => {
          setMessages((current) =>
            current.map((message) =>
              message.id === id ? { ...message, text: value } : message,
            ),
          );
        },
        18,
      );
      if (cancelled || !options) return;
      setMessages((current) =>
        current.map((message) =>
          message.id === id ? { ...message, options } : message,
        ),
      );
    };

    const moveCursor = async (label: string) => {
      await afterPaint();
      const host = windowRef.current;
      const target = optionRefs.current[label];
      if (!host || !target) return;
      const hostBox = host.getBoundingClientRect();
      const box = target.getBoundingClientRect();
      setCursor({
        x: box.left - hostBox.left + Math.min(28, box.width * 0.35),
        y: box.top - hostBox.top + box.height * 0.45,
        visible: true,
        clicking: false,
      });
      await wait(520);
    };

    const clickCursor = async () => {
      setCursor((current) => ({ ...current, clicking: true }));
      await wait(160);
      if (cancelled) return;
      setCursor((current) => ({ ...current, clicking: false }));
    };

    const pickOption = async (messageId: string, label: string) => {
      await moveCursor(label);
      if (cancelled) return;
      await clickCursor();
      if (cancelled) return;
      setMessages((current) =>
        current.map((message) =>
          message.id === messageId ? { ...message, selected: label } : message,
        ),
      );
      await wait(220);
      if (cancelled) return;
      setMessages((current) => [
        ...current,
        {
          id: `${messageId}-reply`,
          from: "user",
          text: label,
          time: messageId === "greet" ? "10:14" : "10:16",
        },
      ]);
      setCursor((current) => ({ ...current, visible: false }));
      await wait(280);
      if (cancelled) return;
      setMessages((current) =>
        current.map((message) =>
          message.id === messageId
            ? { ...message, options: undefined, selected: undefined }
            : message,
        ),
      );
    };

    const run = async () => {
      while (!cancelled) {
        setLeaving(false);
        setWaiting(false);
        setComposer("");
        setMessages([]);
        setCursor((current) => ({
          ...current,
          visible: false,
          clicking: false,
        }));
        await wait(320);
        if (cancelled) return;

        await streamBot(
          "greet",
          "Hola, soy el asistente de Tienda Norte. Elige una opción o escribe tu consulta.",
          "10:14",
          MENU,
        );
        if (cancelled) return;
        await wait(1400);
        await pickOption("greet", MENU[0]);
        if (cancelled) return;
        await wait(280);

        await streamBot(
          "ask-id",
          "Claro. Escríbeme el número de pedido y te digo en qué va.",
          "10:15",
        );
        if (cancelled) return;
        await wait(360);
        await typeInto("1058", setComposer, 90);
        if (cancelled) return;
        await wait(280);
        setComposer("");
        setMessages((current) => [
          ...current,
          { id: "order-id", from: "user", text: "1058", time: "10:15" },
        ]);
        await wait(240);

        await streamBot(
          "order-status",
          "El pedido 1058 ya salió de bodega. Llega mañana entre 10:00 y 14:00, a Av. Providencia 1200.",
          "10:15",
          FOLLOW,
        );
        if (cancelled) return;
        await wait(1400);
        await pickOption("order-status", FOLLOW[0]);
        if (cancelled) return;
        await wait(280);

        await streamBot(
          "bye",
          "Perfecto. Si necesitas algo más, escríbeme por aquí.",
          "10:16",
        );
        if (cancelled) return;
        await wait(2200);
        if (cancelled) return;
        setLeaving(true);
        await wait(340);
      }
    };

    void run();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reduced]);

  const visibleMessages = reduced ? STATIC_MESSAGES : messages;
  const lastBot = [...visibleMessages].reverse().find((item) => item.from === "bot");
  const streaming =
    !reduced &&
    !!lastBot &&
    lastBot.text.length > 0 &&
    lastBot.text !==
      STATIC_MESSAGES.find((item) => item.id === lastBot.id)?.text;
  const showWaiting = !reduced && waiting;

  return (
    <figure className={styles.sim}>
      <figcaption className={styles.caption}>
        Simulación · WhatsApp ficticio · no recibe mensajes
      </figcaption>
      <div className={styles.window} aria-hidden="true" ref={windowRef}>
        <div className={styles.header}>
          <span className={styles.avatar}>
            <Mark className={styles.mark} animated={!reduced} />
          </span>
          <span className={styles.identity}>
            <strong>Tienda Norte</strong>
            <em>en línea</em>
          </span>
          <span className={styles.channel}>
            <i className="bi bi-whatsapp" />
            WhatsApp
          </span>
        </div>
        <div
          className={`${styles.thread} ${leaving ? styles.leaving : ""}`}
          ref={threadRef}
        >
          {visibleMessages.map((message) => (
            <div
              key={message.id}
              className={`${styles.row} ${
                message.from === "user" ? styles.userRow : styles.botRow
              }`}
            >
              <div
                className={`${styles.bubble} ${
                  message.from === "user" ? styles.user : styles.bot
                }`}
              >
                <p>
                  {message.text}
                  {streaming && message.id === lastBot?.id ? (
                    <i className={styles.caret} />
                  ) : null}
                </p>
                {message.options ? (
                  <div className={styles.options}>
                    {message.options.map((option) => (
                      <span
                        key={option}
                        ref={(node) => {
                          optionRefs.current[option] = node;
                        }}
                        className={`${styles.option} ${
                          message.selected === option ? styles.optionOn : ""
                        }`}
                      >
                        {option}
                      </span>
                    ))}
                  </div>
                ) : null}
                <span className={styles.meta}>
                  {message.time}
                  {message.from === "user" ? (
                    <i className="bi bi-check2-all" />
                  ) : null}
                </span>
              </div>
            </div>
          ))}
          {showWaiting ? (
            <div className={`${styles.row} ${styles.botRow}`}>
              <div className={`${styles.bubble} ${styles.bot}`}>
                <span className={styles.typing}>
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            </div>
          ) : null}
        </div>
        <div className={styles.composer}>
          <i className="bi bi-emoji-smile" />
          <span className={styles.input}>
            {composer}
            {!reduced && composer ? <i className={styles.caret} /> : null}
            {!composer ? <em>Mensaje</em> : null}
          </span>
          <i className={`bi ${composer ? "bi-send-fill" : "bi-mic"}`} />
        </div>
        {cursor.visible && !reduced ? (
          <span
            className={`${styles.cursor} ${cursor.clicking ? styles.click : ""}`}
            style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 3.2 19.4 12 12.7 13.7 10.4 21z" />
            </svg>
          </span>
        ) : null}
      </div>
    </figure>
  );
}
