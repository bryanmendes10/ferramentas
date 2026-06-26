import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { categories } from "@/lib/tools";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-lg text-white">
            🛠️
          </span>
          <div>
            <span className="block text-lg font-bold text-slate-900">
              {siteConfig.name}
            </span>
            <span className="block text-xs text-slate-500">100% Grátis</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {(Object.entries(categories) as [keyof typeof categories, typeof categories[keyof typeof categories]][]).map(
            ([slug, cat]) => (
              <Link
                key={slug}
                href={`/categoria/${slug}`}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                {cat.icon} {cat.name}
              </Link>
            )
          )}
        </nav>

        <Link
          href="/#ferramentas"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 md:hidden"
        >
          Ferramentas
        </Link>
      </div>
    </header>
  );
}
