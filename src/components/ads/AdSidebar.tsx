import { adsenseConfig } from "@/lib/site-config";
import { AdUnit } from "./AdUnit";

export function AdSidebar() {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24">
        <AdUnit
          slot={adsenseConfig.slots.sidebar}
          format="vertical"
          className="min-h-[600px] w-[160px]"
          label="Publicidade"
        />
      </div>
    </aside>
  );
}
