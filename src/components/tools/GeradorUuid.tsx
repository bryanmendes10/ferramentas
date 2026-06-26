"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

function generateUUID(): string {
  return crypto.randomUUID();
}

export function GeradorUuid() {
  const [quantidade, setQuantidade] = useState("1");
  const [uuids, setUuids] = useState<string[]>([]);

  function gerar() {
    const qtd = Math.min(Math.max(parseInt(quantidade) || 1, 1), 50);
    setUuids(Array.from({ length: qtd }, () => generateUUID()));
  }

  function copiarTodos() {
    navigator.clipboard.writeText(uuids.join("\n"));
  }

  return (
    <div className="space-y-6">
      <Input
        label="Quantidade (máx. 50)"
        type="number"
        min={1}
        max={50}
        value={quantidade}
        onChange={(e) => setQuantidade(e.target.value)}
      />

      <Button onClick={gerar}>Gerar UUID(s)</Button>

      {uuids.length > 0 && (
        <div className="space-y-2">
          <div className="rounded-lg bg-slate-50 p-4 font-mono text-sm space-y-1">
            {uuids.map((uuid) => (
              <p key={uuid} className="text-slate-800">
                {uuid}
              </p>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={copiarTodos}>
            Copiar todos
          </Button>
        </div>
      )}
    </div>
  );
}
