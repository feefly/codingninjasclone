import type { Metadata } from "next";
import Link from "next/link";
import { MegaMenu, IITMenu, NewLaunchesMenu } from "@/components/nav/MegaMenu";
import { MobileMenu } from "@/components/nav/MobileMenu";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Webcloone | Coding Ninjas Clone",
    template: "%s | Webcloone",
  },
  description: "Learn coding with structured courses, mentors, and practice — inspired by Coding Ninjas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="sticky top-0 z-40 border-b border-black/10 bg-[var(--background)]/80 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="flex items-center gap-2" aria-label="Coding Ninjas Home">
                <img src="/codingninjas.svg" alt="Coding Ninjas" className="h-6 w-auto" />
              </Link>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <MegaMenu />
                <IITMenu />
                <NewLaunchesMenu />
              </nav>
              <div className="flex items-center gap-3">
                <Link href="/login" className="hidden sm:block rounded-md border px-3 py-1.5 text-sm hover:bg-black/5">Login</Link>
                <Link href="/pricing" className="hidden sm:block rounded-md bg-orange-500 text-white px-3 py-1.5 text-sm hover:bg-orange-600">Request callback</Link>
                <MobileMenu />
              </div>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          {children}
        </main>
        <footer className="border-top border-black/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 text-sm text-black/80">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="font-semibold mb-3">Webcloone</div>
                <p className="text-black/60">Structured learning, mentorship, and practice to become job‑ready.</p>
              </div>
              <div>
                <div className="font-semibold mb-3">Courses</div>
                <ul className="space-y-2">
                  <li><Link href="/courses" className="hover:underline underline-offset-4">All Courses</Link></li>
                  <li><Link href="/courses/dsa" className="hover:underline underline-offset-4">DSA</Link></li>
                  <li><Link href="/courses/web" className="hover:underline underline-offset-4">Web Development</Link></li>
                  <li><Link href="/courses/ml" className="hover:underline underline-offset-4">Python & ML</Link></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold mb-3">Practice</div>
                <ul className="space-y-2">
                  <li><Link href="/practice" className="hover:underline underline-offset-4">Problems</Link></li>
                  <li><Link href="/events" className="hover:underline underline-offset-4">Events</Link></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold mb-3">Company</div>
                <ul className="space-y-2">
                  <li><Link href="/about" className="hover:underline underline-offset-4">About</Link></li>
                  <li><Link href="/contact" className="hover:underline underline-offset-4">Contact</Link></li>
                  <li><Link href="/privacy" className="hover:underline underline-offset-4">Privacy</Link></li>
                  <li><Link href="/terms" className="hover:underline underline-offset-4">Terms</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between border-t pt-6 text-black/60">
              <p>© {new Date().getFullYear()} Webcloone. Educational demo.</p>
              <p>Built with Next.js</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
