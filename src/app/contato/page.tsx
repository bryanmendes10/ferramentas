import { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contato",
  description: `Entre em contato com o ${siteConfig.name}.`,
};

export default function ContatoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Contato</h1>
      <p className="mt-4 text-slate-600">
        Tem dúvidas, sugestões ou encontrou algum problema? Entre em contato
        conosco.
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-slate-700">
          <strong>E-mail:</strong>{" "}
          <a
            href="mailto:contato@seusite.com.br"
            className="text-indigo-600 hover:underline"
          >
            contato@seusite.com.br
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Substitua o e-mail acima pelo seu endereço real antes de publicar o site.
        </p>
      </div>
    </div>
  );
}
