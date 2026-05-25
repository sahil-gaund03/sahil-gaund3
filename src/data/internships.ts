export interface Internship {
  id: string;
  company: string;
  program: string;
  role: string;
  date: string;
  period: string;
  tasks: string[];
  verificationCode: string;
  issuedBy: string;
  accentColor: string;
  icon: string;
}

export const internships: Internship[] = [
  {
    id: "intern-1",
    company: "Deloitte",
    program: "Data Analytics Job Simulation",
    role: "Data Analytics Intern",
    date: "April 1st, 2026",
    period: "April 2026",
    tasks: [
      "Advanced data analysis and pattern recognition",
      "Forensic technology investigation",
      "Data-driven decision making",
    ],
    verificationCode: "gmLmiDHsAz7taLzw4",
    issuedBy: "Forage",
    accentColor: "#86bc25",
    icon: "analytics",
  },
  {
    id: "intern-2",
    company: "TATA",
    program: "GenAI Powered Data Analytics Simulation",
    role: "GenAI Data Analyst",
    date: "March 31st, 2026",
    period: "March 2026",
    tasks: [
      "Exploratory data analysis and risk profiling",
      "Predicting delinquency with AI models",
      "Business report and data storytelling",
      "Implementing AI-driven collections strategy",
    ],
    verificationCode: "ffqCX2xXj9Y27cdbv",
    issuedBy: "Forage",
    accentColor: "#0066b3",
    icon: "smart_toy",
  },
  {
    id: "intern-3",
    company: "Commonwealth Bank",
    program: "Software Engineering Job Simulation",
    role: "Software Engineering Intern",
    date: "February 14th, 2026",
    period: "February 2026",
    tasks: [
      "Full-stack website development",
      "Financial cybersecurity analysis",
      "UI/UX website styling",
      "Web hosting proposal writing",
    ],
    verificationCode: "Mdjovq9MWwk5XMZES",
    issuedBy: "Forage",
    accentColor: "#ffd100",
    icon: "code",
  },
];
