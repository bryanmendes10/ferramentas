"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export function RemoverAcentos() {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState("");

  function remover() {
    setResultado(
      texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    );
  }

  function copiar() {
    navigator.clipboard.writeText(resultado);
  }

  return (
    <div className="space-y-4">
      <Textarea
        label="Texto com acentos"
        placeholder="Digite o texto aqui..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={6}
      />

      <Button onClick={remover}>Remover acentos</Button>

      {resultado && (
        <div className="space-y-2">
          <Textarea label="Resultado" value={resultado} readOnly rows={6} />
          <Button variant="outline" size="sm" onClick={copiar}>
            Copiar
          </Button>
        </div>
      )}
    </div>
  );
}
