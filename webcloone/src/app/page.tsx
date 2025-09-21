import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section (dark gradient + form) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="relative grid gap-10 lg:grid-cols-2 p-8 sm:p-12 lg:p-16">
          <div className="space-y-6">
            <Badge tone="success" className="bg-green-500/20 text-green-300 border border-green-500/30">Restricted by opportunities?</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Get the tech career you deserve. <span className="text-orange-400">Faster.</span>
            </h1>
            <ul className="space-y-4 text-white/90">
              <li className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-green-400 flex-shrink-0" />
                <span className="text-lg">128% average hike via our placement cell</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-green-400 flex-shrink-0" />
                <span className="text-lg">1.5 Lac+ learners cracked top tech companies</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-green-400 flex-shrink-0" />
                <span className="text-lg">1,400+ alumni in MAANG & unicorn startups</span>
              </li>
            </ul>
            <div className="flex gap-4 pt-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Explore Courses
              </button>
              <button className="border border-white/30 hover:bg-white/10 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Watch Demo
              </button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-8 shadow-2xl">
              <div className="text-2xl font-bold mb-6 text-center">Let's find the right course for you</div>
              <form className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-white/90">Experience Level</label>
                  <div className="space-y-2">
                    {[
                      "Working Professional - Technical Roles",
                      "Working Professional - Non Technical", 
                      "College Student - Final Year",
                      "College Student - 1st to Pre-final Year",
                      "Others",
                    ].map((label) => (
                      <label key={label} className="flex items-center gap-3 text-sm text-white/90 cursor-pointer hover:text-white">
                        <input type="radio" name="exp" className="accent-orange-500" />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-white/90">Select topic of interest</label>
                  <select className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option>Web Development</option>
                    <option>Data Structures & Algorithms</option>
                    <option>Python & Machine Learning</option>
                    <option>System Design</option>
                  </select>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input 
                    placeholder="Full Name" 
                    className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500" 
                  />
                  <input 
                    placeholder="Phone Number" 
                    className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500" 
                  />
                </div>
                <input 
                  placeholder="Email Address" 
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500" 
                />
                <button className="w-full rounded-lg bg-orange-500 hover:bg-orange-600 px-6 py-3 font-semibold text-white transition-colors">
                  Get Free Career Guidance →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Popular Learning Tracks</h2>
          <p className="text-black/70">Choose your path to success</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Data Structures & Algorithms", href: "/courses/dsa", icon: "🧮", students: "50K+", duration: "16 weeks" },
            { title: "Full‑Stack Web Development", href: "/courses/web", icon: "🌐", students: "40K+", duration: "24 weeks" },
            { title: "Python & Machine Learning", href: "/courses/ml", icon: "🤖", students: "30K+", duration: "20 weeks" },
            { title: "Interview Preparation", href: "/courses/interview", icon: "💼", students: "25K+", duration: "8 weeks" },
          ].map((c) => (
            <Link key={c.title} href={c.href} className="group rounded-xl border p-6 hover:shadow-lg hover:border-orange-300 transition-all duration-300">
              <div className="text-4xl mb-4">{c.icon}</div>
              <div className="font-semibold text-lg mb-2 group-hover:text-orange-600 transition-colors">{c.title}</div>
              <div className="text-sm text-black/60 space-y-1">
                <div>{c.students} students</div>
                <div>{c.duration}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Placement Rate", value: "95%", icon: "🎯" },
            { label: "Companies Hiring", value: "1200+", icon: "🏢" },
            { label: "Average Salary Hike", value: "128%", icon: "📈" },
            { label: "Students Placed", value: "1.5 L+", icon: "👥" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-3xl font-bold text-orange-600 mb-1">{s.value}</div>
              <div className="text-sm text-black/70 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Featured Courses</h2>
          <p className="text-black/70">Choose from our most popular courses</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Full Stack Web Development", mentor: "Ankush Singla", rating: 4.8, lessons: 120, price: "₹19,999", image: "bg-gradient-to-br from-blue-100 to-blue-200" },
            { title: "Data Structures & Algorithms", mentor: "Parikh Jain", rating: 4.7, lessons: 90, price: "₹14,999", image: "bg-gradient-to-br from-green-100 to-green-200" },
            { title: "Python & Machine Learning", mentor: "Kartik Mathur", rating: 4.6, lessons: 110, price: "₹24,999", image: "bg-gradient-to-br from-purple-100 to-purple-200" },
            { title: "System Design", mentor: "Nishant Chahar", rating: 4.5, lessons: 40, price: "₹12,999", image: "bg-gradient-to-br from-orange-100 to-orange-200" },
            { title: "Interview Preparation", mentor: "Kunal Kushwaha", rating: 4.9, lessons: 60, price: "₹9,999", image: "bg-gradient-to-br from-pink-100 to-pink-200" },
            { title: "Android Development", mentor: "Aman Dhattarwal", rating: 4.4, lessons: 80, price: "₹16,999", image: "bg-gradient-to-br from-indigo-100 to-indigo-200" },
          ].map((course, i) => (
            <Card key={i} className="group hover:shadow-lg transition-shadow duration-300">
              <div className={`h-48 w-full rounded-t-lg ${course.image}`} />
              <div className="p-4 space-y-3">
                <h3 className="font-semibold text-lg group-hover:text-orange-600 transition-colors">{course.title}</h3>
                <div className="flex items-center justify-between text-sm text-black/60">
                  <span>Mentor: {course.mentor}</span>
                  <Rating value={course.rating} />
                </div>
                <div className="text-sm text-black/60">{course.lessons}+ lessons • Projects • Certificate</div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xl font-bold text-orange-600">{course.price}</span>
                  <Link href="/courses/web-genai" className="text-sm underline underline-offset-4 hover:text-orange-600">View Details</Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Banner */}
      <section className="rounded-2xl border bg-gradient-to-r from-orange-100 to-orange-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xl font-semibold">Scholarships and EMI options available</div>
          <div className="text-black/70 text-sm">Get financial help to kickstart your learning journey</div>
        </div>
        <Link href="/courses" className="rounded-md bg-black text-white px-4 py-2 text-sm hover:bg-black/85">Explore Pricing</Link>
      </section>

      {/* FAQs */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold">FAQs</h2>
        <div className="divide-y rounded-md border">
          {[
            { q: "Do you provide placement assistance?", a: "Yes, with interview prep and referrals." },
            { q: "Is prior coding knowledge required?", a: "No, beginner tracks start from scratch." },
            { q: "Are EMI options available?", a: "Yes, we offer flexible EMI plans." },
          ].map((f) => (
            <details key={f.q} className="p-4 group">
              <summary className="cursor-pointer text-sm font-medium">{f.q}</summary>
              <p className="mt-2 text-sm text-black/70">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Student Success Stories</h2>
          <p className="text-black/70">Real stories from our alumni</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { 
              quote: "Coding Ninjas helped me transition from a non-tech background to landing a job at Google. The structured curriculum and mentor support made all the difference.", 
              name: "Priya Sharma", 
              role: "Software Engineer @ Google",
              image: "bg-gradient-to-br from-blue-100 to-blue-200"
            },
            { 
              quote: "The DSA course was exceptional. I went from struggling with basic arrays to solving complex problems confidently. Now I'm working at Microsoft!", 
              name: "Rahul Kumar", 
              role: "SDE @ Microsoft",
              image: "bg-gradient-to-br from-green-100 to-green-200"
            },
            { 
              quote: "The web development track gave me hands-on experience with real projects. I built a portfolio that impressed recruiters and got multiple offers.", 
              name: "Sneha Patel", 
              role: "Full Stack Developer @ Amazon",
              image: "bg-gradient-to-br from-purple-100 to-purple-200"
            },
          ].map((testimonial, i) => (
            <Card key={i} className="group hover:shadow-lg transition-shadow duration-300">
              <div className="p-6 space-y-4">
                <div className={`w-16 h-16 rounded-full ${testimonial.image} mx-auto`} />
                <p className="text-sm text-black/80 italic text-center">
                  "{testimonial.quote}"
                </p>
                <div className="text-center">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-black/60">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
