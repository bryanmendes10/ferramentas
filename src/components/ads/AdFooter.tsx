import { adsenseConfig } from "@/lib/site-config";
import { AdUnit } from "./AdUnit";

export function AdFooter() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-4">
      <AdUnit
        slot={adsenseConfig.slots.footer}
        format="horizontal"
        className="min-h-[90px]"
        label="Anúncio"
      />
    </div>
  );
}
