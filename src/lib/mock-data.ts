// Mock data for GrantPilot
export type Grant = {
  id: string;
  name: string;
  organization: string;
  amount: string;
  amountValue: number;
  deadline: string;
  daysLeft: number;
  country: string;
  category: string;
  type: "Government" | "Private" | "Foundation" | "Accelerator" | "Competition" | "University";
  matchScore: number;
  competition: "Low" | "Medium" | "High";
  difficulty: "Easy" | "Moderate" | "Hard";
  estimatedTime: string;
  description: string;
  tags: string[];
};

export const grants: Grant[] = [
  {
    id: "g1",
    name: "NSF SBIR Phase I — Deep Tech Innovation",
    organization: "National Science Foundation",
    amount: "$275,000",
    amountValue: 275000,
    deadline: "Mar 12, 2026",
    daysLeft: 18,
    country: "United States",
    category: "Research",
    type: "Government",
    matchScore: 94,
    competition: "Medium",
    difficulty: "Hard",
    estimatedTime: "40-60 hours",
    description: "Non-dilutive funding for early-stage deep-tech startups pursuing high-risk, high-reward R&D with commercial potential.",
    tags: ["AI", "Deep Tech", "R&D", "Non-dilutive"],
  },
  {
    id: "g2",
    name: "Horizon Europe — EIC Accelerator",
    organization: "European Innovation Council",
    amount: "€2,500,000",
    amountValue: 2500000,
    deadline: "Apr 03, 2026",
    daysLeft: 40,
    country: "European Union",
    category: "Startup",
    type: "Government",
    matchScore: 88,
    competition: "High",
    difficulty: "Hard",
    estimatedTime: "80-120 hours",
    description: "Blended finance combining grant and equity for breakthrough innovations with scaling potential across Europe.",
    tags: ["Climate", "Health", "Deep Tech", "Scale-up"],
  },
  {
    id: "g3",
    name: "Gates Foundation — Global Health Challenge",
    organization: "Bill & Melinda Gates Foundation",
    amount: "$100,000",
    amountValue: 100000,
    deadline: "Feb 28, 2026",
    daysLeft: 6,
    country: "Global",
    category: "Healthcare",
    type: "Foundation",
    matchScore: 81,
    competition: "Medium",
    difficulty: "Moderate",
    estimatedTime: "20-30 hours",
    description: "Seed funding for bold ideas tackling persistent global health and development challenges.",
    tags: ["Healthcare", "Global", "Impact"],
  },
  {
    id: "g4",
    name: "Y Combinator W26 Batch",
    organization: "Y Combinator",
    amount: "$500,000",
    amountValue: 500000,
    deadline: "Mar 25, 2026",
    daysLeft: 31,
    country: "United States",
    category: "Startup",
    type: "Accelerator",
    matchScore: 76,
    competition: "High",
    difficulty: "Moderate",
    estimatedTime: "10-15 hours",
    description: "World's leading startup accelerator. 3 months of intensive mentorship plus Demo Day to top-tier investors.",
    tags: ["Accelerator", "Equity", "Mentorship"],
  },
  {
    id: "g5",
    name: "DOE — Clean Energy Innovation Prize",
    organization: "U.S. Department of Energy",
    amount: "$1,000,000",
    amountValue: 1000000,
    deadline: "May 15, 2026",
    daysLeft: 82,
    country: "United States",
    category: "Energy",
    type: "Government",
    matchScore: 72,
    competition: "Medium",
    difficulty: "Hard",
    estimatedTime: "50-80 hours",
    description: "Funding clean energy startups commercializing breakthrough technologies in grid, storage, and renewables.",
    tags: ["Climate", "Energy", "Hardware"],
  },
  {
    id: "g6",
    name: "Cartier Women's Initiative Awards",
    organization: "Cartier",
    amount: "$100,000",
    amountValue: 100000,
    deadline: "Mar 30, 2026",
    daysLeft: 36,
    country: "Global",
    category: "Women Founded",
    type: "Competition",
    matchScore: 69,
    competition: "Medium",
    difficulty: "Moderate",
    estimatedTime: "25-35 hours",
    description: "Annual international entrepreneurship program supporting women-led businesses with measurable social impact.",
    tags: ["Women", "Impact", "Global"],
  },
  {
    id: "g7",
    name: "MIT Solve — Equitable Climate Solutions",
    organization: "MIT Solve",
    amount: "$150,000",
    amountValue: 150000,
    deadline: "Apr 18, 2026",
    daysLeft: 55,
    country: "Global",
    category: "Climate",
    type: "University",
    matchScore: 84,
    competition: "Medium",
    difficulty: "Moderate",
    estimatedTime: "20-30 hours",
    description: "Open innovation challenge for tech-driven solutions to equitable climate adaptation worldwide.",
    tags: ["Climate", "Tech", "Impact"],
  },
  {
    id: "g8",
    name: "Knight Foundation — Civic Innovation",
    organization: "John S. and James L. Knight Foundation",
    amount: "$250,000",
    amountValue: 250000,
    deadline: "Mar 08, 2026",
    daysLeft: 14,
    country: "United States",
    category: "Nonprofit",
    type: "Foundation",
    matchScore: 65,
    competition: "Low",
    difficulty: "Easy",
    estimatedTime: "15-20 hours",
    description: "Supporting projects that strengthen democracy, journalism, and the arts in American communities.",
    tags: ["Civic", "Media", "Community"],
  },
  {
    id: "g9",
    name: "NIH R01 — Biomedical Research",
    organization: "National Institutes of Health",
    amount: "$1,800,000",
    amountValue: 1800000,
    deadline: "Jun 05, 2026",
    daysLeft: 103,
    country: "United States",
    category: "Research",
    type: "Government",
    matchScore: 78,
    competition: "High",
    difficulty: "Hard",
    estimatedTime: "100+ hours",
    description: "Flagship NIH funding for mature investigator-initiated biomedical research projects over 3-5 years.",
    tags: ["Research", "Biomedical", "Multi-year"],
  },
];

