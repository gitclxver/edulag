import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import { BOOKING_URL } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div>
            <Link href="/" className="brand footer-brand">
              edu<span>lag.</span>
            </Link>

            <p className="footer-copy">
              Better learning starts with better connections. Affordable,
              flexible and built around the way students actually learn.
            </p>
          </div>

          <div>
            <p className="footer-label">Explore</p>

            <div className="footer-links">
              <Link href="/about">About Edulag</Link>
              <Link href="/courses">Subjects</Link>
              <Link href="/tutors">Our tutors</Link>
              <Link href="/contact">Get in touch</Link>
            </div>
          </div>

          <div>
            <p className="footer-label">Find us</p>

            <p className="footer-location">
              <MapPin size={16} />
              ERF 591 Blackrock Street, Rocky Crest
            </p>

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="footer-book"
            >
              Find a session
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026, Edulag Tutoring Academy. All rights reserved.</span>

          <span>Made for students, by students.</span>
        </div>
      </div>
    </footer>
  );
}
