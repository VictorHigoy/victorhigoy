interface Project {
  title: string;
  category: string;
  added: number;
  technologies: string[];
  description: string;
  image: string;
  imageAlt: string;
  backdrop: string;
  link: string;
  status: "live" | "archived" | "In Development";
  caseStudy?: string;
}

export const dwell = {
  title: "DWELL",
  subtitle: "Premium Real Estate Marketplace",
  category: "Real Estate / Web Application",
  role: "Full-Stack Developer & UI/UX Designer",
  type: "Personal Project",
  added: 2026,
  technologies: [
    "Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui",
    "Motion", "Zustand", "Leaflet", "OpenStreetMap", "Vercel",
  ],
  description:
    "DWELL is an independent portfolio project with 30 fictional property listings. I built this premium real estate marketplace with Next.js and TypeScript so visitors can search an interactive map, compare homes side by side, estimate mortgage payments and save a shortlist.",
  image: "/images/projects/dwell/home.webp",
  imageAlt: "DWELL homepage with a property search for homes in the Philippines.",
  backdrop: "#d6dfd7",
  link: "https://dwell-sigma.vercel.app/",
  github: "https://github.com/VictorHigoy/dwell",
  caseStudy: "/projects/dwell",
  status: "In Development" as const,
};

// "Added" is the first year in the portfolio, not a claimed launch date.
// Keep original URLs for archived work so a restored site can be relinked.
export const projects: Project[] = [
  dwell,
  {
    title: "Back to the Futr",
    category: "Frontend development",
    added: 2025,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Figma"],
    description:
      "BackToTheFutr.com is the official hub for the Back to the Future franchise—offering canon news, upcoming events, licensed merchandise, film updates, cast announcements, curated collectibles, screenings, and fan experiences directly from the creators. It was designed by Gillianne Dela Cruz and implemented by Victor Higoy Jr and John Ogama.",
    image: "/img/backtothefutrProject.png",
    imageAlt: "Dark purple Futr landing page and prediction screens on desktop and mobile.",
    backdrop: "#d9d6f2",
    link: "https://www.backtothefutr.com/",
    status: "archived",
  },
  {
    title: "Second Breakfast",
    category: "Frontend development",
    added: 2025,
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Figma"],
    description:
      "SecondBreakfast.Quest offers a playful, community-driven hub inspired by gaming culture—celebrating hobbit-style joy with curated events, whimsical imagery, and shared storytelling. It fosters a vibrant atmosphere centered on food, fun, and camaraderie. It was designed by Gillianne Dela Cruz and implemented by Victor Higoy Jr.",
    image: "/img/secondBreakfast.png",
    imageAlt: "Yellow illustrated homepage and product pages on laptop and phone screens.",
    backdrop: "#ffdb97",
    link: "https://secondbreakfast.quest/",
    status: "archived",
  },
  {
    title: "Fitness Calculation",
    category: "Web application",
    added: 2023,
    technologies: ["Next.js", "TypeScript", "Bootstrap", "Figma"],
    description:
      "Fitness Calculation is a web application that enables you to calculate your BMI and calories based on your goal, including diet plans. It offers valuable insights about training and nutrition for enhanced knowledge in these areas.",
    image: "/img/FitnessCalculationProject.png",
    imageAlt: "Fitness Guide homepage, training menu, and mobile BMI calculator.",
    backdrop: "#c6ded9",
    link: "https://fitness-calculation.vercel.app/",
    status: "live",
  },
  {
    title: "Outsourced Manpower",
    category: "WordPress development",
    added: 2025,
    technologies: ["Figma", "WordPress", "ClickFunnels"],
    description:
      "Outsourced Manpower is a comprehensive platform offering a range of virtual assistant services, including executive assistance, accounting, human resources, marketing, and sales support.",
    image: "/img/OutsourcedManpower.png",
    imageAlt: "Virtual assistant services homepage with a dark background and red booking links.",
    backdrop: "#ced5ec",
    link: "https://outsourcedmanpower.com/",
    status: "live",
  },
  {
    title: "Singh Signs",
    category: "Business website",
    added: 2023,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    description:
      "Singh Signs is a versatile web application that offers services like engraving, engineering, design, permits, and the sign master program. It provides users with essential information about its services.",
    image: "/img/SinghSignProject.png",
    imageAlt: "Blue signage and branding website with a mobile navigation menu.",
    backdrop: "#d9dde0",
    link: "https://singh-signs.vercel.app/",
    status: "archived",
  },
  {
    title: "Learning Management System",
    category: "Capstone project",
    added: 2023,
    technologies: ["React", "Bootstrap", "Sass", "Laravel", "MySQL"],
    description:
      "Learning Management System is a capstone project designed for six users. It offers a comprehensive approach in managing learning materials, account creation, subject tagging, and more in a systematic manner.\n\nFeatures: Random Snapshot, bulk creation and tagging of subjects, email notifications, robust exam interface, and faster transaction requests.",
    image: "/img/lmsProject.png",
    imageAlt: "Bestlink course dashboard, student records, and mobile login screen.",
    backdrop: "#cbdfee",
    link: "https://lms.bcpsms.com/",
    status: "archived",
  },
];
