import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/ui/ToolCard";
import { AdInContent } from "@/components/ads/AdInContent";
import { categories, getToolsByCategory, ToolCategory } from "@/lib/tools";
import { siteConfig } from "@/lib/site-config";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(categories).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories[slug as ToolCategory];

  if (!category) return { title: "Categoria não encontrada" };

  return {
    title: `${category.name} Online Grátis`,
    description: category.description,
    openGraph: {
      title: `${category.name} | ${siteConfig.name}`,
      description: category.description,
    },
  };
}

export default async function CategoriaPage({ params }: Props) {
  const { slug } = await params;
  const category = categories[slug as ToolCategory];

  if (!category) notFound();

  const categoryTools = getToolsByCategory(slug as ToolCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8">
        <span className="text-5xl">{category.icon}</span>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">{category.name}</h1>
        <p className="mt-2 text-lg text-slate-600">{category.description}</p>
      </div>

      <AdInContent />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoryTools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
