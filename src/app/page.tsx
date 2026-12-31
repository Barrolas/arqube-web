import { Suspense } from "react";
import { HomeGate } from "@/components/home/HomeGate";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div
          style={{ minHeight: "100vh", background: "var(--paper)" }}
          aria-hidden="true"
        />
      }
    >
      <HomeGate />
    </Suspense>
  );
}
