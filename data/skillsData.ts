export interface Skill {
  name: string;
  category: "Programming" | "AI" | "Machine Learning" | "Frontend" | "Backend" | "Database" | "Cloud" | "Tools";
  iconName: string;
  description: string;
  glowColor: string; // custom color token for the hover glow effect
}

export const skills: Skill[] = [
  // Programming
  {
    name: "Python",
    category: "Programming",
    iconName: "Code",
    description: "Core language for ML modeling, data analytics, scripting, and backend integrations.",
    glowColor: "rgba(0, 245, 255, 0.4)" // cyan
  },
  {
    name: "Data Analysis",
    category: "Programming",
    iconName: "BarChart4",
    description: "Statistical modeling, data preprocessing, exploratory analysis, and visualizations.",
    glowColor: "rgba(0, 245, 255, 0.4)" // cyan
  },
  {
    name: "Data Engineering",
    category: "Programming",
    iconName: "Database",
    description: "Designing reliable ETL data pipelines, data warehousing, and system integrations.",
    glowColor: "rgba(0, 255, 148, 0.4)" // green
  },
  {
    name: "Java",
    category: "Programming",
    iconName: "Terminal",
    description: "Enterprise software structure, backend services, and application design.",
    glowColor: "rgba(255, 90, 0, 0.3)" // orange
  },

  // AI & Machine Learning
  {
    name: "Machine Learning",
    category: "Machine Learning",
    iconName: "BrainCircuit",
    description: "Feature engineering, regression models, classification systems, and SVMs.",
    glowColor: "rgba(124, 58, 237, 0.4)" // purple
  },
  {
    name: "Deep Learning",
    category: "AI",
    iconName: "Cpu",
    description: "Artificial Neural Networks (ANNs), CNNs for vision, and optimization architectures.",
    glowColor: "rgba(0, 255, 148, 0.4)" // green
  },
  {
    name: "Natural Language Processing",
    category: "AI",
    iconName: "MessageSquareText",
    description: "Text embedding extraction, TF-IDF scoring, sentiment mapping, and transformers.",
    glowColor: "rgba(0, 245, 255, 0.4)" // cyan
  },
  {
    name: "Scikit-Learn",
    category: "Machine Learning",
    iconName: "Binary",
    description: "Model selection pipelines, hyperparameters tuning, cross-validation analytics.",
    glowColor: "rgba(255, 110, 0, 0.3)" // orange
  },
  {
    name: "PyTorch",
    category: "Machine Learning",
    iconName: "Network",
    description: "Tensor computations, deep gradient configurations, and neural layer engineering.",
    glowColor: "rgba(238, 76, 44, 0.4)" // pytorch orange-red
  },

  // Frontend
  {
    name: "Next.js / React",
    category: "Frontend",
    iconName: "Layers",
    description: "Server-side rendering, dynamic client apps, static site optimization, and hooks.",
    glowColor: "rgba(124, 58, 237, 0.4)" // purple
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    iconName: "Paintbrush",
    description: "Utility-first layout, custom design tokens, responsive styles, and animations.",
    glowColor: "rgba(6, 182, 212, 0.4)" // cyan
  },
  {
    name: "Framer Motion / GSAP",
    category: "Frontend",
    iconName: "Zap",
    description: "Dynamic micro-interactions, hardware-accelerated transitions, and smooth motion.",
    glowColor: "rgba(255, 0, 128, 0.4)" // pink
  },
  {
    name: "Three.js / R3F",
    category: "Frontend",
    iconName: "Orbit",
    description: "Interactive WebGL visual effects, particles simulation, and 3D scenes.",
    glowColor: "rgba(255, 255, 255, 0.4)" // white glow
  },

  // Backend & Database
  {
    name: "FastAPI / Python backend",
    category: "Backend",
    iconName: "Zap",
    description: "High-performance REST APIs, async execution loops, automatic OpenAPI docs.",
    glowColor: "rgba(0, 255, 148, 0.4)" // green
  },
  {
    name: "Node.js / Express",
    category: "Backend",
    iconName: "Server",
    description: "Event-driven backend logic, server controllers, routing, and real-time sockets.",
    glowColor: "rgba(0, 245, 255, 0.4)" // cyan
  },
  {
    name: "SQL (MySQL / Postgres)",
    category: "Database",
    iconName: "Database",
    description: "Relational table layouts, indexing optimizations, subqueries, and keys.",
    glowColor: "rgba(0, 110, 255, 0.3)" // blue
  },
  {
    name: "MongoDB",
    category: "Database",
    iconName: "FolderHeart",
    description: "NoSQL document storage, flexible schemas, aggregation frameworks, and drivers.",
    glowColor: "rgba(0, 255, 148, 0.3)" // green
  },

  // Cloud & Tools
  {
    name: "Git & GitHub",
    category: "Tools",
    iconName: "GitBranch",
    description: "Branching policies, version history, commits, conflict management, and hooks.",
    glowColor: "rgba(255, 255, 255, 0.3)" // white
  },
  {
    name: "Docker",
    category: "Cloud",
    iconName: "Container",
    description: "Application containerization, reproducible builds, and local service configuration.",
    glowColor: "rgba(14, 165, 233, 0.4)" // light blue
  },
  {
    name: "Firebase",
    category: "Cloud",
    iconName: "Flame",
    description: "Real-time client synchronization, authentication databases, and file storage.",
    glowColor: "rgba(245, 158, 11, 0.4)" // yellow-orange
  },
  {
    name: "Vercel / Cloud Deployment",
    category: "Cloud",
    iconName: "CloudLightning",
    description: "Serverless deployments, domain setups, performance hosting, and analytics.",
    glowColor: "rgba(124, 58, 237, 0.3)" // purple
  }
];
