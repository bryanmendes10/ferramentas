import Link from "next/link";
import { ToolCard } from "@/components/ui/ToolCard";
import { AdInContent } from "@/components/ads/AdInContent";
import { categories, tools } from "@/lib/tools";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 px-4 py-16 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Ferramentas Online Gratuitas
          </h1>
          <p className="mt-4 text-lg text-indigo-100">
            Calculadoras, conversores e geradores de texto. Rápido, fácil e sem
            cadastro. Use quantas vezes quiser, 100% grátis.
          </p>
          <Link
            href="#ferramentas"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 shadow-lg transition hover:bg-indigo-50"
          >
            Ver todas as ferramentas
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.entries(categories) as [keyof typeof categories, typeof categories[keyof typeof categories]][]).map(
            ([slug, cat]) => (
              <Link
                key={slug}
                href={`/categoria/${slug}`}
                className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <span className="text-4xl">{cat.icon}</span>
                <h2 className="mt-3 font-semibold text-slate-900">{cat.name}</h2>
                <p className="mt-1 text-sm text-slate-600">{cat.description}</p>
              </Link>
            )
          )}
        </div>
      </section>

      <AdInContent />

      {/* All Tools */}
      <section id="ferramentas" className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900">Todas as Ferramentas</h2>
        <p className="mt-2 text-slate-600">
          {tools.length} ferramentas disponíveis gratuitamente
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-200 bg-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-2xl font-bold text-slate-900">
            Por que usar nossas ferramentas?
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: "⚡",
                title: "Rápido e Simples",
                desc: "Resultados instantâneos sem complicação. Interface limpa e intuitiva.",
              },
              {
                icon: "🔒",
                title: "Privacidade",
                desc: "Seus dados são processados no navegador. Nada é enviado aos nossos servidores.",
              },
              {
                icon: "💯",
                title: "100% Grátis",
                desc: "Todas as ferramentas são gratuitas, sem limites de uso ou cadastro.",
              },
            ].map((f) => (
              <div key={f.title} className="text-center">
                <span className="text-4xl">{f.icon}</span>
                <h3 className="mt-3 font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
