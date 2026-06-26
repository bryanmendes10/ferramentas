"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

type Modo = "percentual" | "aumento" | "desconto" | "diferenca";

const modos = [
  { value: "percentual", label: "X% de Y (quanto é?)" },
  { value: "aumento", label: "Aumento de X% sobre Y" },
  { value: "desconto", label: "Desconto de X% sobre Y" },
  { value: "diferenca", label: "Diferença percentual entre X e Y" },
];

export function CalculadoraPorcentagem() {
  const [modo, setModo] = useState<Modo>("percentual");
  const [valor1, setValor1] = useState("");
  const [valor2, setValor2] = useState("");
  const [resultado, setResultado] = useState<string | null>(null);

  function calcular() {
    const v1 = parseFloat(valor1.replace(",", "."));
    const v2 = parseFloat(valor2.replace(",", "."));

    if (isNaN(v1) || isNaN(v2)) return;

    let res: number;
    let texto: string;

    switch (modo) {
      case "percentual":
        res = (v1 / 100) * v2;
        texto = `${v1}% de ${v2} = ${res.toFixed(2)}`;
        break;
      case "aumento":
        res = v2 * (1 + v1 / 100);
        texto = `${v2} + ${v1}% = ${res.toFixed(2)}`;
        break;
      case "desconto":
        res = v2 * (1 - v1 / 100);
        texto = `${v2} - ${v1}% = ${res.toFixed(2)}`;
        break;
      case "diferenca":
        res = v2 !== 0 ? ((v1 - v2) / v2) * 100 : 0;
        texto = `Diferença: ${res.toFixed(2)}%`;
        break;
    }

    setResultado(texto);
  }

  const labels =
    modo === "percentual"
      ? { v1: "Porcentagem (%)", v2: "Valor base" }
      : modo === "diferenca"
        ? { v1: "Valor 1", v2: "Valor 2" }
        : { v1: "Porcentagem (%)", v2: "Valor original" };

  return (
    <div className="space-y-6">
      <Select
        label="Tipo de cálculo"
        options={modos}
        value={modo}
        onChange={(e) => setModo(e.target.value as Modo)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label={labels.v1}
          type="number"
          value={valor1}
          onChange={(e) => setValor1(e.target.value)}
        />
        <Input
          label={labels.v2}
          type="number"
          value={valor2}
          onChange={(e) => setValor2(e.target.value)}
        />
      </div>

      <Button onClick={calcular}>Calcular</Button>

      {resultado && (
        <div className="rounded-lg bg-indigo-50 p-4 text-center">
          <p className="text-lg font-semibold text-indigo-900">{resultado}</p>
        </div>
      )}
    </div>
  );
}
