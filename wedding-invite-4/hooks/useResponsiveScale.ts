"use client";

import { useEffect, useState } from "react";

export function useResponsiveScale() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");

    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return {
    isMobile,
    stageScale: isMobile ? 0.94 : 1,
  };
}