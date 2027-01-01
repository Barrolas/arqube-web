"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { clamp, introScroll } from "@/lib/easing";

const WHEEL_RELEASE_PX = 200;
const TOUCH_RELEASE_PX = 140;
const KEY_RELEASE_PX = 100;
const RELEASE_IDLE_MS = 520;
const REDOCK_PROGRESS = 0.82;
const DOCK_EDGE_PX = 2;
const DOCK_EASED = 0.94;

type UseMenuDockOptions = {
  enabled: boolean;
  startDocked: boolean;
};

function maxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function wheelPixels(event: WheelEvent) {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

export function useMenuDock({ enabled, startDocked }: UseMenuDockOptions) {
  const [progress, setProgress] = useState(startDocked ? 1 : 0);
  const [docked, setDocked] = useState(startDocked);
  const dockedRef = useRef(startDocked);
  const canDockRef = useRef(true);
  const pinningRef = useRef(false);
  const releaseAccumRef = useRef(0);
  const releaseTimerRef = useRef(0);
  const touchYRef = useRef(0);
  const detachDockListenersRef = useRef<(() => void) | null>(null);

  const unlockMenu = useCallback(() => {
    dockedRef.current = false;
    canDockRef.current = false;
    releaseAccumRef.current = 0;
    window.clearTimeout(releaseTimerRef.current);
    setDocked(false);
    detachDockListenersRef.current?.();
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let scrollRaf = 0;
    let dockListening = false;

    const pinToMenu = () => {
      const max = maxScroll();
      pinningRef.current = true;
      if (Math.abs(window.scrollY - max) > 0.5) {
        window.scrollTo({ top: max, left: 0, behavior: "auto" });
      }
      pinningRef.current = false;
      const wasDocked = dockedRef.current;
      dockedRef.current = true;
      if (!wasDocked) {
        setDocked(true);
      }
      setProgress(1);
      attachDockListeners();
    };

    const releaseBy = (distance: number) => {
      const max = maxScroll();
      const next = Math.max(0, max - Math.max(distance, 8));
      unlockMenu();
      pinningRef.current = true;
      window.scrollTo({ top: next, left: 0, behavior: "auto" });
      pinningRef.current = false;
      setProgress(max <= 0 ? 1 : clamp(next / max));
    };

    const bumpRelease = (amount: number, threshold: number) => {
      if (amount <= 0) {
        return false;
      }
      releaseAccumRef.current += amount;
      window.clearTimeout(releaseTimerRef.current);
      releaseTimerRef.current = window.setTimeout(() => {
        releaseAccumRef.current = 0;
      }, RELEASE_IDLE_MS);
      if (releaseAccumRef.current < threshold) {
        pinToMenu();
        return false;
      }
      releaseBy(Math.max(threshold, releaseAccumRef.current));
      return true;
    };

    const syncProgress = () => {
      if (pinningRef.current) {
        return;
      }
      const max = maxScroll();
      if (max <= 0) {
        pinToMenu();
        return;
      }

      if (dockedRef.current) {
        if (window.scrollY < max - DOCK_EDGE_PX) {
          pinToMenu();
        } else {
          setProgress(1);
        }
        return;
      }

      const next = clamp(window.scrollY / max);
      setProgress(next);
      if (!canDockRef.current && next < REDOCK_PROGRESS) {
        canDockRef.current = true;
      }
      const menuReady =
        window.scrollY >= max - DOCK_EDGE_PX || introScroll(next) >= DOCK_EASED;
      if (canDockRef.current && menuReady) {
        releaseAccumRef.current = 0;
        pinToMenu();
      }
    };

    const onScroll = () => {
      if (scrollRaf) {
        return;
      }
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        syncProgress();
      });
    };

    const onWheel = (event: WheelEvent) => {
      if (!dockedRef.current) {
        return;
      }
      event.preventDefault();
      const delta = wheelPixels(event);
      if (delta >= 0) {
        releaseAccumRef.current = 0;
        pinToMenu();
        return;
      }
      bumpRelease(-delta, WHEEL_RELEASE_PX);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (!dockedRef.current || event.touches.length === 0) {
        return;
      }
      touchYRef.current = event.touches[0].clientY;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!dockedRef.current || event.touches.length === 0) {
        return;
      }
      const y = event.touches[0].clientY;
      const delta = y - touchYRef.current;
      touchYRef.current = y;
      event.preventDefault();
      if (delta <= 0) {
        releaseAccumRef.current = 0;
        pinToMenu();
        return;
      }
      bumpRelease(delta, TOUCH_RELEASE_PX);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!dockedRef.current) {
        return;
      }
      const reverse =
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        event.key === "Home" ||
        (event.key === " " && event.shiftKey);
      const forward =
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === "End" ||
        (event.key === " " && !event.shiftKey);
      if (!reverse && !forward) {
        return;
      }
      event.preventDefault();
      if (forward) {
        releaseAccumRef.current = 0;
        pinToMenu();
        return;
      }
      if (event.key === "PageUp" || event.key === "Home") {
        releaseBy(WHEEL_RELEASE_PX);
        return;
      }
      bumpRelease(KEY_RELEASE_PX, WHEEL_RELEASE_PX);
    };

    const attachDockListeners = () => {
      if (dockListening) {
        return;
      }
      dockListening = true;
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
    };

    const detachDockListeners = () => {
      if (!dockListening) {
        return;
      }
      dockListening = false;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };

    detachDockListenersRef.current = detachDockListeners;

    if (startDocked) {
      releaseAccumRef.current = 0;
      pinToMenu();
    } else {
      syncProgress();
    }

    const html = document.documentElement;
    const previousOverscroll = html.style.overscrollBehavior;
    html.style.overscrollBehavior = "none";

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("keydown", onKeyDown);
    const retry = window.setTimeout(() => {
      if (dockedRef.current) {
        pinToMenu();
      }
    }, 60);

    return () => {
      window.clearTimeout(retry);
      window.clearTimeout(releaseTimerRef.current);
      if (scrollRaf) {
        window.cancelAnimationFrame(scrollRaf);
      }
      html.style.overscrollBehavior = previousOverscroll;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      detachDockListeners();
      detachDockListenersRef.current = null;
    };
  }, [enabled, startDocked, unlockMenu]);

  return { progress, docked, unlockMenu };
}
