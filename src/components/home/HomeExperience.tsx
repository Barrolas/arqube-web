"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Hypercube3D } from "@/components/brand/Hypercube3D";
import { Mark } from "@/components/brand/Mark";
import { Wordmark } from "@/components/brand/Wordmark";
import { StageBackdrop } from "@/components/grid/StageBackdrop";
import { TileVisual } from "@/components/tiles/TileVisual";
import { chapters } from "@/content/site";
import { HeroContactTab } from "./HeroContactTab";
import { clamp, introEase, lerp } from "@/lib/easing";
import {
  HOME_INTRO_HREF,
  HOME_MENU_HREF,
  clearMenuReturn,
  rememberMenuReturn,
  shouldRestoreMenuFromHistory,
  withBasePath,
  type HomeView,
} from "@/lib/homeView";
import { HeroScrollCue } from "./HeroScrollCue";
import bento from "./menuBento.module.css";
import styles from "./HomeExperience.module.css";

const DESKTOP_VECTORS: Array<[number, number]> = [
  [-1.15, -1.05],
  [1.15, -1.05],
  [-1.2, -0.15],
  [1.2, -0.15],
  [-1.2, 0.75],
  [1.2, 0.75],
  [-1.15, 1.15],
  [1.15, 1.15],
];

const MOBILE_VECTORS: Array<[number, number]> = [
  [-0.9, -1.2],
  [0.9, -1.2],
  [-0.9, -0.4],
  [0.9, -0.4],
  [-0.9, 0.4],
  [0.9, 0.4],
  [-0.9, 1.2],
  [0.9, 1.2],
];

type HomeExperienceProps = {
  initialView?: HomeView;
};

function scrollToMenu() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  window.scrollTo({ top: Math.max(0, max), left: 0, behavior: "auto" });
}

