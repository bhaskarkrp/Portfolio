import {
  FaTable,
  FaProjectDiagram,
  FaTachometerAlt,
  FaLayerGroup,
  FaRobot,
} from "react-icons/fa";

// What I bring to a team, shown in the "Work with me" block.
// Each description is backed by a result from the case studies.
export const servicesData = [
  {
    id: 1,
    title: "Data-heavy UIs",
    description: "60,000-row bulk editing at Nike, with no lag.",
    icon: <FaTable />,
  },
  {
    id: 2,
    title: "Frontend architecture",
    description: "Micro-frontends that let 3 divisions ship independently.",
    icon: <FaProjectDiagram />,
  },
  {
    id: 3,
    title: "Performance",
    description: "35% faster page loads for 8k+ users.",
    icon: <FaTachometerAlt />,
  },
  {
    id: 4,
    title: "End-to-end ownership",
    description: "From the UI to the APIs feeding 10+ downstream systems.",
    icon: <FaLayerGroup />,
  },
  {
    id: 5,
    title: "AI-native workflow",
    description: "Faster with Claude Code and Cursor, same quality bar.",
    icon: <FaRobot />,
  },
];
