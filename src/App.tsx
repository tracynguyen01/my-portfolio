import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Database,
  Brain,
  Workflow,
  BriefcaseBusiness,
  HeartPulse,
  ChartNoAxesColumn,
} from "lucide-react";
import { Routes, Route, Link } from "react-router-dom";

const links = {
  github: "https://github.com/tracynguyen01",
  portfolio: "#",
  linkedin: "https://www.linkedin.com/in/tracynguyen01/",
  resume: "#",
  email: "mailto:baotran021305@gmail.com",
  aiJobDemo:
    "https://baotran-11-ai-job-retrieval-dashboard-app-gq23iv.streamlit.app/",
};

const projects = [
  {
    title: "AI-Powered Job Search Optimisation",
    year: "2026",
    subtitle: "Multi-objective optimisation for AI job search",
    description:
      "Built a multi-objective AI job ranking system combining BFS, A*, and Genetic Algorithm, highlighting a key trade-off between optimality and scalability in real-world job search systems.",
    tags: ["Python", "BFS", "A*", "GA"],
    insights: [
      { value: "100K+", label: "jobs" },
      { value: "3", label: "algorithms" },
      { value: "AI-driven", label: "ranking" },
    ],
    live: links.aiJobDemo,
    code: "https://github.com/tracynguyen01/ai-job-retrieval-dashboard",
    image: "/ai_job_dashboard.jpg",
  },
  {
    title: "YouTube Trending Video Analysis",
    year: "2025",
    subtitle: "Snowflake + Azure pipeline for large-scale trend analytics",
    description:
      "Designed a scalable data lakehouse pipeline to analyse 2.8M+ YouTube trending records, uncovering a key insight: global trends differ significantly at country level, requiring a hybrid global–local strategy.",
    tags: ["Snowflake", "Azure Blob", "SQL", "Data Lakehouse"],
    insights: [
      { value: "2.8M+", label: "records" },
      { value: "10", label: "countries" },
      { value: "Global + local", label: "strategy" },
    ],
    live: "https://tracynguyen01-youtube-trending-video-analysis-app-ig1khc.streamlit.app/",
    code: "https://github.com/tracynguyen01/YouTube-Trending-Video-Analysis",
    image: "/youtube_trending_dashboard.png",
  },
  {
    title: "AI Healthcare Assistant",
    year: "2026",
    subtitle: "RAG-based healthcare chatbot with safe and explainable AI responses",
    description:
      "Built an end-to-end AI Healthcare Assistant using a RAG pipeline integrating web crawling, FAISS vector search, hybrid retrieval, and LLM-based response generation with safety filtering.",
    tags: ["Python", "RAG", "FAISS", "LLM", "Streamlit"],
    insights: [
      { value: "RAG", label: "pipeline" },
      { value: "FAISS", label: "vector search" },
      { value: "AI safety", label: "guardrails" },
    ],
    live: "https://tracynguyen01-ai-healthcare-assistant-app-qi6ci3.streamlit.app/",
    code: "https://github.com/tracynguyen01/ai-healthcare-assistant",
    image: "/ai_healthcare_assistant.png",
  },
  {
    title: "Australian Rental Price Prediction",
    year: "2025",
    subtitle: "Regression-based rental price prediction",
    description:
      "Built and evaluated regression models to predict Australian rental prices using property features. Compared Linear Regression, ElasticNet, and KNN, with KNN achieving the strongest performance.",
    tags: ["Regression", "KNN", "ElasticNet", "Machine Learning"],
    insights: [
      { value: "48.99", label: "test RMSE" },
      { value: "3", label: "models" },
      { value: "KNN", label: "best model" },
    ],
    live: "https://app.powerbi.com/view?r=eyJrIjoiOGRmZWM1OTUtMmZjOS00YmFhLTkxMTMtNTNmMzRjNTFiZjliIiwidCI6ImYwMjU1MTVhLTNhNGUtNDJhNC1hYmZkLWI2MjliNWI3NmQ4NSJ9",
    code: "https://github.com/tracynguyen01/Australian-rental-price-prediction",
    image: "/AU_rental_price_prediction.png",
  },
];

