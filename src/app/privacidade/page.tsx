import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Política de privacidade do ${siteConfig.name}.`,
};

export default function PrivacidadePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Política de Privacidade</h1>
      <p className="mt-2 text-sm text-slate-500">
        Última atualização: {new Date().toLocaleDateString("pt-BR")}
      </p>

      <div className="prose prose-slate mt-8 max-w-none space-y-6 text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">1. Introdução</h2>
          <p>
            O {siteConfig.name} (&quot;nós&quot;) respeita sua privacidade. Esta política
            descreve como coletamos, usamos e protegemos suas informações ao usar
            nosso site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">2. Dados coletados</h2>
          <p>
            A maioria das nossas ferramentas processa dados diretamente no seu
            navegador, sem enviá-los aos nossos servidores. Podemos coletar
            automaticamente:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Dados de navegação (páginas visitadas, tempo de permanência)</li>
            <li>Informações do dispositivo e navegador</li>
            <li>Endereço IP (anonimizado quando possível)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">3. Cookies e publicidade</h2>
          <p>
            Utilizamos cookies para melhorar sua experiência e exibir anúncios
            relevantes via Google AdSense. O Google e seus parceiros podem usar
            cookies para personalizar anúncios com base em visitas anteriores ao
            nosso site ou a outros sites.
          </p>
          <p>
            Você pode desativar a publicidade personalizada visitando{" "}
            <a
              href="https://www.google.com/settings/ads"
              className="text-indigo-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Configurações de anúncios do Google
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">4. Seus direitos</h2>
          <p>
            De acordo com a LGPD, você tem direito de acessar, corrigir ou solicitar
            a exclusão dos seus dados pessoais. Entre em contato conosco para
            exercer esses direitos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">5. Contato</h2>
          <p>
            Para dúvidas sobre esta política, acesse nossa{" "}
            <Link href="/contato" className="text-indigo-600 hover:underline">
              página de contato
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
