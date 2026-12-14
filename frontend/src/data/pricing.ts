export type StudyLevel = "high-school" | "tertiary";

export const pricing = {
  currency: "N$",

  hourlyRate: 60,

  minimumMinutes: 60,
  maximumMinutes: 120,
  stepMinutes: 30,
  defaultMinutes: 60,

  levels: {
    tertiary: {
      label: "Tertiary",
      description: "Peer-led support for university and college courses.",
      multiplier: 1,
    },
    "high-school": {
      label: "High school",
      description: "Support for senior secondary learners.",
      multiplier: 1.5,
    },
  },
};

export function getSessionPrice(level: StudyLevel, minutes: number) {
  const multiplier = pricing.levels[level].multiplier;

  return Math.round((pricing.hourlyRate * multiplier * minutes) / 60);
}

export function formatPrice(amount: number) {
  return `${pricing.currency}${amount.toLocaleString("en-NA")}`;
}
