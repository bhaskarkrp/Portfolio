import promptpedia from "../assets/svg/projects/promptpedia.webp";
import calenderView from "../assets/svg/projects/calenderView.webp";
import recruiterEmailView from "../assets/svg/projects/recruiterEmailView.webp";

export const projectsData = [
  {
    id: 6,
    projectName: "Recruiter Email Generator",
    projectDesc:
      "A simple and efficient Recruiter Email Generator that quickly helps job seekers craft professional emails for recruiters, job applications, referrals, and networking.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Radix-ui",
      "Lucide-react",
      "Zod",
      "Appwrite"
    ],
    code: "https://github.com/bhaskarkrp/Recruiter-Email-Generator",
    demo: "https://recruiter-email-generator.vercel.app/",
    image: recruiterEmailView,
  },
  {
    id: 5,
    projectName: "Event Calendar",
    projectDesc:
      "Event Calendar is a lightweight and user-friendly web application designed to help users efficiently manage and track events. Built with React, Next.js, and TypeScript, this project provides an intuitive UI for adding, editing, and viewing events in a calendar format.",
    tags: [
      "Next.js",
      "typeScript",
      "CSS",
      "calender-view",
      "localstorage",
      "zustand",
    ],
    code: "https://github.com/bhaskarkrp/Event-Calendar",
    demo: "https://event-calendar-ten-bice.vercel.app/",
    image: calenderView,
  },
  {
    id: 3,
    projectName: "PromptPedia",
    projectDesc:
      "PromptPedia is AI prompting tool for modern world to discover, create and share creative prompts.",
    tags: ["NextJs", "Tailwind", "Google Auth", "MongoDB"],
    code: "https://github.com/bhaskarkrp/promptpedia",
    demo: "https://promptpedia-okpv.vercel.app",
    image: promptpedia,
  },
];

// Do not remove any fields.
// Leave it blank instead as shown below

/* 
{
    id: 1,
    projectName: 'Car Pooling System',
    projectDesc: '',
    tags: ['Flutter', 'React'],
    code: '',
    demo: '',
    image: ''
}, 
*/
