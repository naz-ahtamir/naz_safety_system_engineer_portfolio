"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/about", label: "ABOUT", external: false },
  { href: "/activities", label: "ACTIVITIES", external: false },
  { href: "/projects", label: "PROJECTS", external: false },
  { href: "/contacts", label: "CONTACTS", external: false },
  { href: "/ATS_CV_Nasaruddin_ST.pdf", label: "RESUME", external: true },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      className="py-2"
      style={{ fontFamily: "var(--font-typewriter)" }}
    >
      <ul className="flex flex-wrap items-center gap-y-2 list-none">
        {navLinks.map((link, i) => {
          const isActive = !link.external && pathname.startsWith(link.href);
          const className = `uppercase tracking-widest text-xs sm:text-sm py-1 inline-block ${
            isActive ? "underline" : "hover:underline"
          }`;

          return (
            <li key={link.href} className="flex items-center">
              {i > 0 && (
                <span className="mx-2 sm:mx-3 text-gray-400 select-none text-xs sm:text-sm">|</span>
              )}
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {link.label}
                </a>
              ) : (
                <Link href={link.href} className={className}>
                  {link.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
