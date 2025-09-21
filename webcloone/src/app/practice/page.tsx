"use client";

import { useMemo, useState } from "react";
import { problems, type Problem } from "@/data/problems";

export default function PracticePage() {
  const [q, setQ] = useState("");
  const [diff, setDiff] = useState("all");

  const filtered = useMemo(() => {
    return problems.filter((p) => {
      const matchQ = p.title.toLowerCase().includes(q.toLowerCase()) || p.tags.join(" ").includes(q.toLowerCase());
      const matchD = diff === "all" || p.difficulty === diff;
      return matchQ && matchD;
    });
  }, [q, diff]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Practice</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <input className="rounded-md border px-3 py-2" placeholder="Search problems" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="rounded-md border px-3 py-2" value={diff} onChange={(e) => setDiff(e.target.value)}>
          <option value="all">All difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
      <div className="space-y-3">
        {filtered.map((p: Problem) => (
          <a key={p.id} href={`/practice/${p.id}`} className="block rounded-md border p-4 hover:bg-black/5">
            <div className="flex items-center justify-between">
              <div className="font-medium">{p.title}</div>
              <span className="text-xs rounded-full px-2 py-1 border capitalize">{p.difficulty}</span>
            </div>
            <div className="text-sm text-black/60">{p.tags.join(", ")}</div>
          </a>
        ))}
      </div>
    </div>
  );
}

