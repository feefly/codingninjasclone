"use client";

import Link from "next/link";
import { useState } from "react";

type Item = { label: string; href: string };
type Section = { title: string; items: Item[] };

const jobBootcamp: Section = {
  title: "Job Bootcamp",
  items: [
    { label: "Full Stack Web Development", href: "/courses/web" },
    { label: "Data Structures & Algorithms", href: "/courses/dsa" },
    { label: "System Design", href: "/courses/system-design" },
    { label: "Interview Preparation", href: "/courses/interview" },
  ],
};

const iitCerts: Section = {
  title: "IIT Certifications",
  items: [
    { label: "GenAI & Multi‑Agent Systems", href: "/courses/genai" },
    { label: "GenAI for Non‑Tech Professionals", href: "/courses/genai-nontech" },
    { label: "Data Science with GenAI", href: "/courses/ml" },
  ],
};

const newLaunches: Section = {
  title: "New Launches",
  items: [
    { label: "Latest Programs", href: "/explore" },
  ],
};

export function MegaMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen((v) => !v)} className="text-sm hover:underline underline-offset-4">Job Bootcamp ▾</button>
      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute left-0 mt-3 w-[720px] max-w-[90vw] rounded-xl border bg-white shadow-lg p-4 grid grid-cols-3 gap-4"
        >
          {[jobBootcamp, iitCerts, newLaunches].map((s) => (
            <div key={s.title} className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wide text-black/60">
                {s.title}
              </div>
              <ul className="space-y-2">
                {s.items.map((it) => (
                  <li key={it.label}>
                    <Link
                      href={it.href}
                      className="block rounded-md px-2 py-1 text-sm hover:bg-black/5"
                      onClick={() => setOpen(false)}
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function IITMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen((v) => !v)} className="text-sm hover:underline underline-offset-4">IIT Certifications ▾</button>
      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute left-0 mt-3 w-[600px] max-w-[90vw] rounded-xl border bg-white shadow-lg p-4 grid grid-cols-2 gap-4"
        >
          {[iitCerts, newLaunches].map((s) => (
            <div key={s.title} className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wide text-black/60">{s.title}</div>
              <ul className="space-y-2">
                {s.items.map((it) => (
                  <li key={it.label}>
                    <Link href={it.href} className="block rounded-md px-2 py-1 text-sm hover:bg-black/5" onClick={() => setOpen(false)}>
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function NewLaunchesMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen((v) => !v)} className="text-sm hover:underline underline-offset-4">New Launches ▾</button>
      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute left-0 mt-3 w-[320px] max-w-[90vw] rounded-xl border bg-white shadow-lg p-4"
        >
          <ul className="space-y-2">
            {newLaunches.items.map((it) => (
              <li key={it.label}>
                <Link href={it.href} className="block rounded-md px-2 py-1 text-sm hover:bg-black/5" onClick={() => setOpen(false)}>
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}