const techStack = [
  {
    category: "Languages",
    items: [
      {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      { name: "SQL", icon: Database },
    ],
  },
  {
    category: "Data Processing",
    items: [
      {
        name: "Pandas",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
      },
      {
        name: "NumPy",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
      },
      {
        name: "Scikit-learn",
        logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg",
      },
    ],
  },
  {
    category: "Visualisation",
    items: [
      {
        name: "Tableau",
        logo: "https://www.svgrepo.com/show/354428/tableau-icon.svg",
      },
      {
        name: "Power BI",
        logo: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
      },
      {
        name: "Plotly",
        logo: "https://cdn.simpleicons.org/plotly/3F4F75",
      },
    ],
  },
  {
    category: "AI / Machine Learning",
    items: [{ name: "Machine Learning", icon: Brain }],
  },
  {
    category: "Data Engineering / Cloud",
    items: [
      {
        name: "Snowflake",
        logo: "https://cdn.simpleicons.org/snowflake/29B5E8",
      },
      {
        name: "Azure",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
      },
      { name: "Data Lakehouse", icon: Workflow },
      {
        name: "Streamlit",
        logo: "https://cdn.simpleicons.org/streamlit/FF4B4B",
      },
    ],
  },
  {
    category: "Domain Interests",
    items: [
      { name: "Healthcare", icon: HeartPulse },
      { name: "Business", icon: BriefcaseBusiness },
      { name: "General Analytics", icon: ChartNoAxesColumn },
    ],
  },
];

type Experience = {
  role: string;
  company: string;
  period: string;
  type: string;
  points: string[];
  accent?: boolean;
};

const experiences: Experience[] = [
  {
    role: "Data Analyst Intern",
    company: "Next XR Group (formerly VR AR Solutions Australia), AU",
    period: "10/2026 – Present",
    type: "Part-time",
    accent: true,
    points: [
      "Researched digital twin data requirements across Mining, Oil & Gas, and Chemical Processing",
      "Collected, structured, and validated OEM equipment datasets using Microsoft Excel",
      "Conducted data quality assessments, ontology mapping, and industrial simulation research",
    ],
  },
  {
    role: "Pharmacy Assistant",
    company: "Chemist Warehouse, AU",
    period: "05/2025 – Present",
    type: "Part-time",
    points: [
      "Worked in a fast-paced customer-facing environment",
      "Maintained accuracy and attention to detail in daily operations",
      "Strengthened communication through diverse customer support",
    ],
  },
  {
    role: "Sales Engineer",
    company: "Reecoo Tech Co., Ltd, Vietnam",
    period: "2024",
    type: "Full-time",
    points: [
      "Provided technical consultation on scientific equipment",
      "Translated technical concepts into practical client solutions",
      "Built analytical and problem-solving skills in engineering contexts",
    ],
  },
  {
    role: "Biotechnology Lab",
    company: "University Lab",
    period: "Undergraduate",
    type: "Part-time",
    points: [
      "Conducted lab work involving data collection and reporting",
      "Applied scientific methods and structured workflows",
      "Developed analytical thinking and research foundations",
    ],
  },
];

function Button({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center rounded-full border border-white/70 bg-white/90 px-5 py-3 text-sm font-medium text-slate-800 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:bg-sky-50 hover:shadow-lg"
    >
      {children}
    </a>
  );
}

function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`mb-6 text-center text-3xl font-bold tracking-tight text-sky-700 leading-tight md:text-4xl ${className}`}
    >
      {children}
    </h2>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58 0-.29-.01-1.06-.02-2.08-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.24 1.84 1.24 1.08 1.84 2.82 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.31-.53-1.56.12-3.25 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 5.8c1.02.01 2.05.14 3.01.41 2.29-1.55 3.29-1.23 3.29-1.23.66 1.69.25 2.94.12 3.25.77.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.61-5.48 5.92.43.37.82 1.1.82 2.22 0 1.61-.02 2.9-.02 3.29 0 .32.21.7.83.58C20.57 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5zM.5 8h4V23h-4V8zm7.5 0h3.83v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.09V23h-4v-7.65c0-1.83-.03-4.18-2.55-4.18-2.55 0-2.94 1.99-2.94 4.04V23h-4V8z"
      />
    </svg>
  );
}

function ResumeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5L14 3.5zM8 11h8v1.5H8V11zm0 3h8v1.5H8V14zm0 3h5v1.5H8V17z"
      />
    </svg>
  );
}

function GmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M3 6.75v10.5h3.75V10.2L12 14.1l5.25-3.9v7.05H21V6.75L12 13.5 3 6.75z"
      />
      <path fill="#34A853" d="M17.25 17.25H21V6.75l-3.75 2.8v7.7z" />
      <path fill="#4285F4" d="M3 17.25h3.75v-7.7L3 6.75v10.5z" />
      <path
        fill="#FBBC05"
        d="M17.25 6.75 12 10.65 6.75 6.75H3L12 13.5l9-6.75z"
      />
    </svg>
  );
}

function IconCircle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-700 shadow-md ring-1 ring-sky-100 ${className}`}
    >
      {children}
    </span>
  );
}

function AboutCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200/70 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-50 shadow-sm">
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-2xl font-semibold text-slate-900">{title}</h3>
      </div>

      <p className="mt-5 leading-8 text-slate-550">{description}</p>
    </div>
  );
}

function ProjectCard({
  project,
}: {
  project: {
    title: string;
    year: string;
    subtitle: string;
    description: string;
    tags: string[];
    insights: { value: string; label: string }[];
    live: string;
    code: string;
    image?: string;
  };
}) {
  const visibleInsights = project.insights.slice(0, 3);
  const hasLive = project.live && project.live !== "#";
  const hasCode = project.code && project.code !== "#";
  const hasImage = project.image && project.image !== "#";

  return (
    <div className="flex h-full flex-col rounded-[1.5rem] border border-slate-200/70 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="h-[34px]">
        <div className="flex items-start justify-between gap-2">
          <h3 className="pr-2 text-[0.92rem] font-semibold leading-[1.08] text-slate-900 truncate sm:text-[0.98rem]">
            {project.title}
          </h3>

          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
            {project.year}
          </span>
        </div>
      </div>

      <div className="mt-0 h-[22px]">
        <p className="truncate text-[0.76rem] font-medium leading-4 text-sky-600">
          {project.subtitle}
        </p>
      </div>

      <div className="mt-2.5">
        <div className="overflow-hidden rounded-[1.15rem] border border-slate-200 bg-slate-50">
          <div className="flex h-[145px] items-center justify-center bg-white">
            {hasImage ? (
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-contain p-2.5"
              />
            ) : (
              <div className="text-center text-sm font-medium text-slate-400">
                Project Preview
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 h-[120px]">
        <p className="text-[0.81rem] leading-6 text-slate-550">
          {project.description}
        </p>
      </div>

      <div className="mt-6 h-[64px]">
        <div className="grid h-full grid-cols-3 gap-3">
          {visibleInsights.map((insight, index) => (
            <div key={index} className="flex flex-col justify-start text-left">
              <div className="truncate text-[0.82rem] font-semibold leading-5 text-slate-900">
                {insight.value}
              </div>
              <div className="truncate text-[0.7rem] leading-4 text-slate-400">
                {insight.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 h-[42px]">
        <div className="flex flex-wrap content-start gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-sky-50 px-2.5 py-1 text-[10px] font-medium text-sky-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto flex flex-wrap gap-2.5 pt-3">
        {hasLive && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-sky-700 px-4 py-2.5 text-[0.78rem] font-medium text-white transition hover:bg-sky-800"
          >
            Live Dashboard
          </a>
        )}

        {hasCode && (
          <a
            href={project.code}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-300 bg-white px-4 py-2.5 text-[0.78rem] font-medium text-slate-700 transition hover:bg-slate-50"
          >
            View Project
          </a>
        )}
      </div>
    </div>
  );
}


function ExperienceCard({
  role,
  company,
  period,
  type,
  points,
  accent = false,
}: {
  role: string;
  company: string;
  period: string;
  type: string;
  points: string[];
  accent?: boolean;
}) {
  return (
    <div
      className={`flex h-full flex-col rounded-[1.5rem] border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
        accent ? "border-sky-200" : "border-slate-200/70"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-[1.05rem] font-semibold leading-6 text-slate-900">
          {role}
        </h3>

        <span className="shrink-0 text-[0.8rem] text-slate-400">
          {period}
        </span>
      </div>

      <p className="mt-1 text-[0.82rem] leading-5 text-slate-500">
        {company} · {type}
      </p>

      <ul className="mt-4 space-y-2 text-[0.83rem] leading-6 text-slate-550">
        {points.map((point, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechCategoryCard({
  category,
  items,
}: {
  category: string;
  items: {
    name: string;
    icon?: React.ElementType;
    logo?: string;
  }[];
}) {
  return (
    <div className="rounded-[1.6rem] border border-sky-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="mb-4 text-[0.9rem] font-semibold uppercase tracking-[0.14em] text-sky-700">
        {category}
      </h3>

      <div className="grid grid-cols-2 gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="flex min-h-[52px] items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700"
            >
              {item.logo ? (
                <img
                  src={item.logo}
                  alt={item.name}
                  className="h-5 w-5 shrink-0 object-contain"
                />
              ) : Icon ? (
                <Icon className="h-4 w-4 shrink-0 text-sky-600" />
              ) : null}

              <span className="whitespace-normal break-words leading-5">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PortfolioHeader({
  showNavbar,
  activeSection,
}: {
  showNavbar: boolean;
  activeSection: string;
}) {
  return (
    <motion.header
      initial={{ y: 0, opacity: 1 }}
      animate={{
        y: showNavbar ? 0 : -120,
        opacity: showNavbar ? 1 : 0,
      }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="sticky top-0 z-50 mb-8 flex items-center justify-between rounded-3xl border border-white/70 bg-white/90 px-5 py-4 shadow-md backdrop-blur-lg"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full border border-white shadow-sm">
          <img
            src="/profile.jpg"
            alt="Ngoc Bao Tran Nguyen"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <div className="font-semibold text-sky-700">
            Ngoc Bao Tran (Tracy) Nguyen
          </div>
          <div className="text-sm text-slate-500">Data Analyst Portfolio</div>
        </div>
      </div>

      <nav className="hidden gap-2 text-sm font-medium md:flex">
        {[
          { label: "About", href: "#about", id: "about" },
          { label: "Projects", href: "#projects", id: "projects" },
          { label: "Experience", href: "#experience", id: "experience" },
          { label: "Skills", href: "#skills", id: "skills" },
          { label: "Contact", href: "#contact", id: "contact" },
        ].map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={`rounded-full px-4 py-2 transition ${
              activeSection === item.id
                ? "bg-sky-100 text-sky-700 font-semibold"
                : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </motion.header>
  );
}

function HomePage() {
  const { scrollY } = useScroll();
  const [showNavbar, setShowNavbar] = useState(true);
  const [activeSection, setActiveSection] = useState("about");
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest < 20) {
      setShowNavbar(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      return;
    }

    setShowNavbar(true);

    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);

    hideTimerRef.current = setTimeout(() => {
      setShowNavbar(false);
    }, 1200);
  });

  useEffect(() => {
    const sections = ["about", "projects", "experience", "skills", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen scroll-smooth bg-gradient-to-br from-sky-100 via-white to-blue-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-8 lg:px-10">
        <PortfolioHeader showNavbar={showNavbar} activeSection={activeSection} />

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="px-8 py-10 md:px-12 md:py-14"
        >
          <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 to-sky-400 bg-clip-text text-4xl font-extrabold leading-tight text-transparent md:text-6xl">
                TRACY NGUYEN
              </h1>

              <p className="mt-4 text-lg text-slate-700 md:text-2xl">
                Data Analyst | Analytics • Dashboards • Problem Solving
              </p>

              <div className="mt-4 flex items-center gap-2 text-slate-600">
                <span>📍</span>
                <span>Sydney, NSW, Australia</span>
              </div>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                Turning messy data into meaningful insights through analytics,
                visualization, and hands-on projects.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={links.github}>
                  <IconCircle>
                    <GitHubIcon />
                  </IconCircle>
                  <span className="ml-3">GitHub</span>
                </Button>

                <Button href={links.linkedin}>
                  <IconCircle>
                    <LinkedInIcon />
                  </IconCircle>
                  <span className="ml-3">LinkedIn</span>
                </Button>

                <Button href={links.resume}>
                  <IconCircle className="text-blue-600">
                    <ResumeIcon />
                  </IconCircle>
                  <span className="ml-3">Resume</span>
                </Button>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="mx-auto h-[300px] w-[300px] overflow-hidden rounded-full border-4 border-white shadow-2xl">
                <img
                  src="/profile.jpg"
                  alt="Tracy Nguyen"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.section>

        <section id="about" className="py-20">
          <SectionTitle>About</SectionTitle>

          <div className="grid gap-6 md:grid-cols-3">
            <AboutCard
              icon="📊"
              title="Data-Driven"
              description="Turning raw data into clear, actionable insights through dashboards, analytics, and real-world projects."
            />

            <AboutCard
              icon="🧩"
              title="Analytical Thinking"
              description="Applying problem-solving and analytical skills to explore data, uncover patterns, and support decision-making."
            />

            <AboutCard
              icon="🌐"
              title="Adaptability"
              description="Interested in applying data analytics across different industries, with the flexibility to learn and deliver impact in new domains."
            />
          </div>
        </section>

        <section id="projects" className="py-4">
          <SectionTitle>Featured Projects</SectionTitle>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link to="/projects">
              <button className="rounded-full border border-sky-200 bg-white px-6 py-3 text-sm font-semibold text-sky-700 shadow-sm transition hover:-translate-y-1 hover:bg-sky-50 hover:shadow-md">
                View More Projects
              </button>
            </Link>
          </div>
        </section>

        <section id="experience" className="pt-16 pb-10">
          <SectionTitle>Experience & Background</SectionTitle>

          <p className="mt-2 text-center text-[0.95rem] leading-6 text-slate-500">
            Building analytical and practical skills through real-world
            experience.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {experiences.map((experience) => (
              <ExperienceCard
                key={experience.role}
                role={experience.role}
                company={experience.company}
                period={experience.period}
                type={experience.type}
                points={experience.points}
                accent={experience.accent}
              />
            ))}
          </div>
        </section>

        <section id="skills" className="pt-10 pb-16">
          <div className="mx-auto max-w-6xl">
            <SectionTitle className="mb-0 leading-tight">
              Tech Stack & Tools
            </SectionTitle>

            <p className="mt-2 text-center text-[0.95rem] leading-6 text-slate-500">
              Tools and technologies used across data, analytics, AI, and
              dashboard projects.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {techStack.map((group) => (
                <TechCategoryCard
                  key={group.category}
                  category={group.category}
                  items={group.items}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div id="contact" className="order-2">
              <SectionTitle>Contact</SectionTitle>

              <div className="rounded-[2rem] border border-slate-200/70 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                <div className="space-y-4">
                  <a
                    href={links.email}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 px-5 py-4 transition hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <IconCircle className="bg-white text-inherit">
                        <GmailIcon />
                      </IconCircle>
                      <span className="font-medium text-slate-700">
                        baotran021305@gmail.com
                      </span>
                    </div>
                    <span className="text-slate-400">›</span>
                  </a>

                  <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-200 px-5 py-4 transition hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <IconCircle>
                        <LinkedInIcon />
                      </IconCircle>
                      <span className="font-medium text-slate-700">
                        LinkedIn
                      </span>
                    </div>
                    <span className="text-slate-400">›</span>
                  </a>

                  <a
                    href={links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-200 px-5 py-4 transition hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <IconCircle className="text-slate-900">
                        <GitHubIcon />
                      </IconCircle>
                      <span className="font-medium text-slate-700">
                        GitHub
                      </span>
                    </div>
                    <span className="text-slate-400">›</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle>Education</SectionTitle>

              <div className="rounded-[2rem] border border-slate-200/70 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                <div className="relative ml-2 space-y-9 border-l-2 border-sky-100 pl-8">
                  <div className="relative">
                    <div className="absolute -left-[42px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-base shadow-sm">
                      🎓
                    </div>

                    <h3 className="text-xl font-semibold leading-tight text-slate-900">
                      Master of Data Science and Innovation
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-medium text-slate-700 md:text-base">
                        University of Technology Sydney
                      </p>

                      <span className="whitespace-nowrap rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                        Feb 2025 – Nov 2026
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                      Sydney, Australia
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      GPA: 6.69/7, WAM: 86.17
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-[42px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-base shadow-sm">
                      🎓
                    </div>

                    <h3 className="text-lg font-semibold leading-tight text-slate-900">
                      Bachelor of Biotechnology
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-medium text-slate-700 md:text-base">
                        University of Science
                      </p>

                      <span className="whitespace-nowrap rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                        Sep 2019 – Jun 2023
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                      Ho Chi Minh City, Vietnam
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-blue-100 px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-5xl font-bold text-sky-700">All Projects</h1>

            <p className="mt-3 text-slate-500">
              AI, analytics, machine learning, and data engineering projects.
            </p>
          </div>

          <Link
            to="/"
            className="w-fit rounded-full border border-sky-200 bg-white px-5 py-3 text-sm font-semibold text-sky-700 shadow-sm transition hover:bg-sky-50"
          >
            ← Back Home
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects" element={<ProjectsPage />} />
    </Routes>
  );
}

export default App;
