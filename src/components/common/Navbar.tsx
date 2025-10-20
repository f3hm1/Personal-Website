"use client";
import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, SITE_NAME } from "@/utils/constants";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 dark:bg-gray-900/80">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-primary">
          {SITE_NAME}
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary">
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-800 border-t">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="block px-6 py-3 border-b">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
