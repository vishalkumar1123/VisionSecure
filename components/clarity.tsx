"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClarityProvider() {
  const pathname = usePathname();
  useEffect(() => {
    if (/^\/(admin|profile|register)(\/|$)/.test(pathname)) return;
    const projectId = process.env.NEXT_PUBLIC_CLARITY_ID;

    if (!projectId) return;
    let cancelled = false;
    void import("@microsoft/clarity").then(({ default: Clarity }) => {
      if (!cancelled) Clarity.init(projectId);
    });
    return () => { cancelled = true; };
  }, [pathname]);

  return null;
}
