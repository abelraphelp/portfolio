import { useMemo, useState } from 'react';
import { Github, ArrowUpRight, Star } from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Project data                                                       */
/* Replace the `link` values marked TODO with your real repo URLs.    */
/* ------------------------------------------------------------------ */
const GH = 'https://github.com/abelraphelp'; // TODO: point each to its specific repo

const PROJECTS = [
  {
    title: 'Human Activity Recognition',
    year: '2026',
    category: 'ML & Deep Learning',
    featured: true,
    blurb:
      'End-to-end HAR from wearable accelerometer/gyroscope data — a Random Forest + GPU-trained PyTorch CNN ensemble. Leave-One-Subject-Out CV exposed a generalisation failure hidden by conventional evaluation.',
    highlight: '94.9% accuracy · macro-F1 0.950',
    tech: ['Python', 'PyTorch', 'Scikit-learn', 'Streamlit'],
    link: GH,
    note: null,
  },
  {
    title: 'Supply-Chain Disruption Detection',
    year: '2026',
    category: 'ML & Deep Learning',
    featured: true,
    blurb:
      'Early-warning system fusing a sequence LSTM, a fine-tuned DistilBERT and an Isolation Forest into a single 0–100 risk score, back-tested on real 2023–24 events.',
    highlight: 'Red Sea crisis flagged 21 days early',
    tech: ['LSTM', 'DistilBERT', 'Isolation Forest', 'FastAPI', 'React'],
    link: GH,
    note: null,
  },
  {
    title: 'Predictive Maintenance — RUL Estimation',
    year: '2026',
    category: 'ML & Deep Learning',
    featured: true,
    blurb:
      "Agent-based Remaining-Useful-Life estimation on NASA's C-MAPSS turbofan dataset — from exploratory analysis through a full RUL modelling pipeline.",
    highlight: 'NASA C-MAPSS turbofan',
    tech: ['Python', 'Pandas', 'Time-Series ML'],
    link: GH,
    note: null,
  },
  {
    title: 'RAG Documentation Assistant',
    year: '2026',
    category: 'LLM & Agentic',
    featured: false,
    blurb:
      'Retrieval-Augmented Generation chatbot over project docs using a local Llama 3.2, ChromaDB and sentence-transformer embeddings — full FastAPI + React stack.',
    highlight: 'Adopted into Bosch Rexroth project',
    tech: ['Llama 3.2', 'ChromaDB', 'FastAPI', 'React'],
    link: null,
    note: 'Industry-adopted',
  },
  {
    title: 'ML Forecasting — Bosch Rexroth',
    year: '2026',
    category: 'ML & Deep Learning',
    featured: false,
    blurb:
      'Live cross-functional forecasting project — serving as Scrum Master while building a time-series ML pipeline ahead of transition to production data.',
    highlight: 'Live industry · Scrum Master',
    tech: ['Python', 'React/TS', 'FastAPI', 'Jira', 'Figma'],
    link: null,
    note: 'Live industry project',
  },
  {
    title: 'Agentic Workflow Automation',
    year: '2026',
    category: 'LLM & Agentic',
    featured: false,
    blurb:
      'AI-powered email routing built in n8n — classifying and routing content by rule, directly transferable to ITSM ticket triage and escalation.',
    highlight: null,
    tech: ['n8n', 'Power Automate', 'LLMs'],
    link: null,
    note: 'Coursework',
  },
  {
    title: 'Capsule Defect Classification',
    year: '2026',
    category: 'ML & Deep Learning',
    featured: false,
    blurb:
      'Binary defect classification for pharmaceutical capsules (MVTec) with CNN and dense architectures in PyTorch — augmentation and hyperparameter tuning for generalisation.',
    highlight: null,
    tech: ['Python', 'PyTorch', 'CNNs'],
    link: null,
    note: 'M.Sc. project',
  },
  {
    title: 'Textile Image Classification',
    year: '2026',
    category: 'ML & Deep Learning',
    featured: false,
    blurb:
      'Classic-ML pipeline on Fashion-MNIST following CRISP-DM — OpenCV handcrafted features and a GridSearch-tuned Random Forest, benchmarking where classical ML gives way to deep learning.',
    highlight: null,
    tech: ['Python', 'OpenCV', 'Scikit-learn'],
    link: null,
    note: 'CRISP-DM',
  },
  {
    title: 'Energy & CO₂ Sustainability Analysis',
    year: '2025',
    category: 'Data & Analytics',
    featured: false,
    blurb:
      'Analysed high-resolution (15-min) energy data with time-series resampling to validate consistency and surface usage patterns, then modelled CO₂ emissions from sustainability factors.',
    highlight: null,
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    link: null,
    note: 'Case study',
  },
  {
    title: 'Statistical Capstone Analysis',
    year: '2025',
    category: 'Data & Analytics',
    featured: false,
    blurb:
      'Applied t-tests, ANOVA, correlation and regression to real-world datasets in JASP, independently interpreting results and delivering a structured analytical report.',
    highlight: null,
    tech: ['JASP', 'Statistics'],
    link: null,
    note: 'Team capstone',
  },
  {
    title: 'Crime Pattern Analysis System',
    year: '2023',
    category: 'Software',
    featured: false,
    blurb:
      'Web app analysing historical crime data to surface patterns and predict future occurrences by type, time and location, with anonymous citizen reporting for law enforcement.',
    highlight: null,
    tech: ['Django', 'MySQL', 'Bootstrap', 'JavaScript'],
    link: null,
    note: 'Full-stack web app',
  },
  {
    title: 'Automatic Access Door (Raspberry Pi)',
    year: '2021',
    category: 'Software',
    featured: false,
    blurb:
      'COVID-era secure lab-access prototype on Raspberry Pi — facial recognition, temperature sensing, automatic attendance and a hand-sanitisation station.',
    highlight: null,
    tech: ['Raspberry Pi', 'OpenCV', 'Streamlit'],
    link: null,
    note: 'Hardware prototype',
  },
];

