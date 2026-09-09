/** Full-body laser Meta landing page content — /offers */

export const laserPackages = [
  {
    id: "single-session",
    label: "Full Body Laser — $150/session",
    formHeading: "Claim your $150 laser offer",
    cta: "CLAIM MY $150 OFFER",
  },
  {
    id: "eight-sessions",
    label: "8 Full Body Sessions — $999 total",
    formHeading: "Claim your 8-session package",
    cta: "CLAIM 8-SESSION PACKAGE",
  },
] as const;

export type LaserPackageId = (typeof laserPackages)[number]["id"];

export function getLaserPackage(id: string) {
  return laserPackages.find((p) => p.id === id);
}

export const trustItems = [
  {
    id: "technology",
    title: "Medical-grade technology",
    description: "Advanced laser equipment for safe & effective results.",
    icon: "/images/offers/icons/tech.svg",
  },
  {
    id: "professionals",
    title: "Experienced professionals",
    description: "Treatments performed by trained professionals.",
    icon: "/images/offers/icons/pros.svg",
  },
  {
    id: "personalized",
    title: "Personalized treatment plans",
    description: "Tailored to your skin, hair type & goals.",
    icon: "/images/offers/icons/plan.svg",
  },
  {
    id: "safe",
    title: "Safe & hygienic environment",
    description: "We follow strict protocols for your safety & comfort.",
    icon: "/images/offers/icons/safe.svg",
  },
] as const;

export const comparison = {
  headline: "Still shaving?",
  subhead: "Let's compare",
  shaving: [
    "Constant maintenance",
    "Razor irritation",
    "Repeated appointments",
    "Cost keeps adding up",
  ],
  laser: [
    "Long-term hair reduction",
    "Smoother routine",
    "Treatment plan",
    "Invest in lasting results",
  ],
} as const;

export const reviews = [
  {
    name: "Emily T.",
    quote: "The results after just a few sessions are amazing!",
  },
  {
    name: "Sarah M.",
    quote: "Super comfortable experience and great team.",
  },
  {
    name: "Lauren B.",
    quote: "I wish I had started laser sooner!",
  },
] as const;

export const packageBenefits = [
  {
    text: "Maximum results\nBest value",
    icon: "/images/offers/icons/value.svg",
  },
  {
    text: "Consistent hair\nreduction",
    icon: "/images/offers/icons/reduction.svg",
  },
  {
    text: "Designed for long-term\nsmoothness",
    icon: "/images/offers/icons/smooth.svg",
  },
] as const;

export const faqs = [
  {
    question: "Does laser hair removal hurt?",
    answer:
      "Most clients describe the treatment as a quick warm or snapping sensation. Comfort varies by treatment area and individual sensitivity.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "The number of sessions varies based on the treatment area, hair growth, hair type and individual response. A personalized treatment plan will be recommended during consultation.",
  },
  {
    question: "Is laser suitable for my skin tone?",
    answer:
      "Suitability depends on your skin tone, hair characteristics and the technology being used. Our team will assess this during your consultation before treatment.",
  },
  {
    question: "How long does a session take?",
    answer:
      "Treatment time depends on the areas being treated. Smaller areas can be completed quickly, while a full-body appointment will take longer. The team can confirm expected timing during booking.",
  },
  {
    question: "Do I need to shave before treatment?",
    answer:
      "In most cases, the treatment area should be shaved before your appointment. Please follow the preparation instructions provided by the TLWC team.",
  },
  {
    question: 'What areas are included in "full body"?',
    answer:
      "A full-body laser session typically covers major areas such as legs, arms, underarms, bikini line and other zones discussed during your consultation. Your specialist will confirm exactly what is included for your plan.",
  },
  {
    question: "Who should not book / any restrictions?",
    answer:
      "Eligibility can depend on medications, pregnancy, skin conditions, recent sun exposure and other factors. Please share your health history during consultation so we can advise you safely.",
  },
] as const;
