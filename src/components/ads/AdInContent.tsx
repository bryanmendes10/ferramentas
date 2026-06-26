import { adsenseConfig } from "@/lib/site-config";
import { AdUnit } from "./AdUnit";

export function AdInContent() {
  return (
    <AdUnit
      slot={adsenseConfig.slots.inContent}
      format="auto"
      className="my-6 min-h-[250px]"
      label="Publicidade"
    />
  );
}
