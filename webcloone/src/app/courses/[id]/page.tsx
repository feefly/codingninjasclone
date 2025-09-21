import { notFound } from "next/navigation";
import type { Course } from "@/data/courses";
import { courses } from "@/data/courses";

export default function CourseDetail({ params }: { params: { id: string } }) {
  // Support friendly slugs used in navbar by mapping them to real course ids
  const aliasToId: Record<string, string> = {
    web: "web-genai",
    dsa: "dsa-cpp",
    ml: "ml-python",
    "system-design": "system-design",
    interview: "dsa-cpp",
    genai: "ml-python",
    "genai-nontech": "ml-python",
  };

  const resolvedId = aliasToId[params.id] ?? params.id;
  const course = courses.find((c) => c.id === resolvedId) as Course | undefined;
  if (!course) return notFound();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 md:grid-cols-2 items-start">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold">{course.title}</h1>
          {course.subtitle && <p className="text-black/70">{course.subtitle}</p>}
          {course.description && <p className="text-black/70">{course.description}</p>}
          <div className="flex items-center gap-4 text-sm text-black/70">
            <span>★ {course.rating.toFixed(1)}</span>
            <span>{course.lessons}+ lessons</span>
            <span>{course.durationWeeks} weeks</span>
            <span className="capitalize">{course.level}</span>
          </div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="font-medium mb-2">Enroll Now</div>
          <div className="grid gap-3">
            <input placeholder="Name" className="rounded-md border px-3 py-2" />
            <input placeholder="Email" className="rounded-md border px-3 py-2" />
            <input placeholder="Phone" className="rounded-md border px-3 py-2" />
            <button className="rounded-md bg-black text-white px-4 py-2 text-sm hover:bg-black/85">Request Callback</button>
          </div>
        </div>
      </section>

      {course.curriculum && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Curriculum</h2>
          <div className="divide-y rounded-md border">
            {course.curriculum.map((sec) => (
              <details key={sec.title} className="p-4 group" open>
                <summary className="cursor-pointer text-sm font-medium">
                  {sec.title}
                </summary>
                <ul className="mt-3 list-disc pl-5 text-sm text-black/80">
                  {sec.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
      )}

      {course.mentors && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Mentors</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {course.mentors.map((m) => (
              <div key={m.name} className="rounded-lg border p-4">
                <div className="h-20 w-20 rounded-full bg-orange-100" />
                <div className="mt-3 font-medium">{m.name}</div>
                <div className="text-sm text-black/60">{m.title}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


