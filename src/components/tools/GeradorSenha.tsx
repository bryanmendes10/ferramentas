"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function GeradorSenha() {
  const [tamanho, setTamanho] = useState("16");
  const [maiusculas, setMaiusculas] = useState(true);
  const [minusculas, setMinusculas] = useState(true);
  const [numeros, setNumeros] = useState(true);
  const [simbolos, setSimbolos] = useState(true);
  const [senha, setSenha] = useState("");

  function gerar() {
    let chars = "";
    if (maiusculas) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (minusculas) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numeros) chars += "0123456789";
    if (simbolos) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!chars) return;

    const len = parseInt(tamanho) || 16;
    const array = new Uint32Array(len);
    crypto.getRandomValues(array);

    const result = Array.from(array, (n) => chars[n % chars.length]).join("");
    setSenha(result);
  }

  function copiar() {
    navigator.clipboard.writeText(senha);
  }

  return (
    <div className="space-y-6">
      <Input
        label="Tamanho da senha"
        type="number"
        min={4}
        max={128}
        value={tamanho}
        onChange={(e) => setTamanho(e.target.value)}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { label: "Letras maiúsculas (A-Z)", checked: maiusculas, set: setMaiusculas },
          { label: "Letras minúsculas (a-z)", checked: minusculas, set: setMinusculas },
          { label: "Números (0-9)", checked: numeros, set: setNumeros },
          { label: "Símbolos (!@#$...)", checked: simbolos, set: setSimbolos },
        ].map((opt) => (
          <label key={opt.label} className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={opt.checked}
              onChange={(e) => opt.set(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            {opt.label}
          </label>
        ))}
      </div>

      <Button onClick={gerar}>Gerar senha</Button>

      {senha && (
        <div className="space-y-2">
          <div className="rounded-lg bg-slate-900 p-4 font-mono text-lg text-green-400 break-all">
            {senha}
          </div>
          <Button variant="outline" size="sm" onClick={copiar}>
            Copiar senha
          </Button>
        </div>
      )}
    </div>
  );
}
