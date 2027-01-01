import { Suspense } from "react";
import { BrandWait } from "@/components/brand/BrandWait";
import { HomeGate } from "@/components/home/HomeGate";

export default function HomePage() {
  return (
    <Suspense fallback={<BrandWait />}>
      <HomeGate />
    </Suspense>
  );
}
