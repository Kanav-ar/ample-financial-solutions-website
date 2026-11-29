"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Landmark, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "Management Team", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const contactIsActive =
    pathname === "/contact" || pathname.startsWith("/contact/");

  const getLinkClass = (href: string, mobile = false) => {
    const active = isActive(href);

    return `${
      mobile ? "block w-full rounded-lg px-4 py-3" : "rounded-lg px-3 py-2"
    } transition-colors duration-200 ${
      active
        ? "bg-[#e9dfcb] font-semibold text-[#172b42]"
        : "text-slate-600 hover:bg-[#eee9df] hover:text-[#a47b40]"
    }`;
  };

  const contactClass = (mobile = false) => {
    return `${
      mobile ? "flex w-full justify-center" : "inline-flex"
    } items-center gap-2 rounded-lg px-4 py-3 font-medium transition-colors duration-200 ${
      contactIsActive
        ? "bg-[#a47b40] text-white"
        : "bg-[#172b42] text-white hover:bg-[#263f59]"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#f8f7f3]/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="flex min-h-[76px] items-center justify-between gap-4 py-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
            aria-label="Ample Financial Solutions home"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#172b42] text-[#e3c797]">
              <Landmark size={23} />
            </span>

            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-tight text-[#172b42] sm:text-base">
                Ample Financial Solutions
              </span>

              <span className="block text-[9px] leading-4 tracking-[0.08em] text-slate-500 sm:text-[10px]">
                Platform for seeking funds from bank finance, IPO addressing
                insolvency issues{" "}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-2 text-sm font-medium lg:flex"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={getLinkClass(link.href)}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              aria-current={contactIsActive ? "page" : undefined}
              className={`${contactClass()} ml-1`}
            >
              Contact Us
              <ArrowUpRight size={16} />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#172b42] transition-colors hover:bg-[#eee9df] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a47b40] lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-slate-200 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={getLinkClass(link.href, true)}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                aria-current={contactIsActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`${contactClass(true)} mt-1`}
              >
                Contact Us
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