export const applications = [
  { id: "a1", grantId: "g1", grantName: "NSF SBIR Phase I", status: "Preparing", deadline: "Mar 12", progress: 45, priority: "High" },
  { id: "a2", grantId: "g3", grantName: "Gates Global Health", status: "Submitted", deadline: "Feb 28", progress: 100, priority: "High" },
  { id: "a3", grantId: "g4", grantName: "Y Combinator W26", status: "Interested", deadline: "Mar 25", progress: 10, priority: "Medium" },
  { id: "a4", grantId: "g7", grantName: "MIT Solve Climate", status: "Under Review", deadline: "Apr 18", progress: 100, priority: "Medium" },
  { id: "a5", grantId: "g2", grantName: "EIC Accelerator", status: "Preparing", deadline: "Apr 03", progress: 62, priority: "High" },
  { id: "a6", grantId: "g8", grantName: "Knight Civic Innovation", status: "Interview", deadline: "Mar 08", progress: 100, priority: "Medium" },
  { id: "a7", grantId: "g5", grantName: "DOE Clean Energy", status: "Approved", deadline: "May 15", progress: 100, priority: "High" },
  { id: "a8", grantId: "g6", grantName: "Cartier Women's", status: "Rejected", deadline: "Mar 30", progress: 100, priority: "Low" },
];

export const kanbanColumns = [
  "Interested",
  "Preparing",
  "Submitted",
  "Under Review",
  "Interview",
  "Approved",
  "Rejected",
] as const;

export const notifications = [
  { id: "n1", title: "New high-match grant available", desc: "NSF SBIR Phase I matches your profile (94%)", time: "2m ago", type: "match", unread: true },
  { id: "n2", title: "Deadline approaching", desc: "Gates Global Health closes in 6 days", time: "1h ago", type: "deadline", unread: true },
  { id: "n3", title: "Application status updated", desc: "Knight Civic Innovation moved to Interview", time: "3h ago", type: "status", unread: true },
  { id: "n4", title: "Document expiring soon", desc: "Tax certificate expires next month", time: "1d ago", type: "document", unread: false },
  { id: "n5", title: "New funding program", desc: "EU Innovation Fund 2026 just opened", time: "2d ago", type: "match", unread: false },
];

export const documents = [
  { id: "d1", name: "Pitch Deck v4.pdf", folder: "Pitch Deck", size: "4.2 MB", updated: "Yesterday" },
  { id: "d2", name: "Business Registration.pdf", folder: "Business Registration", size: "820 KB", updated: "3 days ago" },
  { id: "d3", name: "2025 Financials.xlsx", folder: "Financial Statements", size: "1.1 MB", updated: "1 week ago" },
  { id: "d4", name: "Tax Form W-9.pdf", folder: "Tax Documents", size: "240 KB", updated: "2 weeks ago" },
  { id: "d5", name: "Research Whitepaper.pdf", folder: "Research Papers", size: "3.8 MB", updated: "1 month ago" },
  { id: "d6", name: "Letter of Support — MIT.pdf", folder: "Letters", size: "180 KB", updated: "2 days ago" },
  { id: "d7", name: "Incorporation Certificate.pdf", folder: "Certificates", size: "520 KB", updated: "6 months ago" },
  { id: "d8", name: "Business Plan 2026.docx", folder: "Business Plan", size: "2.4 MB", updated: "4 days ago" },
];

export const folders = [
  "Pitch Deck", "Business Registration", "Tax Documents", "Financial Statements",
  "Research Papers", "Letters", "Certificates", "Business Plan", "Contracts",
];

export const calendarEvents = [
  { date: 6, title: "Gates Global Health — deadline", type: "deadline" },
  { date: 8, title: "Knight Foundation interview", type: "meeting" },
  { date: 12, title: "NSF SBIR — submit", type: "submission" },
  { date: 18, title: "Mentor sync — YC application", type: "meeting" },
  { date: 25, title: "Y Combinator — apply", type: "deadline" },
];
