"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export function ConversorBase64() {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState("");
  const [erro, setErro] = useState("");

  function encode() {
    try {
      setResultado(btoa(unescape(encodeURIComponent(texto))));
      setErro("");
    } catch {
      setErro("Erro ao codificar o texto.");
    }
  }

  function decode() {
    try {
      setResultado(decodeURIComponent(escape(atob(texto))));
      setErro("");
    } catch {
      setErro("Texto Base64 inválido.");
    }
  }

  function copiar() {
    navigator.clipboard.writeText(resultado);
  }

  return (
    <div className="space-y-4">
      <Textarea
        label="Texto de entrada"
        placeholder="Digite ou cole o texto aqui..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={5}
      />

      <div className="flex flex-wrap gap-2">
        <Button onClick={encode}>Codificar → Base64</Button>
        <Button variant="secondary" onClick={decode}>
          Decodificar ← Base64
        </Button>
      </div>

      {erro && <p className="text-sm text-red-600">{erro}</p>}

      {resultado && (
        <div className="space-y-2">
          <Textarea label="Resultado" value={resultado} readOnly rows={5} />
          <Button variant="outline" size="sm" onClick={copiar}>
            Copiar resultado
          </Button>
        </div>
      )}
    </div>
  );
}
