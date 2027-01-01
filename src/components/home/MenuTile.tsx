"use client";

import Link from "next/link";
import { memo } from "react";
import { TileVisual } from "@/components/tiles/TileVisual";
import type { Chapter } from "@/content/site";
import { lerp } from "@/lib/easing";
import bento from "./menuBento.module.css";
import styles from "./HomeExperience.module.css";

type MenuTileProps = {
  chapter: Chapter;
  slotClass: string;
  vx: number;
  vy: number;
  eased: number;
  viewport: number;
  tilesVisible: boolean;
  assembled: boolean;
  leaving: boolean;
  onOpen: (slug: string, href: string) => void;
};

export const MenuTile = memo(function MenuTile({
  chapter,
  slotClass,
  vx,
  vy,
  eased,
  viewport,
  tilesVisible,
  assembled,
  leaving,
  onOpen,
}: MenuTileProps) {
  const scale = lerp(2, 1, eased);
  const travel = (1 - eased) * viewport * 0.72;
  const x = vx * travel;
  const y = vy * travel;
  const href = `/${chapter.slug}`;

  return (
    <Link
      href={href}
      className={`${styles.tile} ${bento.tile} ${slotClass} ${
        assembled ? styles.live : ""
      } ${leaving ? styles.enlarge : ""}`}
      style={{
        background: chapter.accent,
        color: chapter.onAccent,
        opacity: tilesVisible ? 1 : 0,
        transform: leaving
          ? undefined
          : `translate(${x}px, ${y}px) scale(${scale})`,
      }}
      onClick={(event) => {
        event.preventDefault();
        onOpen(chapter.slug, href);
      }}
    >
      <span className={styles.tileVisual}>
        <TileVisual id={chapter.slug} />
      </span>
      <span className={styles.tileTitle}>{chapter.navLabel}</span>
    </Link>
  );
});
