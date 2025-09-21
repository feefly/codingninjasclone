import { notFound } from "next/navigation";
import { problems } from "@/data/problems";

export default function ProblemDetail({ params }: { params: { id: string } }) {
  const p = problems.find((x) => x.id === params.id);
  if (!p) return notFound();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{p.title}</h1>
      <div className="text-sm text-black/60">{p.difficulty.toUpperCase()} • {p.tags.join(", ")}</div>
      <pre className="rounded-md border bg-black/5 p-4 whitespace-pre-wrap text-sm">{p.statement}</pre>
    </div>
  );
}


