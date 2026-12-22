import leadWorkflowImg from "../assets/n8n-lead-management-workflow.jpg"
import operationalWorkflowImg from "../assets/n8n-operational-workflow.jpg"
import supplierWorkflowImg from "../assets/n8n-supplier-compliance-workflow.jpg"
import leadDemo from "../assets/lead-management-workflow-automation.mp4"
import operationalDemo from "../assets/operational-requests-workflow-automation.mp4"
import supplierDemo from "../assets/supplier-compliance-system-automation-workflow.mp4"
import brieflyDemo from "../assets/Briefly - Executive Briefing Platform demo.mp4"


const BRIEFLY_DEMO_URL = brieflyDemo

export const featuredProject = {
  name: "Briefly",
  category: "AI Systems · Software Engineering · Workflow Automation",
  tagline: "AI-powered executive briefing & decision platform",
  lede: [
    "Important information is scattered across email, calendars, and task-management systems. Executives shouldn't have to manually reconstruct what matters every morning.",
    "Briefly connects those systems and turns fragmented operational information into a structured briefing — helping surface priorities, upcoming commitments, relevant communication, tasks, and actions requiring attention.",
    "Built across both software engineering and workflow automation, Briefly combines application logic, APIs, system integrations, orchestration, and an AI decision layer into one operational system.",
  ],
  problem: "Information is fragmented across multiple operational tools — email, calendars, and task managers each hold a piece of the picture, with no shared view of what matters right now.",
  solution: "Briefly connects those systems and uses an AI decision layer to organise the relevant context into one executive briefing, surfacing priorities, commitments, and actions that need attention.",
  architecture: {
    sourcesLabel: "Information sources",
    sources: ["Gmail", "Google Calendar", "ClickUp"],
    orchestration: { label: "Orchestration", name: "n8n" },
    decision: { label: "Decision layer", name: "OpenAI" },
    application: { label: "Application", name: "Briefly" },
  },
  positioning: "One system, multiple tools, one decision layer.",
  stack: ["OpenAI", "n8n", "Gmail API", "Google Calendar API", "ClickUp", "APIs", "Python", "React"],
  live: "",
  demo: BRIEFLY_DEMO_URL,
  github: "",
}

export const projects = [
  {
    id: 1, num: "01",
    name: "Tareka",
    tagline: "Recycling, recovery and upcycling directory for Kenya",
    problem: "Finding legitimate recycling and material recovery businesses in Kenya is difficult. Information is scattered, many businesses have little online visibility, and people often don't know where to take materials they want to recycle or repurpose.",
    solution: "A searchable directory connecting people with verified recycling, recovery and upcycling businesses across Kenya. Each listing provides information about the business, accepted materials, location, operating hours and available services, making it easier to find appropriate recovery options.",
    stack: ["FastAPI", "PostgreSQL", "Next.js", "TypeScript", "Python", "SQLAlchemy"],
    image: "/tareka.png",
    github: "",
    live: "https://www.tareka.directory/",
  },
  {
    id: 2, num: "02",
    name: "TerraFold Trace",
    tagline: "Supply chain traceability and sustainability intelligence platform",
    problem: "Produce moves through multiple hands — farmer, aggregator, warehouse, buyer — with no traceability, making quality disputes and fraud nearly impossible to resolve.",
    solution: "A role-based traceability system that tracks every batch from farm to buyer with timestamped records, status updates, and purchase order management. Full audit trail from field to invoice. (Associated with Moringa School's capstone project)",
    stack: ["React", "Flask", "SQLAlchemy", "PostgreSQL", "JWT"],
    image: "/terrafold.jpg",
    github: "",
    live: "https://terrafold-frontend.onrender.com/login",
  },
]

export const workflows = [
  {
    id: 1, num: "01",
    name: "Lead Intelligence",
    tagline: "Revenue intake automation",
    problem: "Inbound leads are manually reviewed, inconsistently prioritised, and delayed in response — resulting in lost conversion opportunities.",
    solution: "This system ingests every lead instantly, applies AI-based scoring to evaluate intent and quality, and routes each into structured pipelines (Hot, Warm, Cold) with automated follow-up actions. Every lead is logged, classified, and acted on in real time.",
    tools: ["n8n", "OpenAI GPT-4o", "Google Sheets", "Gmail", "Slack", "Webhook"],
    image: leadWorkflowImg,
    demo: leadDemo,
    notion: "https://YOUR_NOTION_CASE_STUDY_LINK",
    live: "",
    comingSoon: false,
    level: "Level 1",
  },
  {
    id: 2, num: "02",
    name: "Operational Workflow",
    tagline: "Internal operations routing",
    problem: "Internal requests — onboarding, task assignments, escalations — are scattered across email and chat, leading to delays and unclear ownership.",
    solution: "Captures all incoming operational requests, uses AI to classify type and urgency, and routes each into the correct departmental queue with defined priority levels. Every request is tracked through its lifecycle with automated notifications.",
    tools: ["n8n", "OpenAI GPT-4o", "Google Sheets", "Gmail", "Slack", "Switch Node"],
    image: operationalWorkflowImg,
    demo: operationalDemo,
    notion: "",
    live: "",
    comingSoon: false,
    level: "Level 2",
  },
  {
    id: 3, num: "03",
    name: "Supplier Compliance",
    tagline: "Governance and risk management",
    problem: "Supplier onboarding is manual, inconsistent, and lacks auditability — creating risk exposure and compliance gaps.",
    solution: "Evaluates each supplier using AI-driven risk scoring combined with rule-based validation for documentation completeness and fraud indicators. Suppliers are automatically routed into Approved, Review, or Rejected pipelines with a full immutable audit trail.",
    tools: ["n8n", "OpenAI GPT-4o", "Google Sheets", "Gmail", "Slack", "Compliance Rules Engine"],
    image: supplierWorkflowImg,
    demo: supplierDemo,
    github: "https://github.com/YOUR_USERNAME/n8n-supplier-compliance-engine",
    notion: "",
    live: "",
    comingSoon: false,
    level: "Level 3",
  },
]

export const skills = {
  "Backend": ["Python", "FastAPI", "Flask", "PostgreSQL", "SQLAlchemy", "REST APIs", "pytest"],
  "Frontend": ["React", "Nextjs", "HTML/CSS", "Tailwind"],
  "Automation & AI": ["n8n", "OpenAI GPT-4o", "Anthropic Claude"],
  "Tools": ["Git", "GitHub", "Docker", "Postman", "Google Sheets API", "Notion"],
}
