import resume from "../assets/pdf/Frontend-Eng.pdf";

export const headerData = {
  name: "Bhaskar Kumar",
  smallIntro: "I'm Bhaskar Kumar",
  role: "Software Engineer 2 at Nike",
  // Hero headline: what you're known for, in one line
  headline: "I build fast interfaces for massive data.",
  desciption:
    "Frontend engineer with 4+ years shipping React and TypeScript products at Nike, for Optum (UnitedHealthcare) and at Snapdeal. I specialise in data-heavy UIs, micro-frontends and the performance work that keeps them feeling instant.",
  // Proof shown under the hero
  stats: [
    { value: "60,000", label: "BOMs edited at once" },
    { value: "4,000 hrs", label: "saved per year at Nike" },
    { value: "60%", label: "faster release cycles" },
  ],
  companies: ["Nike", "Optum", "InspironLabs", "Snapdeal"],
  resumePdf: resume,
};