const CATEGORIES = ['All', 'ML & Deep Learning', 'LLM & Agentic', 'Data & Analytics', 'Software'];

/* ------------------------------------------------------------------ */
/* Card                                                               */
/* ------------------------------------------------------------------ */
function ProjectCard({ project }) {
  const { title, year, category, featured, blurb, highlight, tech, link, note } = project;

  return (
    <article
      className={[
        'group relative flex h-full flex-col rounded-2xl border bg-white/[0.02] p-6 transition duration-300',
        'hover:-translate-y-1 hover:bg-white/[0.04]',
        featured
          ? 'border-accent/30 shadow-[0_0_40px_-12px_rgba(94,210,156,0.35)] hover:border-accent/50'
          : 'border-white/10 hover:border-white/25',
      ].join(' ')}
    >
      {featured && (
        <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-accent">
          <Star size={11} className="fill-accent" />
          Featured
        </span>
      )}

      <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em]">
        <span className="text-accent">{category}</span>
        <span className="text-white/30">{year}</span>
      </div>

      <h3 className="mt-3 max-w-[85%] text-[20px] font-bold leading-snug text-white">{title}</h3>

      <p className="mt-3 text-[13.5px] leading-relaxed text-white/60">{blurb}</p>

      {highlight && (
        <p className="mt-4 inline-flex w-fit rounded-lg bg-accent/10 px-3 py-1.5 text-[12px] font-semibold text-accent">
          {highlight}
        </p>
      )}

      <ul className="mt-5 flex flex-wrap gap-2">
        {tech.map((t) => (
          <li
            key={t}
            className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-white/55"
          >
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/70 transition-colors hover:text-accent"
          >
            <Github size={15} />
            View code
          </a>
        ) : (
          <span className="text-[12px] font-medium text-white/35">{note}</span>
        )}
        <ArrowUpRight
          size={18}
          className="text-white/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Projects section                                                   */
/* ------------------------------------------------------------------ */
export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative border-t border-white/5 bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-jakarta text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
            Selected Work
          </p>
          <h2 className="mt-4 text-[34px] font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl">
            Things I've <span className="font-serif text-[0.95em] italic normal-case">built</span>
            <span className="text-accent">.</span>
          </h2>
          <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-white/60">
            A mix of rigorous ML research, LLM &amp; agentic systems, and full-stack builds —
            spanning academic, personal and live industry projects.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={[
                  'rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors duration-200',
                  active
                    ? 'bg-accent text-ink'
                    : 'border border-white/15 text-white/70 hover:border-white/40 hover:text-white',
                ].join(' ')}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
