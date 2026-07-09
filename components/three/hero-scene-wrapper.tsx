"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./hero-scene-inner"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-950/20 via-transparent to-blue-950/10" />
  ),
});

export function HeroScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-950/20 via-transparent to-blue-950/10" />
    );
  }

  return <Scene />;
}
