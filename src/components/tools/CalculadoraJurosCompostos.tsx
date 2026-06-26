"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function CalculadoraJurosCompostos() {
  const [capital, setCapital] = useState("");
  const [taxa, setTaxa] = useState("");
  const [tempo, setTempo] = useState("");
  const [resultado, setResultado] = useState<{
    montante: number;
    juros: number;
  } | null>(null);

  function calcular() {
    const c = parseFloat(capital.replace(",", "."));
    const i = parseFloat(taxa.replace(",", ".")) / 100;
    const t = parseFloat(tempo.replace(",", "."));

    if (!c || isNaN(i) || !t) return;

    const montante = c * Math.pow(1 + i, t);
    const juros = montante - c;

    setResultado({ montante, juros });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="Capital inicial (R$)"
          type="number"
          placeholder="1000"
          value={capital}
          onChange={(e) => setCapital(e.target.value)}
        />
        <Input
          label="Taxa mensal (%)"
          type="number"
          placeholder="1"
          value={taxa}
          onChange={(e) => setTaxa(e.target.value)}
        />
        <Input
          label="Período (meses)"
          type="number"
          placeholder="12"
          value={tempo}
          onChange={(e) => setTempo(e.target.value)}
        />
      </div>

      <Button onClick={calcular}>Calcular</Button>

      {resultado && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-green-50 p-4 text-center">
            <p className="text-sm text-green-700">Montante final</p>
            <p className="text-2xl font-bold text-green-900">
              R$ {resultado.montante.toFixed(2)}
            </p>
          </div>
          <div className="rounded-lg bg-indigo-50 p-4 text-center">
            <p className="text-sm text-indigo-700">Juros acumulados</p>
            <p className="text-2xl font-bold text-indigo-900">
              R$ {resultado.juros.toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
