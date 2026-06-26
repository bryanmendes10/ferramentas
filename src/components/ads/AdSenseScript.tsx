"use client";

import Script from "next/script";
import { adsenseConfig } from "@/lib/site-config";
import { useAdSense } from "./AdSenseProvider";

export function AdSenseScript() {
  const { setScriptLoaded } = useAdSense();

  if (!adsenseConfig.enabled) return null;

  return (
    <Script
      id="adsense-script"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseConfig.clientId}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
      onLoad={() => setScriptLoaded(true)}
    />
  );
}
