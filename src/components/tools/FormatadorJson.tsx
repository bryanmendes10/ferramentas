"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export function FormatadorJson() {
  const [json, setJson] = useState("");
  const [resultado, setResultado] = useState("");
  const [erro, setErro] = useState("");

  function formatar(espacos: number) {
    try {
      const parsed = JSON.parse(json);
      setResultado(JSON.stringify(parsed, null, espacos));
      setErro("");
    } catch {
      setErro("JSON inválido. Verifique a sintaxe.");
      setResultado("");
    }
  }

  function minificar() {
    try {
      const parsed = JSON.parse(json);
      setResultado(JSON.stringify(parsed));
      setErro("");
    } catch {
      setErro("JSON inválido. Verifique a sintaxe.");
      setResultado("");
    }
  }

  function copiar() {
    navigator.clipboard.writeText(resultado);
  }

  return (
    <div className="space-y-4">
      <Textarea
        label="JSON de entrada"
        placeholder='{"nome": "exemplo", "valor": 123}'
        value={json}
        onChange={(e) => setJson(e.target.value)}
        rows={8}
      />

      <div className="flex flex-wrap gap-2">
        <Button onClick={() => formatar(2)}>Formatar (2 espaços)</Button>
        <Button variant="secondary" onClick={() => formatar(4)}>
          Format. (4 espaços)
        </Button>
        <Button variant="outline" onClick={minificar}>
          Minificar
        </Button>
      </div>

      {erro && <p className="text-sm text-red-600">{erro}</p>}

      {resultado && (
        <div className="space-y-2">
          <Textarea label="Resultado" value={resultado} readOnly rows={8} />
          <Button variant="outline" size="sm" onClick={copiar}>
            Copiar
          </Button>
        </div>
      )}
    </div>
  );
}
