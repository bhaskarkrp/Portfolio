import { BsCodeSlash } from "react-icons/bs";
import {
  FaLaptopCode,
  FaRocket,
  FaFigma,
  FaSearch,
  FaReact,
  FaTachometerAlt,
  FaChalkboardTeacher,
} from "react-icons/fa";

// Shown in a 4-column grid on desktop; keep the count a multiple of 4
export const servicesData = [
  // Freelance / client work
  {
    id: 1,
    title: "Freelance Web Development",
    description:
      "Websites and landing pages for businesses and creators, designed, built, deployed and handed over ready to grow.",
    icon: <FaLaptopCode />,
  },
  {
    id: 2,
    title: "MVP & SaaS Development",
    description:
      "Turning your idea into a working product with Next.js, auth, database and payments, shipped fast so you can validate early.",
    icon: <FaRocket />,
  },
  {
    id: 3,
    title: "Figma to Code",
    description:
      "Pixel-perfect, responsive React components from your Figma designs, with clean, reusable code your team can build on.",
    icon: <FaFigma />,
  },
  {
    id: 4,
    title: "SEO & Website Revamps",
    description:
      "Modernizing outdated sites with better structure, Core Web Vitals and technical SEO that help you rank and convert.",
    icon: <FaSearch />,
  },

  // Engineering expertise
  {
    id: 5,
    title: "React & Next.js Development",
    description:
      "Fast, accessible web apps built with React, Next.js and TypeScript, from first prototype to production.",
    icon: <FaReact />,
  },
  {
    id: 6,
    title: "Frontend Architecture",
    description:
      "Scalable component libraries, state management and patterns that keep large codebases easy to change.",
    icon: <BsCodeSlash />,
  },
  {
    id: 7,
    title: "Performance Optimization",
    description:
      "Profiling and fixing slow UIs: virtualization, code-splitting and rendering strategies that handle heavy data.",
    icon: <FaTachometerAlt />,
  },
  {
    id: 8,
    title: "Mentoring & Code Reviews",
    description:
      "Hands-on guidance for developers and teams on React, TypeScript, and writing maintainable frontend code.",
    icon: <FaChalkboardTeacher />,
  },
];
