"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "./theme-toggle";
import { Button } from "./ui";
import { ShieldCheck, MapPin } from "lucide-react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#simulation", label: "Simulation" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" }
];

import { getRole, clearRole } from "@/lib/auth";
import { useStore } from "@/lib/store";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [role, setRole] = useState<"user" | "admin" | null>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    const sync = () => setRole(getRole());
    sync();
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return (
    <nav className={`sticky top-0 z-50 transition-all ${scrolled ? "backdrop-blur-md bg-black/25 border-b border-white/10" : "bg-transparent"}`}>
      <div className="container flex items-center justify-between py-3 md:py-4">
        <Link href="#hero" className="flex items-center gap-2 focus-visible:ring-2 rounded-md">
          <span className="relative inline-flex items-center justify-center w-8 h-8 rounded-lg bg-brand text-white">
            <ShieldCheck className="w-5 h-5 absolute" />
            <MapPin className="w-3 h-3 absolute translate-x-2 translate-y-2 opacity-80" />
          </span>
          <span className="font-bold tracking-tight text-lg">TourGuard</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 rounded-md px-1">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/simulate" className="hidden sm:block">
            <Button aria-label="Open full simulation" className="shadow-[0_0_20px_rgba(107,92,246,0.35)]">Try the Simulation</Button>
          </Link>
          {role ? (
            <>
              <Link href={role === "admin" ? "/admin" : "/user"} className="hidden sm:block">
                <Button aria-label="Open dashboard" variant="outline">Dashboard</Button>
              </Link>
              <button aria-label="Logout" className="text-sm px-3 py-2 rounded-md hover:bg-muted/50" onClick={() => { try { const { clear } = (useStore as any).getState?.() || {}; clear?.(); } catch {}; clearRole(); location.href = "/login"; }}>Logout</button>
            </>
          ) : (
            <Link href="/login" className="hidden sm:block">
              <Button aria-label="Login" variant="ghost">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}


