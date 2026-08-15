"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import clsx from "clsx";

type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      { label: "Overview", href: "/about/overview" },
      { label: "Team", href: "/about/team" },
      { label: "Advisory Council", href: "/about/advisory" },
      { label: "Agenda", href: "/about/agenda" },
      { label: "Summit Resolution", href: "/about/resolution" },
      { label: "5-Year Plan", href: "/about/five-year-plan" },
      { label: "Partnership Framework", href: "/about/partnership" },
    ],
  },
  { label: "Programme", href: "/about/agenda" },
  { label: "Regional Focus", href: "/#regional-focus" },
  { label: "Speakers", href: "/#speakers" },
  {
    label: "Media & Publications",
    children: [
      { label: "Books", href: "/media/books" },
      { label: "Research", href: "/media/research" },
      { label: "Reports", href: "/media/reports" },
      { label: "Videos & Images", href: "/media/videos" },
      { label: "Articles", href: "/media/articles" },
    ],
  },
  { label: "Engage", href: "/#engage" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all",
        scrolled
          ? "bg-white/85 backdrop-blur border-b border-ink-100"
          : "bg-white border-b border-transparent"
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-accent-600 text-white text-sm">
            GV
          </span>
          <span className="text-ink-900">Global Voices Summit</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setActiveMenu(item.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button
                  className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900 hover:bg-ink-50"
                  onClick={() => setActiveMenu(activeMenu === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4 opacity-60" />
                </button>
                <div
                  className={clsx(
                    "absolute left-0 top-full pt-1 transition",
                    activeMenu === item.label ? "opacity-100 visible" : "opacity-0 invisible"
                  )}
                >
                  <div className="min-w-[220px] rounded-xl border border-ink-100 bg-white p-2 shadow-lg">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block rounded-md px-3 py-2 text-sm text-ink-700 hover:bg-ink-50 hover:text-ink-900"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900 hover:bg-ink-50"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Link href="/#donate" className="btn-donate">Donate</Link>
          <Link href="/#register" className="btn-primary">Register</Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden rounded-md p-2 text-ink-700 hover:bg-ink-50"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden border-t border-ink-100 bg-white">
          <div className="container-x py-3">
            {NAV.map((item) => (
              <div key={item.label} className="border-b border-ink-100 py-2 last:border-0">
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer items-center justify-between py-2 text-sm font-medium text-ink-800">
                      {item.label}
                      <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                    </summary>
                    <div className="pl-3 pb-2 space-y-1">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm text-ink-600 hover:bg-ink-50"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link
                    href={item.href!}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm font-medium text-ink-800"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="flex gap-2 py-4">
              <Link href="/#donate" className="btn-donate flex-1">Donate</Link>
              <Link href="/#register" className="btn-primary flex-1">Register</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}