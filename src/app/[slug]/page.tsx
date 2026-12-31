import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterShell } from "@/components/chapter/ChapterShell";
import { chapterBySlug, chapters, isTileId } from "@/content/site";

type ChapterParams = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: ChapterParams): Promise<Metadata> {
  const { slug } = await params;
  if (!isTileId(slug)) {
    return { title: "No encontrado" };
  }
  const chapter = chapterBySlug[slug];
  return {
    title: chapter.title,
    description: chapter.summary,
  };
}

export default async function ChapterPage({ params }: ChapterParams) {
  const { slug } = await params;
  if (!isTileId(slug)) {
    notFound();
  }

  return <ChapterShell chapter={chapterBySlug[slug]} />;
}
