import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { toolComponents } from "@/components/tools";
import { getToolBySlug, tools } from "@/lib/tools";
import { siteConfig } from "@/lib/site-config";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) return { title: "Ferramenta não encontrada" };

  return {
    title: tool.name,
    description: tool.description,
    keywords: tool.keywords,
    openGraph: {
      title: `${tool.name} | ${siteConfig.name}`,
      description: tool.description,
    },
  };
}

export default async function FerramentaPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) notFound();

  const ToolComponent = toolComponents[slug];

  if (!ToolComponent) notFound();

  return (
    <ToolLayout tool={tool}>
      <ToolComponent />
    </ToolLayout>
  );
}
