"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export function TransformarTexto() {
  const [texto, setTexto] = useState("");

  const transformacoes = [
    { label: "MAIÚSCULAS", fn: (t: string) => t.toUpperCase() },
    { label: "minúsculas", fn: (t: string) => t.toLowerCase() },
    {
      label: "Título (Capitalizar)",
      fn: (t: string) =>
        t.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
    },
    {
      label: "Inverter",
      fn: (t: string) => t.split("").reverse().join(""),
    },
    {
      label: "Alternar (aBcD)",
      fn: (t: string) =>
        t
          .split("")
          .map((c, i) => (i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()))
          .join(""),
    },
  ];

  function aplicar(fn: (t: string) => string) {
    setTexto(fn(texto));
  }

  function copiar() {
    navigator.clipboard.writeText(texto);
  }

  return (
    <div className="space-y-4">
      <Textarea
        label="Texto"
        placeholder="Digite ou cole seu texto..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={6}
      />

      <div className="flex flex-wrap gap-2">
        {transformacoes.map((t) => (
          <Button key={t.label} variant="secondary" size="sm" onClick={() => aplicar(t.fn)}>
            {t.label}
          </Button>
        ))}
        <Button variant="outline" size="sm" onClick={copiar}>
          Copiar
        </Button>
      </div>
    </div>
  );
}
