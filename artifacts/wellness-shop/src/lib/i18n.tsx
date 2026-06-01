import { createContext, useContext, useState } from "react";

export type Locale = "en" | "fr";

export const translations = {
  en: {
    nav: {
      about: "About",
      services: "Services",
      pricing: "Pricing",
      contact: "Contact",
    },
    hero: {
      heading1: "A sanctuary for your",
      heading2: "well-being.",
      sub: "Step into a space where self-care is a lifestyle, not an afterthought. Unhurried, organic, and deeply restorative.",
      cta: "Explore services",
    },
    about: {
      eyebrow: "Meet your practitioner",
      name: "Inas Alshanaa",
      bio: "Inas, the passionate owner of Be Well with Inas Medi-Spa, is a dedicated certified naturopath with three years of experience. She finds joy in assisting people on their wellness journey. Her heartfelt commitment to promoting holistic health and well-being is evident in every session.",
    },
    servicesSection: {
      heading: "Our Services",
      sub: "Curated experiences designed to nurture, restore, and elevate.",
      from: "From",
      viewMenu: "View menu",
    },
    pricingSection: {
      heading: "Service Menu",
      sub: "Select a service to explore our full menu.",
      onConsultation: "On consultation",
    },
    cta: {
      heading: "Ready to reset?",
      sub: "Book your appointment today and begin your journey to deep relaxation and holistic wellness.",
      button: "Schedule Visit",
    },
    footer: "All rights reserved.",
    services: [
      {
        id: "naturopathic",
        title: "Naturopathic Care",
        description:
          "Experience the holistic approach to wellness with our naturopathic services, where personalized care and natural remedies combine to promote your overall health and well-being.",
        startingFrom: "$75",
        bio: {
          text: "Inas, the passionate owner of Be Well with Inas Medi-Spa, is a dedicated certified naturopath with three years of experience. She finds joy in assisting people on their wellness journey. Her heartfelt commitment to promoting holistic health and well-being is evident in every session.",
          instagram: "inas_alshanaa",
        },
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Weight Loss Consultation", price: "$75", note: null, highlight: false },
              { name: "Weight Loss Program", price: "From $130 / month", note: "More services available", highlight: false },
            ],
          },
        ],
      },
      {
        id: "haircare",
        title: "Hair Care",
        description:
          "Elevate your style with our comprehensive range of hair services, where our talented hairstylist caters to your every haircare need, from cuts and colors to treatments and styling.",
        startingFrom: "$35",
        menuGroups: [
          {
            label: "Cuts & Styling",
            items: [
              { name: "Hair Dresser", price: "$35", note: null, highlight: false },
              { name: "Haircut", price: "From $35", note: null, highlight: false },
              { name: "Brushing", price: null, note: null, highlight: false },
            ],
          },
          {
            label: "Hair Colors",
            items: [
              { name: "Roots", price: "From $55", note: null, highlight: false },
              { name: "Full Head", price: "From $75", note: null, highlight: false },
              { name: "Toner", price: "From $40", note: null, highlight: false },
              { name: "Balayage", price: "From $125", note: null, highlight: false },
              { name: "Botox Hair Treatment", price: "From $175", note: null, highlight: false },
              { name: "Mèches", price: "From $225", note: null, highlight: false },
              { name: "Kératine", price: "From $279", note: null, highlight: false },
            ],
          },
        ],
      },
      {
        id: "massage",
        title: "Massage Therapy",
        description:
          "Experience pure bliss and rejuvenation with our selection of massages, tailored to provide you with ultimate relaxation and well-being.",
        startingFrom: "$60",
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Relaxation Massage", price: "60 min $85  ·  45 min $75  ·  30 min $65", note: null, highlight: false },
              { name: "Therapeutic Massage", price: "60 min $100", note: null, highlight: false },
              { name: "Lymphatic Drainage Massage", price: "60 min $100", note: null, highlight: false },
              { name: "Dry Cupping", price: "60 min $90", note: null, highlight: false },
              { name: "Butt Lift", price: "30 min $60", note: null, highlight: false },
            ],
          },
        ],
      },
      {
        id: "skincare",
        title: "Skin Care",
        description:
          "Reveal your skin's true potential with our skin care services, designed to nurture and refresh your complexion and leave you feeling refreshed and rejuvenated.",
        startingFrom: "$70",
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Basic Facial", price: "$85", note: null, highlight: false },
              { name: "Microdermabrasion", price: "$90", note: null, highlight: false },
              { name: "Hydrafacial", price: "$100", note: null, highlight: false },
              { name: "Face Lift", price: "$70", note: null, highlight: false },
              { name: "Microneedling", price: "$150", note: null, highlight: false },
              { name: "Skin Rejuvenation", price: "$175", note: null, highlight: false },
              { name: "Skin Glow Booster", price: "$350", note: null, highlight: false },
            ],
          },
        ],
      },
      {
        id: "laser",
        title: "Laser Hair Removal",
        description:
          "Unveil the beauty and confidence of silky-smooth skin with our laser hair removal services, offering a lasting solution to unwanted hair growth.",
        startingFrom: "$29",
        menuGroups: [
          {
            label: "Face",
            items: [
              { name: "Full Face", price: "$75", note: null, highlight: false },
              { name: "Upper Lip", price: "$29", note: null, highlight: false },
              { name: "Chin", price: "$29", note: null, highlight: false },
            ],
          },
          {
            label: "Upper Body",
            items: [
              { name: "Underarms", price: "$30", note: null, highlight: false },
              { name: "Half Arms", price: "$90", note: null, highlight: false },
              { name: "Full Arms", price: "$120", note: null, highlight: false },
              { name: "Abdomen", price: "$69", note: null, highlight: false },
              { name: "Half Back", price: "$99", note: null, highlight: false },
              { name: "Full Back", price: "$150", note: null, highlight: false },
            ],
          },
          {
            label: "Lower Body",
            items: [
              { name: "Bikini Line", price: "$45", note: null, highlight: false },
              { name: "Bikini Brazilian", price: "$75", note: null, highlight: false },
              { name: "Half Legs", price: "$120", note: null, highlight: false },
              { name: "Full Legs", price: "$150", note: null, highlight: false },
            ],
          },
          {
            label: "Promotion",
            items: [
              { name: "Full Body", price: "$299 / session", note: null, highlight: true },
            ],
          },
        ],
      },
      {
        id: "eyebrows",
        title: "Eyebrows & Eyelashes",
        description:
          "Enhance your natural allure with our eyebrow and eyelash services, dedicated to shaping and enhancing your eyes.",
        startingFrom: "$50",
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Eyebrows Lamination", price: "$50", note: null, highlight: false },
              { name: "Eyelashes Tint & Lamination", price: "$70", note: null, highlight: false },
            ],
          },
        ],
      },
      {
        id: "nails",
        title: "Nail Care",
        description:
          "Revitalize your nails with our manicure services, promising a touch of elegance and perfection.",
        startingFrom: "$30",
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Gel Manicure", price: "$55", note: null, highlight: false },
              { name: "Shellac Manicure", price: "$40", note: null, highlight: false },
              { name: "Regular Manicure", price: "$30", note: null, highlight: false },
              { name: "French Manicure", price: "+$5 extra", note: null, highlight: false },
            ],
          },
        ],
      },
    ],
  },
  fr: {
    nav: {
      about: "À propos",
      services: "Services",
      pricing: "Tarifs",
      contact: "Contact",
    },
    hero: {
      heading1: "Un sanctuaire pour votre",
      heading2: "bien-être.",
      sub: "Entrez dans un espace où prendre soin de soi est un art de vivre, pas une réflexion après coup. Calme, naturel et profondément ressourçant.",
      cta: "Explorer les services",
    },
    about: {
      eyebrow: "Rencontrez votre praticienne",
      name: "Inas Alshanaa",
      bio: "Inas, la propriétaire passionnée du Medi-Spa Be Well with Inas, est une naturopathe certifiée avec trois ans d'expérience. Elle trouve sa joie à accompagner les gens dans leur parcours vers le bien-être. Son engagement sincère envers la santé holistique se ressent dans chacun de ses soins.",
    },
    servicesSection: {
      heading: "Nos Services",
      sub: "Des expériences conçues pour nourrir, restaurer et élever.",
      from: "À partir de",
      viewMenu: "Voir le menu",
    },
    pricingSection: {
      heading: "Menu des Services",
      sub: "Sélectionnez un service pour explorer notre menu complet.",
      onConsultation: "Sur consultation",
    },
    cta: {
      heading: "Prêt(e) à vous ressourcer?",
      sub: "Prenez rendez-vous dès aujourd'hui et commencez votre voyage vers la détente profonde et le bien-être holistique.",
      button: "Prendre rendez-vous",
    },
    footer: "Tous droits réservés.",
    services: [
      {
        id: "naturopathic",
        title: "Soins naturopathiques",
        description:
          "Découvrez l'approche holistique du bien-être avec nos services naturopathiques, où des soins personnalisés et des remèdes naturels se combinent pour favoriser votre santé globale.",
        startingFrom: "$75",
        bio: {
          text: "Inas, la propriétaire passionnée du Medi-Spa Be Well with Inas, est une naturopathe certifiée avec trois ans d'expérience. Elle trouve sa joie à accompagner les gens dans leur parcours vers le bien-être. Son engagement sincère envers la santé holistique se ressent dans chacun de ses soins.",
          instagram: "inas_alshanaa",
        },
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Consultation perte de poids", price: "$75", note: null, highlight: false },
              { name: "Programme perte de poids", price: "À partir de $130 / mois", note: "Plus de services disponibles", highlight: false },
            ],
          },
        ],
      },
      {
        id: "haircare",
        title: "Soins capillaires",
        description:
          "Sublimez votre style avec notre gamme complète de services capillaires, où notre coiffeur talentueux prend soin de chacun de vos besoins, des coupes et colorations aux traitements et coiffures.",
        startingFrom: "$35",
        menuGroups: [
          {
            label: "Coupes & Coiffure",
            items: [
              { name: "Coiffeur", price: "$35", note: null, highlight: false },
              { name: "Coupe de cheveux", price: "À partir de $35", note: null, highlight: false },
              { name: "Brushing", price: null, note: null, highlight: false },
            ],
          },
          {
            label: "Colorations",
            items: [
              { name: "Racines", price: "À partir de $55", note: null, highlight: false },
              { name: "Tête complète", price: "À partir de $75", note: null, highlight: false },
              { name: "Toner", price: "À partir de $40", note: null, highlight: false },
              { name: "Balayage", price: "À partir de $125", note: null, highlight: false },
              { name: "Traitement Botox capillaire", price: "À partir de $175", note: null, highlight: false },
              { name: "Mèches", price: "À partir de $225", note: null, highlight: false },
              { name: "Kératine", price: "À partir de $279", note: null, highlight: false },
            ],
          },
        ],
      },
      {
        id: "massage",
        title: "Massothérapie",
        description:
          "Vivez la sérénité et le rajeunissement grâce à nos massages sélectionnés, conçus pour vous offrir une relaxation et un bien-être ultimes.",
        startingFrom: "$60",
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Massage de relaxation", price: "60 min $85  ·  45 min $75  ·  30 min $65", note: null, highlight: false },
              { name: "Massage thérapeutique", price: "60 min $100", note: null, highlight: false },
              { name: "Drainage lymphatique", price: "60 min $100", note: null, highlight: false },
              { name: "Ventouses sèches", price: "60 min $90", note: null, highlight: false },
              { name: "Lifting des fessiers", price: "30 min $60", note: null, highlight: false },
            ],
          },
        ],
      },
      {
        id: "skincare",
        title: "Soins de la peau",
        description:
          "Révélez le vrai potentiel de votre peau avec nos soins cutanés, conçus pour nourrir et rafraîchir votre teint et vous laisser revitalisé(e).",
        startingFrom: "$70",
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Soin du visage de base", price: "$85", note: null, highlight: false },
              { name: "Microdermabrasion", price: "$90", note: null, highlight: false },
              { name: "Hydrafacial", price: "$100", note: null, highlight: false },
              { name: "Lifting du visage", price: "$70", note: null, highlight: false },
              { name: "Microneedling", price: "$150", note: null, highlight: false },
              { name: "Rajeunissement cutané", price: "$175", note: null, highlight: false },
              { name: "Booster éclat de peau", price: "$350", note: null, highlight: false },
            ],
          },
        ],
      },
      {
        id: "laser",
        title: "Épilation au laser",
        description:
          "Découvrez la beauté et la confiance d'une peau douce et soyeuse avec nos services d'épilation au laser, offrant une solution durable aux poils indésirables.",
        startingFrom: "$29",
        menuGroups: [
          {
            label: "Visage",
            items: [
              { name: "Visage complet", price: "$75", note: null, highlight: false },
              { name: "Lèvre supérieure", price: "$29", note: null, highlight: false },
              { name: "Menton", price: "$29", note: null, highlight: false },
            ],
          },
          {
            label: "Haut du corps",
            items: [
              { name: "Aisselles", price: "$30", note: null, highlight: false },
              { name: "Demi-bras", price: "$90", note: null, highlight: false },
              { name: "Bras complets", price: "$120", note: null, highlight: false },
              { name: "Abdomen", price: "$69", note: null, highlight: false },
              { name: "Demi-dos", price: "$99", note: null, highlight: false },
              { name: "Dos complet", price: "$150", note: null, highlight: false },
            ],
          },
          {
            label: "Bas du corps",
            items: [
              { name: "Ligne du bikini", price: "$45", note: null, highlight: false },
              { name: "Brésilien", price: "$75", note: null, highlight: false },
              { name: "Demi-jambes", price: "$120", note: null, highlight: false },
              { name: "Jambes complètes", price: "$150", note: null, highlight: false },
            ],
          },
          {
            label: "Promotion",
            items: [
              { name: "Corps complet", price: "$299 / séance", note: null, highlight: true },
            ],
          },
        ],
      },
      {
        id: "eyebrows",
        title: "Sourcils & Cils",
        description:
          "Mettez en valeur votre allure naturelle avec nos services de sourcils et de cils, dédiés à mettre en forme et sublimer votre regard.",
        startingFrom: "$50",
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Lamination des sourcils", price: "$50", note: null, highlight: false },
              { name: "Teinture & lamination des cils", price: "$70", note: null, highlight: false },
            ],
          },
        ],
      },
      {
        id: "nails",
        title: "Soins des ongles",
        description:
          "Revitalisez vos ongles avec nos services de manucure, promettant une touche d'élégance et de perfection.",
        startingFrom: "$30",
        menuGroups: [
          {
            label: null,
            items: [
              { name: "Manucure gel", price: "$55", note: null, highlight: false },
              { name: "Manucure shellac", price: "$40", note: null, highlight: false },
              { name: "Manucure classique", price: "$30", note: null, highlight: false },
              { name: "Manucure française", price: "+$5 en sus", note: null, highlight: false },
            ],
          },
        ],
      },
    ],
  },
} as const;

export type Translations = typeof translations.en;

interface LanguageContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: "en",
  setLocale: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const t = translations[locale] as unknown as Translations;
  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
