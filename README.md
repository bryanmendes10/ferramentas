# Ferramentas Online - Site de Ferramentas Gratuitas

Site completo em Next.js + Tailwind CSS com calculadoras, conversores, geradores de texto e integração com Google AdSense.

## Ferramentas incluídas

### Calculadoras
- Calculadora de IMC
- Calculadora de Porcentagem
- Juros Compostos
- Calculadora de Idade

### Conversores
- Conversor Base64
- Conversor de Unidades (comprimento, peso, temperatura)
- Formatador JSON

### Geradores
- Gerador de Senhas
- Gerador de UUID
- Gerador Lorem Ipsum

### Texto
- Contador de Caracteres
- Remover Acentos
- Transformar Texto

## Começando

```bash
# Instalar dependências (já feito se clonou o projeto)
npm install

# Copiar variáveis de ambiente
cp .env.example .env.local

# Editar .env.local com suas chaves

# Desenvolvimento
npm run dev

# Build de produção
npm run build
npm start
```

## Configuração do Google AdSense

1. Copie `.env.example` para `.env.local`
2. Preencha as variáveis:

```env
NEXT_PUBLIC_SITE_URL=https://seudominio.com.br
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_ADSENSE_SLOT_HEADER=1234567890
NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR=1234567891
NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT=1234567892
NEXT_PUBLIC_ADSENSE_SLOT_FOOTER=1234567893
```

3. No painel AdSense, crie unidades de anúncio para cada posição:
   - **Header**: Banner horizontal (728x90 ou responsivo)
   - **Sidebar**: Vertical (160x600 ou 300x600)
   - **In-Content**: Retângulo médio (300x250) ou responsivo
   - **Footer**: Banner horizontal

4. O arquivo `ads.txt` é gerado automaticamente em `/ads.txt`

5. Páginas de **Privacidade** e **Termos** já incluídas (exigidas pelo AdSense)

## Posições de anúncios

| Posição | Componente | Onde aparece |
|---------|-----------|--------------|
| Header | `AdHeader` | Topo, abaixo do menu |
| Sidebar | `AdSidebar` | Lateral direita (desktop) |
| In-Content | `AdInContent` | Entre conteúdo nas páginas |
| Footer | `AdFooter` | Acima do rodapé |

Sem as chaves configuradas, placeholders visuais são exibidos indicando onde os anúncios aparecerão.

## Estrutura do projeto

```
src/
├── app/                    # Páginas (App Router)
│   ├── ferramenta/[slug]/  # Páginas dinâmicas das ferramentas
│   ├── categoria/[slug]/   # Páginas de categorias
│   ├── ads.txt/            # ads.txt para AdSense
│   ├── sitemap.ts          # Sitemap automático
│   └── robots.ts           # robots.txt
├── components/
│   ├── ads/                # Componentes AdSense
│   ├── layout/             # Header, Footer, ToolLayout
│   ├── tools/              # Componentes das ferramentas
│   └── ui/                 # Componentes reutilizáveis
└── lib/
    ├── site-config.ts      # Configuração do site e AdSense
    └── tools.ts            # Registro de ferramentas
```

## Adicionar nova ferramenta

1. Crie o componente em `src/components/tools/`
2. Registre em `src/components/tools/index.ts`
3. Adicione os metadados em `src/lib/tools.ts`

## Deploy

Compatível com Vercel, Netlify ou qualquer host que suporte Next.js.

Configure as variáveis de ambiente no painel do provedor de hospedagem.

## Licença

MIT
