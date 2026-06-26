import { adsenseConfig } from "@/lib/site-config";
import { AdUnit } from "./AdUnit";

export function AdHeader() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-2">
      <AdUnit
        slot={adsenseConfig.slots.header}
        format="horizontal"
        className="min-h-[90px]"
        label="Anúncio"
      />
    </div>
  );
}
