"use client";

import { useState } from "react";
import Link from "next/link";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
 <>
    <button
      onClick={() => setOpen(true)}
      className="md:hidden p-2"
      aria-label="Open menu"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    {open && (
      <div className="fixed inset-0 z-50 md:hidden">
        <div className="fixed inset-0 bg-black/50" onClick={() => setOpen(false)} />
        <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl">
          <div className="flex items-center justify-between p-4 border-b">
            <span className="font-semibold">Menu</span>
            <button onClick={() => setOpen(false)} className="p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="p-4 space-y-4">
            <Link href="/explore" className="block py-2 text-lg font-medium" onClick={() => setOpen(false)}>Job Bootcamp</Link>
            <Link href="/explore" className="block py-2 text-lg font-medium" onClick={() => setOpen(false)}>IIT Certifications</Link>
            <Link href="/explore" className="block py-2 text-lg font-medium" onClick={() => setOpen(false)}>New Launches</Link>
            <div className="pt-4 border-t space-y-2">
              <Link href="/login" className="block w-full text-center py-2 border rounded-md" onClick={() => setOpen(false)}>Login</Link>
              <Link href="/pricing" className="block w-full text-center py-2 bg-orange-500 text-white rounded-md" onClick={() => setOpen(false)}>Request callback</Link>
            </div>
          </nav>
        </div>
      </div>
    )}
  </>
  );
}
