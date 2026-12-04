"use client";

import { useEffect } from "react";
import { observeDemoControls } from "@/lib/sher/observe-demo-controls";

export function SherDemoMusicVisibility({ commercialId }: { commercialId: string }) {
  useEffect(() => {
    const commercial = document.getElementById(commercialId);
    const demo = commercial?.closest<HTMLElement>("[data-sher-template-demo]");
    if (commercial && demo) return observeDemoControls(commercial, demo);
  }, [commercialId]);

  return null;
}
