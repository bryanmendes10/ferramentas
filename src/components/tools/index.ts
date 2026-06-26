import { ComponentType } from "react";
import { CalculadoraImc } from "./CalculadoraImc";
import { CalculadoraPorcentagem } from "./CalculadoraPorcentagem";
import { CalculadoraJurosCompostos } from "./CalculadoraJurosCompostos";
import { CalculadoraIdade } from "./CalculadoraIdade";
import { ConversorBase64 } from "./ConversorBase64";
import { ConversorUnidades } from "./ConversorUnidades";
import { FormatadorJson } from "./FormatadorJson";
import { GeradorSenha } from "./GeradorSenha";
import { GeradorUuid } from "./GeradorUuid";
import { GeradorLoremIpsum } from "./GeradorLoremIpsum";
import { ContadorCaracteres } from "./ContadorCaracteres";
import { RemoverAcentos } from "./RemoverAcentos";
import { TransformarTexto } from "./TransformarTexto";

export const toolComponents: Record<string, ComponentType> = {
  "calculadora-imc": CalculadoraImc,
  "calculadora-porcentagem": CalculadoraPorcentagem,
  "calculadora-juros-compostos": CalculadoraJurosCompostos,
  "calculadora-idade": CalculadoraIdade,
  "conversor-base64": ConversorBase64,
  "conversor-unidades": ConversorUnidades,
  "formatador-json": FormatadorJson,
  "gerador-senha": GeradorSenha,
  "gerador-uuid": GeradorUuid,
  "gerador-lorem-ipsum": GeradorLoremIpsum,
  "contador-caracteres": ContadorCaracteres,
  "remover-acentos": RemoverAcentos,
  "transformar-texto": TransformarTexto,
};
