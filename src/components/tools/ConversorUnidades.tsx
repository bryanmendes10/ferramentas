"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

type Conversao = {
  id: string;
  label: string;
  unidades: { value: string; label: string; toBase: (v: number) => number; fromBase: (v: number) => number }[];
};

const conversoes: Conversao[] = [
  {
    id: "comprimento",
    label: "Comprimento",
    unidades: [
      { value: "km", label: "Quilômetros (km)", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      { value: "m", label: "Metros (m)", toBase: (v) => v, fromBase: (v) => v },
      { value: "cm", label: "Centímetros (cm)", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      { value: "mi", label: "Milhas (mi)", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
      { value: "ft", label: "Pés (ft)", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
    ],
  },
  {
    id: "peso",
    label: "Peso",
    unidades: [
      { value: "kg", label: "Quilogramas (kg)", toBase: (v) => v, fromBase: (v) => v },
      { value: "g", label: "Gramas (g)", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { value: "lb", label: "Libras (lb)", toBase: (v) => v * 0.453592, fromBase: (v) => v / 0.453592 },
      { value: "oz", label: "Onças (oz)", toBase: (v) => v * 0.0283495, fromBase: (v) => v / 0.0283495 },
    ],
  },
  {
    id: "temperatura",
    label: "Temperatura",
    unidades: [
      { value: "c", label: "Celsius (°C)", toBase: (v) => v, fromBase: (v) => v },
      { value: "f", label: "Fahrenheit (°F)", toBase: (v) => (v - 32) * (5 / 9), fromBase: (v) => v * (9 / 5) + 32 },
      { value: "k", label: "Kelvin (K)", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
    ],
  },
];

export function ConversorUnidades() {
  const [tipo, setTipo] = useState("comprimento");
  const [de, setDe] = useState("km");
  const [para, setPara] = useState("m");
  const [valor, setValor] = useState("");

  const conversao = conversoes.find((c) => c.id === tipo)!;
  const unidadeDe = conversao.unidades.find((u) => u.value === de)!;
  const unidadePara = conversao.unidades.find((u) => u.value === para)!;

  const v = parseFloat(valor.replace(",", "."));
  const resultado = !isNaN(v)
    ? unidadePara.fromBase(unidadeDe.toBase(v))
    : null;

  function handleTipoChange(novoTipo: string) {
    setTipo(novoTipo);
    const conv = conversoes.find((c) => c.id === novoTipo)!;
    setDe(conv.unidades[0].value);
    setPara(conv.unidades[1]?.value || conv.unidades[0].value);
  }

  return (
    <div className="space-y-6">
      <Select
        label="Tipo de conversão"
        options={conversoes.map((c) => ({ value: c.id, label: c.label }))}
        value={tipo}
        onChange={(e) => handleTipoChange(e.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="Valor"
          type="number"
          placeholder="0"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />
        <Select
          label="De"
          options={conversao.unidades.map((u) => ({ value: u.value, label: u.label }))}
          value={de}
          onChange={(e) => setDe(e.target.value)}
        />
        <Select
          label="Para"
          options={conversao.unidades.map((u) => ({ value: u.value, label: u.label }))}
          value={para}
          onChange={(e) => setPara(e.target.value)}
        />
      </div>

      {resultado !== null && (
        <div className="rounded-lg bg-indigo-50 p-6 text-center">
          <p className="text-sm text-indigo-700">Resultado</p>
          <p className="text-3xl font-bold text-indigo-900">
            {resultado.toLocaleString("pt-BR", { maximumFractionDigits: 6 })}{" "}
            {unidadePara.label.split("(")[1]?.replace(")", "") || para}
          </p>
        </div>
      )}
    </div>
  );
}
