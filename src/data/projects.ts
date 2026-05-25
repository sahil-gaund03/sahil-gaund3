export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  category: "ai-ml" | "analytics" | "eda" | "saas";
  featured: boolean;
  icon: string; // Material Symbol icon name
  accentColor: "cyan" | "purple" | "pink" | "indigo" | "emerald";
}

export const projects: Project[] = [
  {
    id: "ai-data-saas",
    title: "AI Data SaaS",
    description:
      "An artificial intelligence-driven Software as a Service (SaaS) application focusing on processing and delivering data analytics with real-time insights and automated reporting.",
    techStack: ["Python", "FastAPI", "React", "TensorFlow", "PostgreSQL"],
    githubUrl: "https://github.com/sahil-gaund03/ai-data-saas",
    category: "saas",
    featured: true,
    icon: "cloud",
    accentColor: "cyan",
  },
  {
    id: "smart-loan-risk",
    title: "Smart Loan Risk System",
    description:
      "A machine learning system designed to evaluate financial data and predict the risk of loan defaults using advanced classification algorithms and feature engineering.",
    techStack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/sahil-gaund03/smart-loan-risk-system",
    category: "ai-ml",
    featured: true,
    icon: "account_balance",
    accentColor: "purple",
  },
  {
    id: "ai-spam-detection",
    title: "AI Spam Detection System",
    description:
      "A Natural Language Processing (NLP) model built to accurately classify messages or emails as spam or ham using advanced text vectorization and deep learning techniques.",
    techStack: ["Python", "TensorFlow", "NLTK", "Scikit-learn", "FastAPI"],
    githubUrl: "https://github.com/sahil-gaund03/AI-Spam-Detection-System",
    category: "ai-ml",
    featured: true,
    icon: "shield",
    accentColor: "cyan",
  },
  {
    id: "fraud-detection",
    title: "Fraud Detection",
    description:
      "An anomaly detection project utilizing machine learning techniques to identify fraudulent transactions in financial datasets with high precision and recall.",
    techStack: ["Python", "Scikit-learn", "XGBoost", "Pandas", "Seaborn"],
    githubUrl: "https://github.com/sahil-gaund03/fraud-detection",
    category: "ai-ml",
    featured: true,
    icon: "security",
    accentColor: "pink",
  },
  {
    id: "bank-churn-prediction",
    title: "Bank Customer Churn Prediction",
    description:
      "A machine learning project focused on Behavioral Customer Churn Prediction in Banking, featuring comprehensive data visualization and predictive modeling pipelines.",
    techStack: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com/sahil-gaund03/bank-customer-churn-prediction",
    category: "ai-ml",
    featured: true,
    icon: "trending_down",
    accentColor: "indigo",
  },
  {
    id: "hhs-children",
    title: "HHS Children Analytics",
    description:
      "Technical analysis of the Care Transition Efficiency & Placement Outcome Analytics, focusing on the CBP to HHS placement pipeline with actionable insights.",
    techStack: ["Python", "Pandas", "Matplotlib", "SQL"],
    githubUrl: "https://github.com/sahil-gaund03/HHS-childern",
    category: "analytics",
    featured: false,
    icon: "family_restroom",
    accentColor: "emerald",
  },
  {
    id: "ml-algorithm",
    title: "ML Algorithm Collection",
    description:
      "A collection of fundamental Machine Learning algorithms implemented from scratch, demonstrating core concepts in data science including regression, classification, and clustering.",
    techStack: ["Python", "NumPy", "Scikit-learn", "Matplotlib"],
    githubUrl: "https://github.com/sahil-gaund03/Ml_algorithm",
    category: "ai-ml",
    featured: false,
    icon: "hub",
    accentColor: "cyan",
  },
  {
    id: "churn-prediction",
    title: "Churn Prediction",
    description:
      "A generalized data science project focused on identifying factors that lead to customer attrition and building predictive models for retention strategies.",
    techStack: ["Python", "Scikit-learn", "Pandas", "Seaborn"],
    githubUrl: "https://github.com/sahil-gaund03/churn-prediction",
    category: "ai-ml",
    featured: false,
    icon: "person_off",
    accentColor: "purple",
  },
  {
    id: "website-data-analysis",
    title: "Website Data Analysis",
    description:
      "A data analytics project focusing on web traffic, user engagement metrics, and behavioral patterns using SQL and Python for actionable business insights.",
    techStack: ["Python", "SQL", "Pandas", "Plotly"],
    githubUrl: "https://github.com/sahil-gaund03/Website-Data-Analysis-Project",
    category: "analytics",
    featured: false,
    icon: "language",
    accentColor: "indigo",
  },
  {
    id: "google-search-analysis",
    title: "Google Search Analysis",
    description:
      "An exploratory analysis project examining Google search trends, query volumes, and keyword popularity over time using trend data and visualization.",
    techStack: ["Python", "Pandas", "Matplotlib", "Plotly"],
    githubUrl: "https://github.com/sahil-gaund03/Google-Search-Analysis",
    category: "eda",
    featured: false,
    icon: "search",
    accentColor: "cyan",
  },
  {
    id: "netflix-data-analysis",
    title: "Netflix Data Analysis",
    description:
      "An exploratory data analysis on the Netflix catalog, uncovering trends in movie and TV show releases, genres, ratings, and content distribution patterns.",
    techStack: ["Python", "Pandas", "Seaborn", "Matplotlib"],
    githubUrl: "https://github.com/sahil-gaund03/Netflix-data-analysis",
    category: "eda",
    featured: false,
    icon: "movie",
    accentColor: "pink",
  },
  {
    id: "diwali-sales-eda",
    title: "Diwali Sales EDA",
    description:
      "A comprehensive EDA project analyzing consumer purchasing behavior and sales trends during the Diwali festival season with demographic and regional insights.",
    techStack: ["Python", "Pandas", "Seaborn", "NumPy"],
    githubUrl: "https://github.com/sahil-gaund03/Diwali-Sales-Exploratory-Data-Analysis",
    category: "eda",
    featured: false,
    icon: "celebration",
    accentColor: "purple",
  },
  {
    id: "exploratory-data-analysis",
    title: "Exploratory Data Analysis",
    description:
      "A foundational repository containing various Python scripts and notebooks dedicated to data cleaning, manipulation, statistical analysis, and visualization.",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/sahil-gaund03/Exploratory-Data-Analysis",
    category: "eda",
    featured: false,
    icon: "analytics",
    accentColor: "emerald",
  },
  {
    id: "python-analysis",
    title: "Python Analysis",
    description:
      "A collection of Python-based data analysis scripts utilizing libraries like Pandas, NumPy, and Matplotlib to extract meaningful insights from raw datasets.",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/sahil-gaund03/Pyhton-Analysis",
    category: "analytics",
    featured: false,
    icon: "code",
    accentColor: "indigo",
  },
  {
    id: "achievement",
    title: "Achievements Portfolio",
    description:
      "A portfolio repository showcasing academic milestones, certifications, and hackathon participations including Applied & Generative AI projects.",
    techStack: ["Documentation", "Certifications", "AI Projects"],
    githubUrl: "https://github.com/sahil-gaund03/achivement-",
    category: "analytics",
    featured: false,
    icon: "emoji_events",
    accentColor: "cyan",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const allCategories = ["all", "ai-ml", "analytics", "eda", "saas"] as const;
export type Category = (typeof allCategories)[number];

export const categoryLabels: Record<Category, string> = {
  all: "All Projects",
  "ai-ml": "AI & ML",
  analytics: "Analytics",
  eda: "EDA",
  saas: "SaaS",
};
