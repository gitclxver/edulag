"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock3,
  GraduationCap,
  MessageCircle,
  Users,
  Wallet,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { BOOKING_URL, subjects, timeWindows } from "@/data/site";

import {
  pricing,
  formatPrice,
  getSessionPrice,
  type StudyLevel,
} from "@/data/pricing";

const stages = [
  { id: "home", label: "Home" },
  { id: "approach", label: "Our approach" },
  { id: "pricing", label: "Pricing" },
  { id: "schedule", label: "Availability" },
  { id: "subjects", label: "Subjects" },
];

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduceMotion ? false : { opacity: 0, y: 35, filter: "blur(6px)" }
      }
      whileInView={
        reduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: false, amount: 0.05, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function RevealItem({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.05, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Showroom() {
  const reduceMotion = useReducedMotion();

  const [activeStage, setActiveStage] = useState(0);
  const [studyLevel, setStudyLevel] = useState<StudyLevel>("tertiary");
  const [minutes, setMinutes] = useState(pricing.defaultMinutes);
  const [timeChoice, setTimeChoice] = useState(timeWindows[0].id);

  const amount = useMemo(
    () => getSessionPrice(studyLevel, minutes),
    [studyLevel, minutes],
  );

  const selectedWindow =
    timeWindows.find((item) => item.id === timeChoice) ?? timeWindows[0];

  useEffect(() => {
    const elements = stages
      .map((stage) => document.getElementById(stage.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const index = stages.findIndex(
            (stage) => stage.id === visible.target.id,
          );

          if (index >= 0) {
            setActiveStage(index);
          }
        }
      },
      {
        threshold: [0.35, 0.55, 0.75],
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  function goToStage(index: number) {
    document.getElementById(stages[index].id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <main className="showroom">
      <Navbar />

      {/* SIDE NAVIGATION */}

      <aside className="stage-rail">
        <div className="stage-rail-inner">
          {stages.map((stage, index) => (
            <button
              key={stage.id}
              type="button"
              className={`stage-rail-button ${
                activeStage === index ? "is-active" : ""
              }`}
              onClick={() => goToStage(index)}
              aria-label={`Go to ${stage.label}`}
            >
              <span className="stage-rail-line" />
              <span className="stage-rail-label">{stage.label}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* MOBILE STAGE INDICATOR */}

      <div className="mobile-stage-indicator">
        <span>0{activeStage + 1}</span>
        <span className="mobile-stage-divider" />
        <span>{stages[activeStage].label}</span>
      </div>

      {/* SECTION 1: HOME */}

      <section id="home" className="stage stage-hero">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="wave wave-hero" />

        <div className="stage-content hero-layout">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="kicker">A different kind of learning</p>

            <h1>
              Learning feels different when <em>someone gets it.</em>
            </h1>

            <p className="hero-description">
              Affordable, flexible tutoring from people who have been right
              where you are. Less classroom pressure. More understanding.
            </p>

            <div className="hero-actions">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className="button button-dark"
              >
                Find a session
                <ArrowUpRight size={17} />
              </a>

              <button
                className="button button-light"
                onClick={() => goToStage(1)}
              >
                Discover Edulag
                <ArrowDown size={16} />
              </button>
            </div>

            <div className="hero-footnote">
              <span className="hero-footnote-mark">
                <GraduationCap size={19} />
              </span>

              <p>
                Built around students.
                <br />
                <strong>Designed for the way you learn.</strong>
              </p>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-art-orbit orbit-a" />
            <div className="hero-art-orbit orbit-b" />

            <div className="hero-art-panel">
              <div className="hero-art-top">
                <span>EDULAG / LEARN</span>
                <span>STUDENT FIRST</span>
              </div>

              <div className="hero-art-center">
                <span className="hero-art-word">
                  learn
                  <br />
                  <i>together.</i>
                </span>
              </div>

              <div className="hero-art-bottom">
                <span>Curiosity is a good place to start.</span>
                <span>EDULAG</span>
              </div>
            </div>

            <div className="floating-note note-one">
              <BookOpen size={18} />
              <span>Make it make sense.</span>
            </div>

            <div className="floating-note note-two">
              <MessageCircle size={18} />
              <span>Ask without hesitation.</span>
            </div>
          </motion.div>
        </div>

        <button className="stage-scroll-cue" onClick={() => goToStage(1)}>
          EXPLORE EDULAG
          <span>
            <ArrowDown size={14} />
          </span>
        </button>
      </section>

      {/* SECTION 2: APPROACH */}

      <section id="approach" className="stage stage-approach">
        <div className="wave wave-soft" />

        <Reveal className="stage-content">
          <div className="section-heading">
            <p className="kicker">The thinking behind Edulag</p>

            <h2>
              Sometimes the best person to teach you is{" "}
              <em>someone who&apos;s been there.</em>
            </h2>

            <p>
              We built Edulag around a simple idea: learning can become easier
              when it is explained by someone who understands your course, your
              pressure and your point of view.
            </p>
          </div>

          <div className="approach-grid">
            <RevealItem className="approach-feature feature-large" delay={0}>
              <span className="feature-index">01 / PEER-LED</span>

              <Users size={24} />

              <h3>Peer to Peer Student/Tutor Relationship</h3>

              <p>
                Learn with tutors who are current students or academically
                experienced seniors. They understand what it feels like to be on
                the other side of the lesson.
              </p>
            </RevealItem>

            {/* <RevealItem className="approach-feature" delay={0.1}>
              <span className="feature-index">02 / RELEVANT</span>

              <BookOpen size={24} />

              <h3>Context that makes sense.</h3>

              <p>
                Work through concepts, coursework and questions that are
                relevant to your learning journey.
              </p>
            </RevealItem> */}

            <RevealItem className="approach-feature" delay={0.2}>
              <span className="feature-index">02 / FLEXIBLE</span>

              <Clock3 size={24} />

              <h3>Built around your time.</h3>

              <p>
                Find a session that works around lectures, assignments and life
                outside the classroom. No need to guess when the tutor will be available.
              </p>
            </RevealItem>

            <RevealItem className="approach-feature" delay={0.3}>
              <span className="feature-index">03 / ACCESSIBLE</span>

              <Wallet size={24} />

              <h3>Student-Aware Pricing.</h3>

              <p>
                For students saving is everything and at Edulag, We understand the financial burden.
                Paying crazy sums for very little value is exactly why we started Edulag
              </p>
            </RevealItem>
          </div>
        </Reveal>
      </section>

      {/* SECTION 3: PRICING */}

      <section id="pricing" className="stage stage-pricing">
        <div className="ambient ambient-pricing" />

        <Reveal className="stage-content pricing-layout">
          <div className="pricing-copy">
            <p className="kicker">Straightforward session rates</p>

            <h2>
              Good support shouldn&apos;t come with <em>a guessing game.</em>
            </h2>

            <p>
              Choose your study level and session length to see an estimated
              price. The final options and availability are confirmed on the
              booking page.
            </p>

            <div className="pricing-assurance">
              <Wallet size={20} />
              <span>See just how much you&aspos;d pay with us.</span>
            </div>
          </div>

          <div className="price-calculator">
            <div className="calculator-topline">
              <span>SESSION ESTIMATOR</span>
              <span>EDULAG / RATES</span>
            </div>

            <div className="level-picker">
              {(Object.keys(pricing.levels) as StudyLevel[]).map((level) => (
                <button
                  key={level}
                  onClick={() => setStudyLevel(level)}
                  className={studyLevel === level ? "selected" : ""}
                >
                  {pricing.levels[level].label}
                </button>
              ))}
            </div>

            <p className="level-description">
              {pricing.levels[studyLevel].description}
            </p>

            <div className="price-result">
              <span>Estimated session price</span>

              <strong>{formatPrice(amount)}</strong>

              <small>
                {minutes} minutes ·{" "}
                {formatPrice(
                  pricing.hourlyRate * pricing.levels[studyLevel].multiplier,
                )}{" "}
                per hour
              </small>
            </div>

            <div className="duration-control">
              <div className="duration-label">
                <label htmlFor="duration">Session duration</label>

                <strong>{minutes} min</strong>
              </div>

              <input
                id="duration"
                type="range"
                min={pricing.minimumMinutes}
                max={pricing.maximumMinutes}
                step={pricing.stepMinutes}
                value={minutes}
                onChange={(event) => setMinutes(Number(event.target.value))}
              />

              <div className="range-ends">
                <span>{pricing.minimumMinutes} min</span>
                <span>{pricing.maximumMinutes} min</span>
              </div>
            </div>

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="button button-dark calculator-cta"
            >
              Continue to booking
              <ArrowUpRight size={17} />
            </a>

            <p className="calculator-note">
              Estimate only. Confirm the current service, price and available
              time on BookIt.
            </p>
          </div>
        </Reveal>
      </section>

      {/* SECTION 4: AVAILABILITY */}

      <section id="schedule" className="stage stage-schedule">
        <div className="wave wave-pink" />

        <Reveal className="stage-content schedule-layout">
          <div className="section-heading">
            <p className="kicker">Your time matters</p>

            <h2>
              Make room for learning. <em>On your terms.</em>
            </h2>

            <p>
              Choose the kind of time that tends to work for you. Then check
              BookIt for the actual available sessions.
            </p>
          </div>

          <div className="schedule-picker">
            <div className="schedule-tabs">
              {timeWindows.map((window, index) => (
                <button
                  key={window.id}
                  className={timeChoice === window.id ? "selected" : ""}
                  onClick={() => setTimeChoice(window.id)}
                >
                  <span>0{index + 1}</span>
                  {window.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedWindow.id}
                className="schedule-detail"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="schedule-detail-index">
                  A TIME THAT WORKS FOR YOU
                </div>

                <h3>{selectedWindow.title}</h3>

                <p>{selectedWindow.description}</p>

                <div className="schedule-detail-bottom">
                  <span>
                    <Clock3 size={17} />
                    {selectedWindow.availability}
                  </span>

                  <a href={BOOKING_URL} target="_blank" rel="noreferrer">
                    Check availability
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </section>

      {/* SECTION 5: SUBJECTS */}

      <section id="subjects" className="stage stage-subjects">
        <div className="ambient ambient-subjects" />

        <Reveal className="stage-content">
          <div className="subjects-heading">
            <div className="section-heading">
              <p className="kicker">Start with what you need</p>

              <h2>
                One topic at a time. <em>One breakthrough at a time.</em>
              </h2>

              <p>
                Explore some of the academic areas Edulag is built around.
                Current subject availability may vary.
              </p>
            </div>

            <a
              className="text-link"
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
            >
              Explore available sessions
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="subject-grid">
            {subjects.map((subject, index) => (
              <RevealItem key={subject.number} delay={index * 0.08}>
                <a
                  className="subject-tile"
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="subject-number">{subject.number}</span>

                  <span className="subject-category">{subject.category}</span>

                  <h3>{subject.name}</h3>

                  <p>{subject.description}</p>

                  <span className="subject-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              </RevealItem>
            ))}
          </div>

          <div className="closing-cta">
            <div>
              <p className="kicker">Your next step</p>

              <h2>
                Ready to make things <em>click?</em>
              </h2>

              <p>
                Find a session, choose a time and take the next step with
                Edulag.
              </p>
            </div>

            <a
              className="button button-white"
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
            >
              Book through Edulag
              <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
