"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const classifications = [
  { max: 18.5, label: "Abaixo do peso", color: "text-blue-600" },
  { max: 24.9, label: "Peso normal", color: "text-green-600" },
  { max: 29.9, label: "Sobrepeso", color: "text-yellow-600" },
  { max: 34.9, label: "Obesidade Grau I", color: "text-orange-600" },
  { max: 39.9, label: "Obesidade Grau II", color: "text-red-600" },
  { max: Infinity, label: "Obesidade Grau III", color: "text-red-800" },
];

export function CalculadoraImc() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState<{ imc: number; label: string; color: string } | null>(null);

  function calcular() {
    const p = parseFloat(peso.replace(",", "."));
    const a = parseFloat(altura.replace(",", ".")) / 100;

    if (!p || !a || a <= 0) return;

    const imc = p / (a * a);
    const classificacao = classifications.find((c) => imc <= c.max)!;

    setResultado({ imc, label: classificacao.label, color: classificacao.color });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Peso (kg)"
          type="number"
          placeholder="Ex: 70"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
        />
        <Input
          label="Altura (cm)"
          type="number"
          placeholder="Ex: 175"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
        />
      </div>

      <Button onClick={calcular}>Calcular IMC</Button>

      {resultado && (
        <div className="rounded-lg bg-slate-50 p-6 text-center">
          <p className="text-sm text-slate-600">Seu IMC é</p>
          <p className="text-4xl font-bold text-slate-900">{resultado.imc.toFixed(1)}</p>
          <p className={`mt-2 text-lg font-semibold ${resultado.color}`}>{resultado.label}</p>
        </div>
      )}
    </div>
  );
}
