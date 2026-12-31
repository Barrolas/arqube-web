"use client";

import { useSearchParams } from "next/navigation";
import { HomeExperience } from "./HomeExperience";

export function HomeGate() {
  const searchParams = useSearchParams();
  const initialView = searchParams.get("vista") === "menu" ? "menu" : "intro";

  return <HomeExperience key={initialView} initialView={initialView} />;
}
