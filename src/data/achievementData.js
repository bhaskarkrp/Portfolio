import wowAward from "../components/Landing/img/wow awards.jpeg";
import shiningStar from "../components/Landing/img/shiningStar.jpeg";
import winAsATeam from "../components/Landing/img/nikeWinAsTeam.jpeg";
import Maximizers2026 from "../components/Landing/img/maximizers.jpeg";

export const achievementData = {
  bio: "A few milestones I'm proud of: recognition from the teams I've worked with for shipping high-impact work, solving hard problems, and raising the bar for the products we build.",
  achievements: [
    {
      id: -1,
      title: "MAXIMIZers 2026 - Win as a Team Award",
      details: `For going beyond engineering to own downstream integration end to end, from design and development to on-boarding, driving adoption across 8+ downstream consumer teams.`,
      date: "Nov, 2026",
      field: "Nike",
      image: Maximizers2026,
    },
    {
      id: 0,
      title: "Win as a Team Award",
      details: `Recognized with Win as a Team Award for building mass-BOM edit capability that saves 4,000 hours annually by enabling bulk operations across 1,000+ BOMs. Designed high-performance governed workflow handling up to 60,000 BOMs with zero lag using virtualization and incremental rendering, directly unblocking sustainability, compliance, and cost initiatives across Nike's FW Development Integration team.`,
      date: "Jan, 2026",
      field: "Nike",
      image: winAsATeam,
    },
    {
      id: 1,
      title: "Shining Star - Annual Award",
      details: `Recognized with the prestigious "Shining Star - Employee of the Year" award, highlighting exceptional
commitment to value delivery. Spearheaded transformative initiatives over the past year, driving significant
organizational profitability through strategic approaches and a dedication to excellence.`,
      date: "Oct, 2023",
      field: "InspironLabs",
      image: shiningStar,
    },
    // {
    //   id: 2,
    //   title: "Ripple Effect Award",
    //   details:
    //     "Received recognition for conducting an interactive session on Frontend Development, emphasizing HTML, CSS, React, and Redux for the Backend team.",
    //   date: "Jun, 2023",
    //   field: "InspironLabs",
    //   image: "",
    // },
    {
      id: 3,
      title: "Wow Awards - Warriors of waste",
      details: `Recognized for exceptional dedication and effort in identifying and implementing cost-saving measures, resulting
in savings of 11 lakhs per quarter.`,
      date: "Sept, 2022",
      field: "Snapdeal",
      image: wowAward,
    },
  ],
};

// Do not remove any fields.
// Leave it blank instead as shown below.

/*

export const achievementData = {
    bio : "",
    achievements : []
}

*/