export function HomeExperience({ initialView = "intro" }: HomeExperienceProps) {
  const router = useRouter();
  const startOnMenu = initialView === "menu";
  const [progress, setProgress] = useState(startOnMenu ? 1 : 0);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [leaving, setLeaving] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [viewport, setViewport] = useState(900);
  const leavingRef = useRef(false);
  const openOnMenuRef = useRef(startOnMenu);
  const skipHeroIntro = startOnMenu;

  useLayoutEffect(() => {
    const restoreMenu = startOnMenu || shouldRestoreMenuFromHistory();
    openOnMenuRef.current = restoreMenu;
    if (!restoreMenu) {
      return;
    }
    rememberMenuReturn();
    scrollToMenu();
  }, [startOnMenu]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 991px)");
    const sync = () => {
      setReduced(media.matches);
      setIsMobile(mobile.matches);
      setViewport(Math.max(window.innerWidth, window.innerHeight));
    };
    sync();
    media.addEventListener("change", sync);
    mobile.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    const timer = window.setTimeout(() => setReady(true), 80);
    return () => {
      media.removeEventListener("change", sync);
      mobile.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (reduced) {
      return;
    }

    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max <= 0 ? 1 : clamp(window.scrollY / max);
      setProgress(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    if (openOnMenuRef.current) {
      scrollToMenu();
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const retry = window.setTimeout(() => {
      if (!openOnMenuRef.current) return;
      scrollToMenu();
      update();
    }, 60);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const rawProgress = reduced ? 1 : progress;
  const eased = reduced ? 1 : introEase(progress);
  const crossfadeLinear = clamp((eased - 0.72) / 0.24, 0, 1);
  const crossfade =
    crossfadeLinear * crossfadeLinear * (3 - 2 * crossfadeLinear);
  const heroOpacity = reduced ? 0 : 1 - crossfade;
  const hubOpacity = reduced ? 1 : crossfade;
  const assembled = eased >= 0.88 || reduced;
  const isDocked = eased >= 0.96 || reduced;
  const inverted = rawProgress > 0.02 || reduced;
  const tilesVisible = rawProgress > 0.04 || reduced;
  const vectors = isMobile ? MOBILE_VECTORS : DESKTOP_VECTORS;

  const heroMotion = useMemo(
    () => clamp(eased / 0.92, 0, 1),
    [eased],
  );

  const showIntroHero = heroOpacity > 0.02;
  const showMenuHub = hubOpacity > 0.02;

  const backToIntro = () => {
    clearMenuReturn();
    window.history.replaceState(null, "", withBasePath(HOME_INTRO_HREF));
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const openChapter = (slug: string, href: string) => {
    if (!assembled || leavingRef.current) return;
    const go = () => {
      rememberMenuReturn();
      window.history.replaceState(null, "", withBasePath(HOME_MENU_HREF));
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      router.push(href);
    };
    if (reduced || isMobile) {
      go();
      return;
    }
    leavingRef.current = true;
    setLeaving(slug);
    window.setTimeout(go, 600);
  };

  const renderMenuTile = (index: number, slotClass: string) => {
    const chapter = chapters[index];
    const [vx, vy] = vectors[index];
    const scale = lerp(2, 1, eased);
    const travel = (1 - eased) * viewport * 0.72;
    const x = vx * travel;
    const y = vy * travel;
    const isLeaving = leaving === chapter.slug;

    return (
      <Link
        key={chapter.slug}
        href={`/${chapter.slug}`}
        className={`${styles.tile} ${bento.tile} ${slotClass} ${
          assembled ? styles.live : ""
        } ${isLeaving ? styles.enlarge : ""}`}
        style={{
          background: chapter.accent,
          color: chapter.onAccent,
          opacity: tilesVisible ? 1 : 0,
          transform: isLeaving
            ? undefined
            : `translate(${x}px, ${y}px) scale(${scale})`,
        }}
        onClick={(event) => {
          event.preventDefault();
          openChapter(chapter.slug, `/${chapter.slug}`);
        }}
      >
        <span className={styles.tileIndex}>{chapter.index}</span>
        <TileVisual id={chapter.slug} />
        <span className={styles.tileTitle}>{chapter.navLabel}</span>
      </Link>
    );
  };

  return (
    <div className={`${styles.track} ${reduced ? styles.reduced : ""}`}>
      <div className={`${styles.stage} ${ready ? styles.ready : ""}`}>
        <StageBackdrop dimmed={crossfade > 0.2 || reduced} />

        <div className={styles.stageForeground}>
        <div className={styles.tilesShell}>
          <div className={bento.shell} aria-hidden={!assembled}>
            <div className={bento.columns}>
              <div className={`${bento.side} ${bento.sideLeft}`}>
                {renderMenuTile(0, bento.sideTopTall)}
                {renderMenuTile(4, bento.sideBottomShort)}
              </div>

              <div className={bento.core}>
                {renderMenuTile(1, bento.coreVoice)}
                {renderMenuTile(2, bento.coreLogo)}
                {renderMenuTile(5, bento.coreColor)}
                {renderMenuTile(6, bento.coreImagery)}

                {showMenuHub ? (
                  <button
                    type="button"
                    className={bento.hub}
                    aria-label="Volver al inicio"
                    onClick={backToIntro}
                    style={{
                      opacity: hubOpacity,
                      pointerEvents: hubOpacity > 0.35 ? "auto" : "none",
                    }}
                  >
                    <Mark className={bento.hubMark} hub={!reduced} />
                  </button>
                ) : null}
              </div>

              <div className={`${bento.side} ${bento.sideRight}`}>
                {renderMenuTile(3, bento.sideTopShort)}
                {renderMenuTile(7, bento.sideBottomTall)}
              </div>
            </div>
          </div>
        </div>

        {showIntroHero ? (
        <div
          className={`${styles.heroShell} ${
            ready && !skipHeroIntro ? styles.heroShellReady : ""
          }`}
        >
          <div
            className={styles.heroCrossfade}
            style={{
              opacity: heroOpacity,
              transform: `scale(${lerp(1, 0.97, crossfade)})`,
              pointerEvents: heroOpacity > 0.2 ? "auto" : "none",
            }}
          >
          <div
            className={`${styles.hero} ${inverted ? styles.heroOn : ""} ${
              styles.heroIntro
            } ${isMobile ? styles.heroIntroMobile : ""}`}
          >
            <div
              className={styles.heroGrid}
              style={{
                transform: `scale(${lerp(1, 0.96, heroMotion)})`,
              }}
            >
              <header className={styles.heroHeader}>
                <Wordmark as="h1" className={styles.heroKicker} />
                <Mark className={styles.heroLogoMark} hub={!reduced} />
              </header>

              <div
                className={styles.heroStage}
                style={{ opacity: lerp(1, 0, clamp(crossfade * 1.15, 0, 1)) }}
              >
                <div className={styles.heroCube}>
                  <Hypercube3D key="hero-cube" />
                </div>
              </div>

              <p className={styles.heroLead}>
                Soluciones creativas, digitales y de software para marcas que
                quieren construir en serio.
              </p>
            </div>
            <HeroContactTab className={styles.heroContactRail} />
          </div>
          <HeroScrollCue
            className={styles.heroScrollRail}
            animated={!reduced}
          />
          </div>
        </div>
        ) : isDocked ? (
          <div className={styles.heroAnchor}>
            <Wordmark as="h1" className={styles.heroAnchorTitle} />
          </div>
        ) : null}
        </div>
      </div>
    </div>
  );
}