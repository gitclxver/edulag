export const BOOKING_URL = "https://api-bookit.vercel.app/book/edulag";

export const subjects = [
  {
    number: "01",
    category: "SOFTWARE ENGINEERING",
    name: "Distributed Systems & Applications (DSA621S)",
    description: "Learn how to build your own API's from scratch.",
  },
  {
    number: "02",
    category: "MATH & STATISTICS",
    name: "Applied Statistics (ASP621S)",
    description: "Learn the basics about descriptive & inferential stats.",
  },
  {
    number: "03",
    category: "MATH & STATISTICS",
    name: "Mathemetics for Computing (MCI511S)",
    description: "Learn discrete math and understand computer math at a deeper level.",
  },
  {
    number: "04",
    category: "SOFTWARE ENGINEERING",
    name: "Database Programming (DPG511S)",
    description: "Learn how to interact with databases.",
  },
  {
    number: "05",
    category: "SOFTWARE ENGINEERING",
    name: "Software Verification & Validation",
    description: "Get technical guidance on how to test software systems.",
  },
  {
    number: "06",
    category: "SOFTWARE ENGINEERING",
    name: "Mobile Application Development",
    description: "Learn how to develop Android applications with Kotlin.",
  },
];

export const timeWindows = [
  {
    id: "after-class",
    label: "After class",
    title: "Make the hours after lectures count.",
    description:
      "Revisit difficult topics, prepare for assessments and work through questions while the material is still fresh.",
    availability: "Afternoons and early evenings",
  },
  {
    id: "evenings",
    label: "Evenings",
    title: "Find your focus after the day slows down.",
    description:
      "A focused session can fit around lectures, work, family commitments and the rest of your day.",
    availability: "Evening sessions",
  },
  {
    id: "flexible",
    label: "Flexible",
    title: "Get help when you need it.",
    description:
      "Check the booking page to find the latest available sessions and choose a time that works for you.",
    availability: "Check current availability",
  },
  {
    id: "weekends",
    label: "Weekends",
    title: "Give yourself room to catch up.",
    description:
      "Use a quieter part of the week to consolidate what you have learned and prepare for what comes next.",
    availability: "Weekend sessions",
  },
];
