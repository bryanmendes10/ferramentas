import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { categories, tools } from "@/lib/tools";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm text-white">
                🛠️
              </span>
              <span className="font-bold text-slate-900">{siteConfig.name}</span>
            </Link>
            <p className="mt-3 text-sm text-slate-600">{siteConfig.description}</p>
          </div>

          {Object.entries(categories).map(([slug, cat]) => (
            <div key={slug}>
              <h3 className="font-semibold text-slate-900">
                {cat.icon} {cat.name}
              </h3>
              <ul className="mt-3 space-y-2">
                {tools
                  .filter((t) => t.category === slug)
                  .slice(0, 4)
                  .map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/ferramenta/${tool.slug}`}
                        className="text-sm text-slate-600 hover:text-indigo-600"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            © {currentYear} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <div className="flex gap-4 text-sm text-slate-500">
            <Link href="/privacidade" className="hover:text-indigo-600">
              Privacidade
            </Link>
            <Link href="/termos" className="hover:text-indigo-600">
              Termos de Uso
            </Link>
            <Link href="/contato" className="hover:text-indigo-600">
              Contato
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
