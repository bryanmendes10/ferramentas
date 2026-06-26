export type ToolCategory = "calculadoras" | "conversores" | "geradores" | "texto";

export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
  keywords: string[];
}

export const categories: Record<
  ToolCategory,
  { name: string; description: string; icon: string }
> = {
  calculadoras: {
    name: "Calculadoras",
    description: "Calcule IMC, porcentagens, juros compostos e muito mais.",
    icon: "🧮",
  },
  conversores: {
    name: "Conversores",
    description: "Converta unidades, Base64, JSON e outros formatos.",
    icon: "🔄",
  },
  geradores: {
    name: "Geradores",
    description: "Gere senhas seguras, UUIDs, Lorem Ipsum e mais.",
    icon: "✨",
  },
  texto: {
    name: "Texto",
    description: "Manipule, conte e transforme textos facilmente.",
    icon: "📝",
  },
};

export const tools: Tool[] = [
  {
    slug: "calculadora-imc",
    name: "Calculadora de IMC",
    description: "Calcule seu Índice de Massa Corporal e descubra sua classificação.",
    category: "calculadoras",
    icon: "⚖️",
    keywords: ["imc", "peso", "altura", "massa corporal"],
  },
  {
    slug: "calculadora-porcentagem",
    name: "Calculadora de Porcentagem",
    description: "Calcule porcentagens, aumentos, descontos e diferenças percentuais.",
    category: "calculadoras",
    icon: "📊",
    keywords: ["porcentagem", "desconto", "aumento"],
  },
  {
    slug: "calculadora-juros-compostos",
    name: "Juros Compostos",
    description: "Simule investimentos e empréstimos com juros compostos.",
    category: "calculadoras",
    icon: "💰",
    keywords: ["juros", "investimento", "finanças"],
  },
  {
    slug: "calculadora-idade",
    name: "Calculadora de Idade",
    description: "Descubra sua idade exata em anos, meses e dias.",
    category: "calculadoras",
    icon: "🎂",
    keywords: ["idade", "aniversário", "data nascimento"],
  },
  {
    slug: "conversor-base64",
    name: "Conversor Base64",
    description: "Codifique e decodifique textos em Base64.",
    category: "conversores",
    icon: "🔐",
    keywords: ["base64", "encode", "decode"],
  },
  {
    slug: "conversor-unidades",
    name: "Conversor de Unidades",
    description: "Converta km/milhas, kg/libras, °C/°F e muito mais.",
    category: "conversores",
    icon: "📏",
    keywords: ["unidades", "conversão", "medidas"],
  },
  {
    slug: "formatador-json",
    name: "Formatador JSON",
    description: "Formate, valide e minifique JSON de forma rápida.",
    category: "conversores",
    icon: "{ }",
    keywords: ["json", "formatar", "validar"],
  },
  {
    slug: "gerador-senha",
    name: "Gerador de Senhas",
    description: "Crie senhas seguras e personalizadas instantaneamente.",
    category: "geradores",
    icon: "🔑",
    keywords: ["senha", "password", "segurança"],
  },
  {
    slug: "gerador-uuid",
    name: "Gerador de UUID",
    description: "Gere identificadores UUID v4 únicos.",
    category: "geradores",
    icon: "🆔",
    keywords: ["uuid", "guid", "identificador"],
  },
  {
    slug: "gerador-lorem-ipsum",
    name: "Gerador Lorem Ipsum",
    description: "Gere textos placeholder para seus projetos.",
    category: "geradores",
    icon: "📄",
    keywords: ["lorem ipsum", "placeholder", "texto"],
  },
  {
    slug: "contador-caracteres",
    name: "Contador de Caracteres",
    description: "Conte caracteres, palavras, linhas e parágrafos.",
    category: "texto",
    icon: "🔢",
    keywords: ["contador", "caracteres", "palavras"],
  },
  {
    slug: "remover-acentos",
    name: "Remover Acentos",
    description: "Remova acentos e caracteres especiais do texto.",
    category: "texto",
    icon: "🔤",
    keywords: ["acentos", "normalizar", "slug"],
  },
  {
    slug: "transformar-texto",
    name: "Transformar Texto",
    description: "Converta para maiúsculas, minúsculas, título e inverta texto.",
    category: "texto",
    icon: "🔠",
    keywords: ["maiúsculas", "minúsculas", "capitalizar"],
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return tools.filter((t) => t.category === category);
}
