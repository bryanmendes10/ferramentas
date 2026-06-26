"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function CalculadoraIdade() {
  const [dataNascimento, setDataNascimento] = useState("");
  const [resultado, setResultado] = useState<{
    anos: number;
    meses: number;
    dias: number;
    totalDias: number;
  } | null>(null);

  function calcular() {
    if (!dataNascimento) return;

    const nascimento = new Date(dataNascimento + "T00:00:00");
    const hoje = new Date();

    if (nascimento > hoje) return;

    let anos = hoje.getFullYear() - nascimento.getFullYear();
    let meses = hoje.getMonth() - nascimento.getMonth();
    let dias = hoje.getDate() - nascimento.getDate();

    if (dias < 0) {
      meses--;
      const ultimoMes = new Date(hoje.getFullYear(), hoje.getMonth(), 0);
      dias += ultimoMes.getDate();
    }

    if (meses < 0) {
      anos--;
      meses += 12;
    }

    const totalDias = Math.floor(
      (hoje.getTime() - nascimento.getTime()) / (1000 * 60 * 60 * 24)
    );

    setResultado({ anos, meses, dias, totalDias });
  }

  return (
    <div className="space-y-6">
      <Input
        label="Data de nascimento"
        type="date"
        value={dataNascimento}
        onChange={(e) => setDataNascimento(e.target.value)}
      />

      <Button onClick={calcular}>Calcular idade</Button>

      {resultado && (
        <div className="rounded-lg bg-slate-50 p-6">
          <p className="text-center text-lg text-slate-700">
            Você tem{" "}
            <strong>
              {resultado.anos} anos, {resultado.meses} meses e {resultado.dias}{" "}
              dias
            </strong>
          </p>
          <p className="mt-2 text-center text-sm text-slate-500">
            Total de {resultado.totalDias.toLocaleString("pt-BR")} dias vividos
          </p>
        </div>
      )}
    </div>
  );
}
