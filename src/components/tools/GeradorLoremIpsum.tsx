"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";

const loremWords = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
  "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
  "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
  "deserunt", "mollit", "anim", "id", "est", "laborum",
];

function gerarParagrafo(): string {
  const tamanho = 40 + Math.floor(Math.random() * 30);
  const palavras = Array.from(
    { length: tamanho },
    () => loremWords[Math.floor(Math.random() * loremWords.length)]
  );
  palavras[0] = palavras[0].charAt(0).toUpperCase() + palavras[0].slice(1);
  return palavras.join(" ") + ".";
}

export function GeradorLoremIpsum() {
  const [tipo, setTipo] = useState("paragrafos");
  const [quantidade, setQuantidade] = useState("3");
  const [texto, setTexto] = useState("");

  function gerar() {
    const qtd = Math.min(Math.max(parseInt(quantidade) || 1, 1), 20);

    if (tipo === "paragrafos") {
      setTexto(Array.from({ length: qtd }, () => gerarParagrafo()).join("\n\n"));
    } else if (tipo === "palavras") {
      setTexto(
        Array.from({ length: qtd }, () => loremWords[Math.floor(Math.random() * loremWords.length)]).join(" ")
      );
    } else {
      setTexto(Array.from({ length: qtd }, () => gerarParagrafo()).join(" "));
    }
  }

  function copiar() {
    navigator.clipboard.writeText(texto);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Tipo"
          options={[
            { value: "paragrafos", label: "Parágrafos" },
            { value: "palavras", label: "Palavras" },
            { value: "sentencas", label: "Sentenças" },
          ]}
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        />
        <Input
          label="Quantidade (máx. 20)"
          type="number"
          min={1}
          max={20}
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
        />
      </div>

      <Button onClick={gerar}>Gerar Lorem Ipsum</Button>

      {texto && (
        <div className="space-y-2">
          <Textarea label="Texto gerado" value={texto} readOnly rows={10} />
          <Button variant="outline" size="sm" onClick={copiar}>
            Copiar
          </Button>
        </div>
      )}
    </div>
  );
}
