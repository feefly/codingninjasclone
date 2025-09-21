"use client";

import { useMemo, useState } from "react";
import type { Course } from "@/data/courses";
import { courses } from "@/data/courses";

export default function CoursesPage() {
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState<string>("all");
  const [level, setLevel] = useState<string>("all");

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesQuery = c.title.toLowerCase().includes(query.toLowerCase());
      const matchesTrack = track === "all" || c.track === track;
      const matchesLevel = level === "all" || c.level === level;
      return matchesQuery && matchesTrack && matchesLevel;
    });
  }, [query, track, level]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">All Courses</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <input
          placeholder="Search courses"
          className="rounded-md border px-3 py-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="rounded-md border px-3 py-2" value={track} onChange={(e) => setTrack(e.target.value)}>
          <option value="all">All Tracks</option>
          <option value="web">Web</option>
          <option value="dsa">DSA</option>
          <option value="ml">ML</option>
          <option value="system-design">System Design</option>
        </select>
        <select className="rounded-md border px-3 py-2" value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="all">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c: Course) => (
          <div key={c.id} className="rounded-lg border p-4 space-y-2">
            <div className="h-28 w-full rounded-md bg-orange-100" />
            <div className="font-medium">{c.title}</div>
            <div className="text-sm text-black/60 capitalize">{c.track} • {c.level}</div>
            <div className="text-sm text-black/60">{c.lessons}+ lessons • {c.durationWeeks} weeks</div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-semibold">{c.rating.toFixed(1)} ★</span>
              <a href={`/courses/${c.id}`} className="text-sm underline underline-offset-4">View</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

