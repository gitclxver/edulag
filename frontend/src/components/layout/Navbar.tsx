"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { BOOKING_URL } from "@/data/site";

const links = [
  { label: "Approach", href: "/#approach" },
  { label: "Subjects", href: "/#subjects" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav className="nav-shell mx-auto flex max-w-[1320px] items-center rounded-full px-4 py-3 sm:px-6">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          edu<span>lag.</span>
        </Link>

        <div className="mx-auto hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </div>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer"
          className="nav-cta ml-auto hidden md:inline-flex"
        >
          Book a session
          <ArrowUpRight size={15} />
        </a>

        <button
          type="button"
          className="menu-toggle ml-auto grid place-items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu mx-auto mt-2 max-w-[1320px] rounded-3xl p-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="nav-cta mt-2"
            onClick={() => setOpen(false)}
          >
            Book a Session
            <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </header>
  );
}
