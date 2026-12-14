import Link from "next/link";

import { ArrowLeft, ArrowUpRight } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { BOOKING_URL } from "@/data/site";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
};

export default function InnerPage({
  eyebrow,
  title,
  description,
  children,
}: Props) {
  return (
    <main className="min-h-screen bg-[#fbf8ff]">
      <Navbar />

      <section className="mx-auto min-h-[72vh] max-w-[1100px] px-5 pb-20 pt-36 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#8951b5]"
        >
          <ArrowLeft size={15} />
          Back home
        </Link>

        <p className="mt-12 text-[10px] font-bold uppercase tracking-[.2em] text-[#8951b5]">
          {eyebrow}
        </p>

        <h1 className="mt-5 max-w-[850px] text-5xl font-semibold leading-[1.02] tracking-[-.07em] text-[#392647] sm:text-7xl">
          {title}
        </h1>

        <p className="mt-7 max-w-[650px] text-sm leading-8 text-[#81738d] sm:text-base">
          {description}
        </p>

        {children}

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex min-h-13 items-center gap-3 rounded-full bg-[#49305d] px-6 text-xs font-bold text-white transition hover:bg-[#8951b5]"
        >
          Book a Session
          <ArrowUpRight size={16} />
        </a>
      </section>

      <Footer />
    </main>
  );
}
