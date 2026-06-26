"use client";

import { useEffect, useRef, useState } from "react";
import { adsenseConfig } from "@/lib/site-config";
import { useAdSense } from "./AdSenseProvider";

type AdFormat = "auto" | "rectangle" | "horizontal" | "vertical" | "fluid";

interface AdUnitProps {
  slot: string;
  format?: AdFormat;
  className?: string;
  label?: string;
  responsive?: boolean;
  layout?: string;
  layoutKey?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

function isLocalhost() {
  if (typeof window === "undefined") return false;
  return (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
  );
}

export function AdUnit({
  slot,
  format = "auto",
  className = "",
  label = "Publicidade",
  responsive = true,
  layout,
  layoutKey,
}: AdUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const { scriptLoaded } = useAdSense();
  const [status, setStatus] = useState<"loading" | "filled" | "unfilled" | "error">("loading");

  const isConfigured = adsenseConfig.enabled && slot && slot.trim() !== "";

  useEffect(() => {
    if (!isConfigured || !scriptLoaded || pushed.current || !adRef.current) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      setStatus("error");
    }
  }, [isConfigured, scriptLoaded]);

  useEffect(() => {
    if (!isConfigured || !adRef.current) return;

    const el = adRef.current;

    const observer = new MutationObserver(() => {
      const adStatus = el.getAttribute("data-ad-status");
      if (adStatus === "filled") setStatus("filled");
      if (adStatus === "unfilled") setStatus("unfilled");
    });

    observer.observe(el, { attributes: true, attributeFilter: ["data-ad-status"] });

    const timeout = setTimeout(() => {
      const adStatus = el.getAttribute("data-ad-status");
      if (adStatus === "unfilled") setStatus("unfilled");
      if (!adStatus && pushed.current) setStatus("unfilled");
    }, 5000);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, [isConfigured, scriptLoaded]);

  if (!isConfigured) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 p-4 ${className}`}
        aria-label="Espaço reservado para anúncio"
      >
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          {label}
        </span>
        <span className="mt-1 text-xs text-slate-400">
          Configure NEXT_PUBLIC_ADSENSE_CLIENT_ID e o slot no .env
        </span>
      </div>
    );
  }

  const showLocalhostHint = status === "unfilled" && isLocalhost();

  return (
    <div className={`overflow-hidden ${className}`}>
      <p className="mb-1 text-center text-[10px] uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <ins
        ref={adRef}
        className="adsbygoogle block min-h-[90px]"
        style={{ display: "block" }}
        data-ad-client={adsenseConfig.clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
        {...(layout ? { "data-ad-layout": layout } : {})}
        {...(layoutKey ? { "data-ad-layout-key": layoutKey } : {})}
      />

      {status === "loading" && scriptLoaded && (
        <p className="mt-1 text-center text-xs text-slate-400">Carregando anúncio...</p>
      )}

      {showLocalhostHint && (
        <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-center">
          <p className="text-xs font-medium text-amber-800">
            Anúncios não aparecem em localhost
          </p>
          <p className="mt-0.5 text-xs text-amber-700">
            Publique o site no domínio aprovado no AdSense para ver os anúncios.
          </p>
        </div>
      )}

      {status === "unfilled" && !showLocalhostHint && (
        <p className="mt-1 text-center text-xs text-slate-400">
          Anúncio indisponível no momento
        </p>
      )}
    </div>
  );
}
