import Link from "next/link";

export default function ExplorePage() {
  const sections = [
    {
      title: "Job Bootcamps",
      items: [
        { title: "Full Stack Web Development", href: "/courses/web" },
        { title: "Data Structures & Algorithms", href: "/courses/dsa" },
        { title: "System Design", href: "/courses/system-design" },
      ],
    },
    {
      title: "IIT Certifications",
      items: [
        { title: "GenAI & Multi‑Agent Systems", href: "/courses/ml" },
        { title: "Data Science with GenAI", href: "/courses/ml" },
      ],
    },
    {
      title: "New Launches",
      items: [
        { title: "GenAI for Non‑Tech Professionals", href: "/courses/ml" },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Explore Programs</h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((sec) => (
          <div key={sec.title} className="rounded-xl border p-6">
            <div className="mb-4 text-lg font-semibold">{sec.title}</div>
            <ul className="space-y-3">
              {sec.items.map((it) => (
                <li key={it.title}>
                  <Link href={it.href} className="hover:underline underline-offset-4">
                    {it.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

