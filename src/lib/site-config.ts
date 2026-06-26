export const siteConfig = {
  name: "Ferramentas Online",
  description:
    "Calculadoras, conversores e geradores de texto gratuitos. Ferramentas online rápidas, sem cadastro e 100% grátis.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://seusite.com.br",
  locale: "pt-BR",
  author: "Ferramentas Online",
  keywords: [
    "ferramentas online",
    "calculadora online",
    "conversor",
    "gerador de senha",
    "ferramentas gratuitas",
  ],
};

export const adsenseConfig = {
  clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",
  slots: {
    header: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HEADER || "",
    sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "",
    inContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT || "",
    footer: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER || "",
  },
  enabled: Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID),
};
