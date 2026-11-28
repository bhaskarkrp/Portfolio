// Featured work. Keep each to: problem → approach → impact.
// `flow` renders as a simple left-to-right architecture diagram.
// `demo: "virtual-grid"` embeds the live 60k-row demo.
export const caseStudiesData = [
  {
    id: "mass-bom-edit",
    company: "Nike",
    year: "2025 – 2026",
    title: "Mass BOM Edit",
    tagline: "Editing 60,000 bills of materials at once, without the browser breaking a sweat.",
    problem:
      "Product teams changed BOMs one at a time. Sustainability, compliance and cost initiatives needed the same change applied across thousands of BOMs, and the existing UI couldn't render more than a few hundred rows without freezing.",
    approach: [
      "Virtualized grid that renders only the rows on screen, so 60,000 rows cost the same as 30.",
      "Selection and pending edits kept as normalized state (ID sets and override maps), so selecting everything or previewing a change is instant.",
      "Reusable selection and editing components with client-side validation that blocks invalid submissions before they reach the API.",
      "Asynchronous bulk-update pipeline: uploads via S3 presigned URLs, background processing on EKS, ECS and Lambda, with queuing, live status and safe retry/rollback.",
    ],
    flow: ["Virtualized grid", "Selection & preview", "Validation", "S3 upload", "Workers (EKS · ECS · Lambda)", "Live status"],
    metrics: [
      { value: "60k", label: "BOMs in one edit, no lag" },
      { value: "4,000 hrs", label: "saved per year" },
      { value: "1,000+", label: "BOMs per bulk operation" },
    ],
    tags: ["React", "TypeScript", "Virtualization", "AWS"],
    quote: {
      text: "MassBOM was at risk due to external dependencies. Bhaskar played a pivotal role by delivering major features at lightning speed, ensuring we met our deadlines.",
      author: "Pankaj Sahni, Senior Engineering Manager at Nike",
    },
    award: "Win as a Team Award, Nike",
    demo: "virtual-grid",
  },
  {
    id: "micro-frontends",
    company: "Nike",
    year: "2025 – 2026",
    title: "Micro-frontends & downstream integration",
    tagline: "Letting three divisions ship independently, and 10+ systems consume BOM data in real time.",
    problem:
      "Three divisions shared one frontend release train, so every change waited on everyone else. Downstream systems each integrated with BOM data in their own way, making changes slow and brittle.",
    approach: [
      "Split the app into a React 19 / TypeScript shell with Module Federation remotes, so each division deploys on its own schedule.",
      "Shared design components and contracts between remotes to keep the experience consistent.",
      "Owned BOM's downstream integration end to end: one unified API plus Kafka / EventBridge streaming for change events.",
      "Onboarded consumer teams directly, from design reviews through to production.",
    ],
    flow: ["Shell app", "Division remotes ×3", "Unified BOM API", "Kafka / EventBridge", "10+ consumers"],
    metrics: [
      { value: "60%", label: "faster release cycles" },
      { value: "35%", label: "faster page loads for 8k+ users" },
      { value: "50k+", label: "events streamed per day" },
    ],
    tags: ["React 19", "Module Federation", "Kafka", "EventBridge"],
    quote: {
      text: "You have been so much more than a SWE2. You have raised the bar for what that role can mean within a team. You took ownership of the entire downstream implementation.",
      author: "Akash Shah, Engineering Manager at Nike",
    },
    award: "MAXIMIZers 2026, Win as a Team Award, Nike",
  },
  {
    id: "optum-navigator",
    company: "InspironLabs · for Optum (UnitedHealthcare)",
    year: "2023 – 2025",
    title: "Optum Navigator",
    tagline: "Rebuilding a healthcare product from the ground up, as a core frontend engineer.",
    problem:
      "Optum needed its old Navigator replaced with a new, modern application for the largest healthcare provider in the US. Users had to get through complex, multi-step flows correctly, so mistakes and confusing screens had a real cost.",
    approach: [
      "Built core screens and reusable React and TypeScript components of the new Navigator from scratch.",
      "Designed clear, forgiving form flows with client-side validation to catch mistakes before submission.",
      "Profiled the app with analytics and fixed the performance bottlenecks that slowed users down.",
      "Shipped features end to end in agile sprints, working closely with design, QA and backend engineers.",
    ],
    metrics: [
      { value: "+25%", label: "user satisfaction" },
      { value: "−15%", label: "user errors" },
      { value: "Old → New", label: "rebuilt from the ground up" },
    ],
    tags: ["React", "TypeScript", "Healthcare"],
    award: "Shining Star, Employee of the Year, InspironLabs",
  },
];
