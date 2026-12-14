"use client";

import Image from "next/image";
import { UserRound, ArrowUpRight } from "lucide-react";
import { tutors } from "@/data/tutors";
import { BOOKING_URL } from "@/data/site";
import InnerPage from "@/components/layout/InnerPage";

import { useState } from "react";


function TutorAvatar({ name, image }: { name: string; image?: string | null }) {
  const [imageError, setImageError] = useState(false);

  const showFallback = !image?.trim() || imageError;

  return (
    <div className="tutor-avatar">
      {!showFallback ? (
        <Image
          src={image!}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className="tutor-avatar-image"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="tutor-avatar-fallback">
          <UserRound size={48} strokeWidth={1.2} />
          <span>{name.charAt(0).toUpperCase()}</span>
        </div>
      )}
    </div>
  );
}

export default function TutorsPage() {
  return (
    <InnerPage
      eyebrow="Our tutors"
      title="People who remember what it was like to learn it."
      description="Meet the people behind Edulag. Learn with students and academically experienced seniors who understand the challenges of getting through your studies."
    >
      <section className="tutors-section">
        {tutors.length > 0 ? (
          <div className="tutors-grid">
            {tutors.map((tutor) => (
              <article key={tutor.id} className="tutor-card">
                <TutorAvatar name={tutor.name} image={tutor.image} />

                <div className="tutor-card-content">
                  <span className="tutor-role">{tutor.role}</span>

                  <h2>{tutor.name}</h2>

                  <p className="tutor-description">{tutor.description}</p>

                  <div className="tutor-subjects">
                    {tutor.subjects.map((subject) => (
                      <span key={subject}>{subject}</span>
                    ))}
                  </div>

                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tutor-book-link"
                  >
                    Book a session
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="tutors-empty">
            <UserRound size={32} strokeWidth={1.2} />
            <h2>New tutors are on the way.</h2>
            <p>Check back soon to meet the people behind Edulag.</p>
          </div>
        )}
      </section>
    </InnerPage>
  );
}
