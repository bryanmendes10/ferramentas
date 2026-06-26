import Link from "next/link";
import { Tool } from "@/lib/tools";

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={`/ferramenta/${tool.slug}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-indigo-300 hover:shadow-md"
    >
      <span className="text-3xl">{tool.icon}</span>
      <h3 className="mt-3 font-semibold text-slate-900 group-hover:text-indigo-600">
        {tool.name}
      </h3>
      <p className="mt-1 flex-1 text-sm text-slate-600">{tool.description}</p>
      <span className="mt-4 text-sm font-medium text-indigo-600 opacity-0 transition-opacity group-hover:opacity-100">
        Usar ferramenta →
      </span>
    </Link>
  );
}
