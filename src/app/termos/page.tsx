import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: `Termos de uso do ${siteConfig.name}.`,
};

export default function TermosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Termos de Uso</h1>
      <p className="mt-2 text-sm text-slate-500">
        Última atualização: {new Date().toLocaleDateString("pt-BR")}
      </p>

      <div className="prose prose-slate mt-8 max-w-none space-y-6 text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">1. Aceitação dos termos</h2>
          <p>
            Ao acessar e usar o {siteConfig.name}, você concorda com estes Termos de
            Uso. Se não concordar, por favor, não utilize o site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">2. Uso das ferramentas</h2>
          <p>
            Nossas ferramentas são fornecidas &quot;como estão&quot;, sem garantias de
            precisão ou adequação a um propósito específico. Os resultados devem
            ser verificados antes de serem usados em decisões importantes
            (financeiras, médicas, legais, etc.).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">3. Propriedade intelectual</h2>
          <p>
            Todo o conteúdo do site, incluindo design, textos e código, é
            propriedade do {siteConfig.name}, salvo indicação contrária.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">4. Limitação de responsabilidade</h2>
          <p>
            Não nos responsabilizamos por danos diretos ou indiretos decorrentes
            do uso das ferramentas ou da impossibilidade de usá-las.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">5. Alterações</h2>
          <p>
            Reservamo-nos o direito de modificar estes termos a qualquer momento.
            Consulte também nossa{" "}
            <Link href="/privacidade" className="text-indigo-600 hover:underline">
              Política de Privacidade
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
