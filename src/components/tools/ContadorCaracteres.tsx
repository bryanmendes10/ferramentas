"use client";

import { useState, useMemo } from "react";
import { Textarea } from "@/components/ui/Textarea";

export function ContadorCaracteres() {
  const [texto, setTexto] = useState("");

  const stats = useMemo(() => {
    const caracteres = texto.length;
    const caracteresSemEspaco = texto.replace(/\s/g, "").length;
    const palavras = texto.trim() ? texto.trim().split(/\s+/).length : 0;
    const linhas = texto ? texto.split("\n").length : 0;
    const paragrafos = texto.trim()
      ? texto.trim().split(/\n\s*\n/).filter(Boolean).length
      : 0;

    return { caracteres, caracteresSemEspaco, palavras, linhas, paragrafos };
  }, [texto]);

  const items = [
    { label: "Caracteres", value: stats.caracteres },
    { label: "Sem espaços", value: stats.caracteresSemEspaco },
    { label: "Palavras", value: stats.palavras },
    { label: "Linhas", value: stats.linhas },
    { label: "Parágrafos", value: stats.paragrafos },
  ];

  return (
    <div className="space-y-6">
      <Textarea
        label="Digite ou cole seu texto"
        placeholder="Comece a digitar..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={8}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg bg-slate-50 p-4 text-center">
            <p className="text-2xl font-bold text-indigo-600">
              {item.value.toLocaleString("pt-BR")}
            </p>
            <p className="text-xs text-slate-600">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
