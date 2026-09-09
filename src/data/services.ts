export type ServiceItem = {
  name: string;
  description?: string;
};

export type ServiceCategory = {
  id: string;
  slug: string;
  number: string;
  label: string;
  heading: string;
  summary: string;
  image: string;
  heroImage?: string;
  detailImage?: string;
  eyebrow?: string;
  intro: string[];
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    slug: "hair",
    number: "01",
    label: "HAIR",
    heading: "Luxury Hair Care & Styling",
    summary: "Luxury Hair Care & Styling",
    image: "/images/services/01-hair.png",
    heroImage: "/images/services/01-hair-hero.png",
    detailImage: "/images/services/01-hair-detail.png",
    eyebrow: "Experience luxury • embrace beauty • feel radiant",
    intro: [
      "Discover elevated hair experiences tailored to your individual style. From precision cuts and effortless styling to transformative colour, smoothing treatments, and extensions, our specialists bring together expert techniques, premium products, and personalized care.",
      "Your hair deserves more than a routine appointment. At TLWC, every service begins with understanding your hair, your lifestyle, and the look you want to achieve.",
      "Our experienced stylists combine precision, creativity, and premium products to create results that feel natural, polished, and uniquely yours. Whether you're maintaining your signature look or ready for a complete transformation, we tailor every detail to you.",
    ],
    items: [
      {
        name: "Haircuts & Styling",
        description:
          "Precision cuts and customized styling tailored to your unique look.",
      },
      {
        name: "Hair Colour",
        description:
          "Rich, vibrant color expertly matched to enhance your natural beauty.",
      },
      {
        name: "Highlights & Balayage",
        description:
          "Seamless dimension and sun-kissed tones with expert coloring techniques.",
      },
      {
        name: "Hair Treatments",
        description:
          "Nourishing therapies that restore strength, shine, and healthy hair.",
      },
      {
        name: "Keratin & Smoothing",
        description:
          "Frizz-reducing treatments for silky, smooth, manageable hair.",
      },
      {
        name: "Hair Extensions",
        description:
          "Premium extensions that add instant length, volume, and fullness.",
      },
    ],
  },
  {
    id: "nails",
    slug: "nails",
    number: "02",
    label: "NAILS",
    heading: "Luxury Nail Care",
    summary: "Luxury Nail Care",
    image: "/images/services/02-nails.png",
    heroImage: "/images/services/02-nails-hero.png",
    detailImage: "/images/services/02-nails-detail.png",
    intro: [
      "Discover elevated nail care designed to leave you feeling polished from fingertips to toes. From classic manicures and pedicures to gel finishes, extensions, and detailed nail art, every service is delivered with precision and personalized care.",
      "Beautiful nails begin with thoughtful care. At TLWC, our nail specialists combine expert techniques, premium products, and meticulous attention to detail to create an experience that feels as good as it looks.",
      "Whether you're keeping it classic, adding a touch of colour, or creating something completely unique, every service is tailored to your style and finished to perfection.",
    ],
    items: [
      {
        name: "Manicure",
        description:
          "Professional nail care for beautifully groomed and polished hands.",
      },
      {
        name: "Pedicure",
        description:
          "Relaxing foot treatments that refresh, soften, and perfect your feet.",
      },
      {
        name: "Gel Nails",
        description:
          "Long-lasting, chip-resistant color with a flawless glossy finish.",
      },
      {
        name: "Nail Extensions",
        description:
          "Custom-shaped extensions designed for elegant, durable nails.",
      },
      {
        name: "Shellac",
        description:
          "A lightweight gel polish that delivers brilliant shine and weeks of wear.",
      },
      {
        name: "Nail Art",
        description:
          "Creative designs that add a personalized touch to every manicure.",
      },
    ],
  },
  {
    id: "lashes",
    slug: "lashes",
    number: "03",
    label: "LASHES",
    heading: "Lash Enhancement Studio",
    summary: "Lash Enhancement Studio",
    image: "/images/services/03-lashes.png",
    heroImage: "/images/services/03-lashes-hero.png",
    detailImage: "/images/services/03-lashes-detail.png",
    intro: [
      "Enhance your natural beauty with expertly crafted lash services designed to define, lengthen, and elevate your eyes. From subtle enhancement to fuller, more dramatic looks, every treatment is tailored to your features and personal style.",
      "Beautiful lashes can transform the way you look and feel. At TLWC, our lash specialists combine precision techniques, premium products, and personalized care to create results that beautifully complement your natural features. Whether you prefer a soft, effortless look or fuller, more defined lashes, we create a finish that feels comfortable, elegant, and uniquely yours.",
    ],
    items: [
      {
        name: "Lash Extensions",
        description: "Custom sets that enhance length, volume, and definition.",
      },
      {
        name: "Lash Lift",
        description: "A natural lift that opens the eyes without extensions.",
      },
      {
        name: "Lash Tinting",
        description: "Rich tint for darker, more defined natural lashes.",
      },
      {
        name: "Lash Maintenance",
        description: "Fills and care to keep your lash set looking fresh.",
      },
    ],
  },
  {
    id: "brows",
    slug: "brows",
    number: "04",
    label: "BROWS",
    heading: "Brow Design & Enhancement",
    summary: "Brow Design & Enhancement",
    image: "/images/services/04-brows.png",
    heroImage: "/images/services/04-brows-hero.png",
    detailImage: "/images/services/04-brows-detail.png",
    intro: [
      "Discover expertly crafted brow services designed to shape, define, and enhance your natural features. From precision shaping and tinting to lamination and semi-permanent techniques, every treatment is tailored to create beautifully balanced brows.",
      "Your brows frame your face and can transform your entire look. At TLWC, our brow specialists combine precision, artistry, and personalized techniques to create brows that complement your natural features. Whether you prefer a soft, natural shape or more defined, sculpted brows, every detail is carefully considered to create a result that feels balanced, polished, and uniquely yours.",
    ],
    items: [
      {
        name: "Brow Shaping",
        description: "Clean, tailored brows shaped to frame your face.",
      },
      {
        name: "Brow Tint",
        description: "Soft colour that defines and enhances brow presence.",
      },
      {
        name: "Brow Lamination",
        description: "Smoothed, lifted brows with lasting polished shape.",
      },
      {
        name: "Semi-Permanent Brows",
        description: "Long-wear brow definition with a natural finish.",
      },
    ],
  },
  {
    id: "med-spa",
    slug: "med-spa",
    number: "05",
    label: "MED SPA",
    heading: "Advanced Skin & Facial Treatments",
    summary: "Advanced Skin & Facial Treatments",
    image: "/images/services/05-med-spa.png",
    heroImage: "/images/services/05-medspa-hero.png",
    detailImage: "/images/services/05-medspa-detail.png",
    intro: [
      "Discover advanced skin and aesthetic treatments designed to support healthier, more radiant-looking skin. Combining professional expertise, modern techniques, and personalized care, TLWC creates treatment experiences tailored to your individual skin goals.",
      "Your skin deserves more than a routine facial. At TLWC, our MedSpa experiences combine advanced techniques, professional expertise, and carefully selected products to address your individual skin concerns. From deep cleansing and hydration to rejuvenation and targeted aesthetic treatments, every service is thoughtfully personalized to help reveal healthier, refreshed, and more radiant-looking skin.",
    ],
    items: [
      {
        name: "Signature Facials",
        description:
          "Personalized facials that cleanse, nourish, and rejuvenate your skin.",
      },
      {
        name: "Medical Grade Facials",
        description:
          "Advanced treatments targeting specific skin concerns with visible results.",
      },
      {
        name: "Chemical Peels",
        description:
          "Reveal smoother, brighter skin through gentle exfoliation.",
      },
      {
        name: "Skin Rejuvenation",
        description:
          "Innovative therapies that restore youthful, radiant-looking skin.",
      },
      {
        name: "Acne & Pigmentation Treatments",
        description: "Targeted solutions for clearer, more even-toned skin.",
      },
    ],
  },
  {
    id: "injectables",
    slug: "injectables-aesthetics",
    number: "06",
    label: "INJECTABLES & AESTHETICS",
    heading: "Medical Aesthetic Treatments",
    summary: "Medical Aesthetic Treatments",
    image: "/images/services/06-injectables.png",
    heroImage: "/images/services/06-injectables-hero.png",
    detailImage: "/images/services/06-injectables-detail.png",
    intro: [
      "Discover advanced injectable and aesthetic treatments designed to enhance your natural features with precision and care. Our experienced professionals combine modern techniques, personalized treatment planning, and a refined approach to help you achieve balanced, natural-looking results.",
      "At TLWC, our injectable and aesthetic services are designed around your individual features, concerns, and desired outcome. Every treatment begins with a detailed consultation to understand your goals and create a personalized approach. Our focus is on precision, proportion, and natural-looking results—helping you look refreshed, balanced, and confident.",
    ],
    items: [
      {
        name: "Wrinkle Relaxers",
        description:
          "Smooth fine lines for a refreshed and youthful appearance.",
      },
      {
        name: "Dermal Fillers",
        description:
          "Restore volume and enhance facial contours with precision.",
      },
      {
        name: "Skin Boosters",
        description:
          "Deep hydration treatments that improve skin texture and glow.",
      },
      {
        name: "Facial Contouring",
        description:
          "Non-surgical enhancements for naturally balanced facial features.",
      },
      {
        name: "Consultation & Treatment Planning",
        description:
          "Personalized assessments to create your ideal aesthetic journey.",
      },
    ],
  },
  {
    id: "botox",
    slug: "wrinkle-relaxers",
    number: "07",
    label: "WRINKLE RELAXERS",
    heading: "Botox",
    summary: "Botox",
    image: "/images/services/07-wrinkle.png",
    heroImage: "/images/services/07-wrinkle-hero.png",
    detailImage: "/images/services/07-wrinkle-detail.png",
    intro: [
      "Smooth the appearance of expression lines and refresh your overall look with personalized wrinkle-relaxing treatments. At TLWC, every treatment is thoughtfully planned around your facial features and aesthetic goals, with a focus on subtle, balanced, natural-looking results.",
      "A refreshed appearance starts with the right approach. Botox is a wrinkle-relaxing treatment used to soften the appearance of dynamic lines caused by repeated facial movement. At TLWC, treatments are personalized to your facial anatomy, expressions, and desired outcome. Our approach focuses on enhancing your appearance while maintaining natural facial movement—so you can look refreshed without looking overtreated.",
    ],
    items: [
      { name: "Forehead" },
      { name: "Crow’s Feet" },
      { name: "Glabella" },
      { name: "Nose Slimming" },
      { name: "Gummy Smile" },
      { name: "Lip Flip" },
      { name: "Masseter" },
      { name: "Migraine" },
      { name: "Hyperhidrosis" },
      { name: "Trap Tox" },
    ],
  },
  {
    id: "fillers",
    slug: "dermal-fillers",
    number: "08",
    label: "DERMAL FILLERS",
    heading: "Dermal Fillers",
    summary: "Dermal Fillers",
    image: "/images/services/08-fillers.png",
    heroImage: "/images/services/08-fillers-hero.png",
    detailImage: "/images/services/08-fillers-detail.png",
    intro: [
      "Enhance your natural features with personalized dermal filler treatments designed to restore volume, refine contours, and create balanced, natural-looking results. Every treatment at TLWC is carefully planned around your facial structure, individual goals, and unique features.",
      "Enhancement should feel personal. Dermal fillers are designed to restore or enhance volume in specific areas of the face, helping refine contours and create greater balance and harmony. At TLWC, every treatment is approached with precision and a focus on results that complement your natural features. From subtle lip enhancement to cheek definition and facial balancing, our professionals create customized treatment plans based on your individual anatomy and aesthetic goals.",
    ],
    items: [
      {
        name: "Under Eye",
        description:
          "Smooth under-eye hollows for a refreshed, rested appearance.",
      },
      {
        name: "Temples",
        description: "Restore volume and soften temple hollows with precision.",
      },
      {
        name: "Cheek",
        description: "Lift and contour cheeks for balanced facial structure.",
      },
      {
        name: "Lip Filler",
        description: "Define contour and volume with subtle artistry.",
      },
      {
        name: "Non Surgical Rhinoplasty",
        description: "Refine nasal profile without surgery.",
      },
      {
        name: "Chin Augmentation",
        description: "Balance profile and strengthen chin projection.",
      },
      {
        name: "Jawline Filler",
        description: "Sharpen and define the jawline with natural structure.",
      },
      {
        name: "Full Facial Balancing",
        description: "Harmonize proportions across the face.",
      },
    ],
  },
  {
    id: "collagen",
    slug: "collagen-therapy",
    number: "09",
    label: "COLLAGEN THERAPY",
    heading: "Collagen Stimulating Treatments",
    summary: "Collagen Stimulating Treatments",
    image: "/images/services/09-collagen.png",
    heroImage: "/images/services/09-collagen-hero.png",
    detailImage: "/images/services/09-collagen-detail.png",
    intro: [
      "Support your skin’s natural renewal process with advanced collagen-stimulating treatments designed to improve the appearance of firmness, texture, and overall radiance. At TLWC, every treatment is personalized to your skin and aesthetic goals.",
      "Collagen plays an important role in maintaining the skin's structure, firmness, and smooth appearance. Over time, natural collagen production can decline, leading to visible changes in texture and elasticity. At TLWC, our collagen-focused treatments are designed to support the skin's natural renewal process and encourage a firmer, smoother, more refreshed-looking appearance.",
    ],
    items: [
      {
        name: "Radiesse",
        description: "Immediate lift with long-term collagen stimulation.",
      },
      {
        name: "Sculptra",
        description:
          "Gradually restores volume by rebuilding natural collagen.",
      },
    ],
  },
  {
    id: "laser",
    slug: "laser-treatments",
    number: "10",
    label: "LASER TREATMENTS",
    heading: "Laser Hair Removal",
    summary: "Laser Hair Removal",
    image: "/images/services/10-laser.png",
    heroImage: "/images/services/10-laser-hero.png",
    detailImage: "/images/services/10-laser-detail.png",
    intro: [
      "Experience advanced laser treatments designed to reduce unwanted hair and leave your skin feeling smoother and more comfortable. With modern technology, professional expertise, and personalized treatment plans, TLWC makes every step of your journey thoughtful and tailored to you.",
      "Unwanted hair doesn't have to be part of your daily routine. At TLWC, laser hair removal uses advanced technology to target hair follicles and help reduce unwanted hair over a series of treatments. Your treatment is personalized according to factors such as your skin type, hair characteristics, treatment area, and individual goals. Our specialists focus on providing a professional, comfortable experience while helping you achieve smoother-looking skin with a treatment plan designed specifically for you.",
    ],
    items: [
      {
        name: "Laser Hair Removal",
        description:
          "Long-term hair reduction with professional laser treatments.",
      },
    ],
  },
  {
    id: "rejuvenation",
    slug: "skin-rejuvenation",
    number: "11",
    label: "SKIN REJUVENATION",
    heading: "Microneedling & Skin Rejuvenation",
    summary: "Microneedling & Skin Rejuvenation",
    image: "/images/services/11-skin.png",
    heroImage: "/images/services/11-skin-hero.png",
    detailImage: "/images/services/11-skin-detail.png",
    intro: [
      "Refresh and revitalize your skin with advanced rejuvenation treatments designed to improve the appearance of texture, tone, firmness, and overall radiance. At TLWC, every treatment is personalized to your skin's needs and your individual aesthetic goals.",
      "Microneedling is an advanced skin-rejuvenation treatment that uses controlled micro-injuries to support the skin's natural renewal process and stimulate collagen production. At TLWC, treatments are carefully personalized to address individual skin concerns such as uneven texture, visible pores, fine lines, and overall dullness. Our approach combines professional expertise with thoughtful aftercare to support smoother, healthier-looking, and more radiant skin.",
    ],
    items: [
      {
        name: "Microneedling",
        description:
          "Refine texture and encourage renewal with controlled needling.",
      },
    ],
  },
  {
    id: "oxygeneo",
    slug: "advanced-facials",
    number: "12",
    label: "ADVANCED FACIALS",
    heading: "OxyGeneo Facial",
    summary: "OxyGeneo Facial",
    image: "/images/services/12-facials.png",
    heroImage: "/images/services/12-facials-hero.png",
    detailImage: "/images/services/12-facials-detail.png",
    intro: [
      "Experience advanced facial treatments designed to cleanse, refresh, and revitalize your skin. At TLWC, every facial combines professional expertise, premium products, and personalized care to leave your skin feeling refreshed, nourished, and beautifully radiant.",
      "Give your skin a fresh, radiant reset with the OxyGeneo Facial—an advanced treatment designed to exfoliate the skin, support oxygenation, and infuse nourishing ingredients for a smoother, more refreshed appearance. The treatment combines exfoliation, skin oxygenation, and infusion to create a multi-step facial experience that leaves your complexion looking brighter, smoother, and revitalized. At TLWC, your treatment is tailored to your skin's needs, with professional guidance throughout the experience.",
    ],
    items: [
      {
        name: "OxyGeneo Facial",
        description:
          "Exfoliate, oxygenate, and nourish in one advanced facial treatment.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return serviceCategories.find((c) => c.slug === slug);
}
