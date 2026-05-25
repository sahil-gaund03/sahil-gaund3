export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issuerBrand: "ibm" | "aws" | "google" | "simplilearn" | "linkedin" | "hp" | "databricks" | "microsoft" | "other";
  dateIssued?: string;
  verificationUrl?: string;
  isBadge: boolean;
}

export const certifications: Certification[] = [
  {
    id: "cert-1",
    name: "AI And Machine Learning Full Course",
    issuer: "IBM Skills Build & Simplilearn",
    issuerBrand: "ibm",
    isBadge: false,
  },
  {
    id: "cert-2",
    name: "Applied Data Science with Python",
    issuer: "Cognitive Class (Powered by IBM Skills Network)",
    issuerBrand: "ibm",
    isBadge: false,
  },
  {
    id: "cert-3",
    name: "AWS Foundations: Machine Learning Basics",
    issuer: "Simplilearn & AWS",
    issuerBrand: "aws",
    isBadge: false,
  },
  {
    id: "cert-4",
    name: "Create Image Captioning Models",
    issuer: "Simplilearn (Powered by Google Cloud)",
    issuerBrand: "google",
    isBadge: false,
  },
  {
    id: "cert-5",
    name: "Data Analysis with Python",
    issuer: "Cognitive Class (Provided by IBM)",
    issuerBrand: "ibm",
    isBadge: false,
  },
  {
    id: "cert-6",
    name: "Data Visualization with Python",
    issuer: "Cognitive Class (Provided by IBM)",
    issuerBrand: "ibm",
    isBadge: false,
  },
  {
    id: "cert-7",
    name: "Fundamentals of ML and AI",
    issuer: "AWS Training & Certification",
    issuerBrand: "aws",
    isBadge: false,
  },
  {
    id: "cert-8",
    name: "Get Started with Databricks for ML",
    issuer: "Simplilearn & Databricks",
    issuerBrand: "databricks",
    isBadge: false,
  },
  {
    id: "cert-9",
    name: "Google Analytics Certification",
    issuer: "Google Analytics",
    issuerBrand: "google",
    isBadge: false,
  },
  {
    id: "cert-10",
    name: "AI for Beginners",
    issuer: "HP Foundation (HP LIFE)",
    issuerBrand: "hp",
    isBadge: false,
  },
  {
    id: "cert-11",
    name: "Innovating with Google Cloud AI",
    issuer: "Simplilearn (Powered by Google Cloud)",
    issuerBrand: "google",
    isBadge: false,
  },
  {
    id: "cert-12",
    name: "Introduction to Generative AI",
    issuer: "Simplilearn (Powered by Google Cloud)",
    issuerBrand: "google",
    isBadge: false,
  },
  {
    id: "cert-13",
    name: "Introduction to Large Language Models",
    issuer: "IBM Skills Build",
    issuerBrand: "ibm",
    isBadge: false,
  },
  {
    id: "cert-14",
    name: "Introduction to Large Language Models",
    issuer: "Simplilearn (Powered by Google Cloud)",
    issuerBrand: "google",
    isBadge: false,
  },
  {
    id: "cert-15",
    name: "Prompt Engineering with GitHub Copilot",
    issuer: "Simplilearn (Powered by Microsoft)",
    issuerBrand: "microsoft",
    isBadge: false,
  },
  {
    id: "cert-16",
    name: "Learning C++",
    issuer: "LinkedIn Learning",
    issuerBrand: "linkedin",
    isBadge: false,
  },
  {
    id: "cert-17",
    name: "Machine Learning Using Python",
    issuer: "Simplilearn",
    issuerBrand: "simplilearn",
    isBadge: false,
  },
  {
    id: "cert-18",
    name: "Machine Learning with Python",
    issuer: "Cognitive Class (Provided by IBM)",
    issuerBrand: "ibm",
    isBadge: false,
  },
  {
    id: "cert-19",
    name: "Test Driven Development with Python",
    issuer: "Cognitive Class (Provided by BDU)",
    issuerBrand: "ibm",
    isBadge: false,
  },
  {
    id: "cert-20",
    name: "Python 101 for Data Science",
    issuer: "Cognitive Class (Provided by IBM)",
    issuerBrand: "ibm",
    isBadge: false,
  },
  {
    id: "cert-21",
    name: "Python Data Analysis",
    issuer: "LinkedIn Learning",
    issuerBrand: "linkedin",
    isBadge: false,
  },
  {
    id: "cert-22",
    name: "YUVA AI for All",
    issuer: "Simplilearn & INDIAI",
    issuerBrand: "simplilearn",
    isBadge: false,
  },
];

export const ibmBadges: Certification[] = [
  {
    id: "badge-1",
    name: "Python for Data Science",
    issuer: "IBM",
    issuerBrand: "ibm",
    dateIssued: "Feb 12, 2026",
    verificationUrl: "https://www.credly.com/badges/926906f8-f953-466f-86f2-3c639f51bb1b",
    isBadge: true,
  },
  {
    id: "badge-2",
    name: "Data Analysis Using Python",
    issuer: "IBM",
    issuerBrand: "ibm",
    dateIssued: "Feb 13, 2026",
    verificationUrl: "https://www.credly.com/badges/891ecb55-9a90-45b3-a4ba-329fc818c001",
    isBadge: true,
  },
  {
    id: "badge-3",
    name: "Applied Data Science with Python — Level 2",
    issuer: "IBM",
    issuerBrand: "ibm",
    dateIssued: "Feb 19, 2026",
    verificationUrl: "https://www.credly.com/badges/e9822d00-e4ba-4175-a153-6e9302fe11af",
    isBadge: true,
  },
  {
    id: "badge-4",
    name: "Data Visualization Using Python",
    issuer: "IBM",
    issuerBrand: "ibm",
    dateIssued: "Feb 19, 2026",
    verificationUrl: "https://www.credly.com/badges/e3203746-14b4-4947-9f22-9d637d9a38a2",
    isBadge: true,
  },
  {
    id: "badge-5",
    name: "Machine Learning with Python — Level 1",
    issuer: "IBM",
    issuerBrand: "ibm",
    dateIssued: "Feb 23, 2026",
    verificationUrl: "https://www.credly.com/badges/7df2f429-05f7-4a86-abbf-540523441173",
    isBadge: true,
  },
];

export const allCertifications = [...ibmBadges, ...certifications];

export const brandColors: Record<Certification["issuerBrand"], string> = {
  ibm: "#0f62fe",
  aws: "#ff9900",
  google: "#4285f4",
  simplilearn: "#00c4b4",
  linkedin: "#0a66c2",
  hp: "#0096d6",
  databricks: "#ff3621",
  microsoft: "#00a4ef",
  other: "#6b7280",
};
