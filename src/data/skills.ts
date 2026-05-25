export interface Skill {
  name: string;
  icon: string;
  level: number; // 0-100
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming",
    icon: "terminal",
    skills: [
      { name: "Python", icon: "🐍", level: 95 },
      { name: "C++", icon: "⚡", level: 70 },
      { name: "SQL", icon: "🗄️", level: 85 },
      { name: "JavaScript", icon: "🌐", level: 65 },
      { name: "HTML/CSS", icon: "🎨", level: 75 },
    ],
  },
  {
    id: "ai-ml",
    name: "AI / ML",
    icon: "psychology",
    skills: [
      { name: "Machine Learning", icon: "🤖", level: 90 },
      { name: "Deep Learning", icon: "🧠", level: 80 },
      { name: "NLP", icon: "💬", level: 85 },
      { name: "TensorFlow", icon: "📐", level: 82 },
      { name: "Scikit-learn", icon: "📊", level: 90 },
      { name: "Generative AI", icon: "✨", level: 75 },
    ],
  },
  {
    id: "data-science",
    name: "Data Science",
    icon: "science",
    skills: [
      { name: "Pandas", icon: "🐼", level: 95 },
      { name: "NumPy", icon: "🔢", level: 90 },
      { name: "Data Cleaning", icon: "🧹", level: 92 },
      { name: "Feature Engineering", icon: "⚙️", level: 85 },
      { name: "Statistical Analysis", icon: "📈", level: 80 },
    ],
  },
  {
    id: "visualization",
    name: "Data Visualization",
    icon: "bar_chart",
    skills: [
      { name: "Matplotlib", icon: "📉", level: 90 },
      { name: "Seaborn", icon: "🌊", level: 88 },
      { name: "Plotly", icon: "📊", level: 75 },
      { name: "Power BI", icon: "📋", level: 65 },
    ],
  },
  {
    id: "cloud-tools",
    name: "Cloud & Tools",
    icon: "cloud",
    skills: [
      { name: "AWS", icon: "☁️", level: 70 },
      { name: "Google Cloud", icon: "🌩️", level: 68 },
      { name: "Databricks", icon: "🔥", level: 60 },
      { name: "GitHub", icon: "🐙", level: 90 },
      { name: "Git", icon: "🔀", level: 88 },
      { name: "FastAPI", icon: "⚡", level: 72 },
    ],
  },
];
