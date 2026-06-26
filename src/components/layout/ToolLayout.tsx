import Link from "next/link";
import { ReactNode } from "react";
import { Tool, categories } from "@/lib/tools";
import { AdInContent } from "@/components/ads/AdInContent";
import { AdSidebar } from "@/components/ads/AdSidebar";

interface ToolLayoutProps {
  tool: Tool;
  children: ReactNode;
}

export function ToolLayout({ tool, children }: ToolLayoutProps) {
  const category = categories[tool.category];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav className="mb-6 text-sm text-slate-500">
        <Link href="/" className="hover:text-indigo-600">
          Início
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/categoria/${tool.category}`} className="hover:text-indigo-600">
          {category.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900">{tool.name}</span>
      </nav>

      <div className="flex gap-8">
        <div className="min-w-0 flex-1">
          <div className="mb-6">
            <span className="text-4xl">{tool.icon}</span>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">{tool.name}</h1>
            <p className="mt-2 text-slate-600">{tool.description}</p>
          </div>

          <AdInContent />

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            {children}
          </div>

          <AdInContent />
        </div>

        <AdSidebar />
      </div>
    </div>
  );
}
