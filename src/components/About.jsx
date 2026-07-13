import { MapPin, GraduationCap, Briefcase, CalendarCheck, Languages } from 'lucide-react';

const FACTS = [
  { icon: MapPin, label: 'Based in', value: 'Albstadt, Germany' },
  { icon: GraduationCap, label: 'Studying', value: 'M.Sc. Industrial AI · GPA 1.6' },
  { icon: Briefcase, label: 'Experience', value: '2.5 yrs · Infosys (Mercedes-Benz)' },
  { icon: CalendarCheck, label: 'Available', value: 'Full-time from Sep 2026' },
  { icon: Languages, label: 'Languages', value: 'English C1 · German A2 · Malayalam' },
];

const SKILLS = [
  {
    group: 'Machine Learning & Deep Learning',
    items: ['Python', 'PyTorch', 'Scikit-learn', 'CNNs', 'LSTM', 'Random Forest', 'OpenCV'],
  },
  {
    group: 'LLM & Agentic Systems',
    items: ['RAG', 'Llama 3.2', 'DistilBERT', 'ChromaDB', 'n8n', 'Prompt Engineering'],
  },
  {
    group: 'Data & Analytics',
    items: ['Pandas', 'NumPy', 'SQL', 'Power BI', 'JASP', 'Matplotlib'],
  },
  {
    group: 'Engineering & Tools',
    items: ['FastAPI', 'React / TypeScript', 'Streamlit', 'Git', 'Figma'],
  },
  {
    group: 'Ops & Cloud',
    items: ['ServiceNow ITSM', 'AWS Cloud Foundations', 'VMware', 'Linux / Windows'],
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-white/5 bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="font-jakarta text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
          About
        </p>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          {/* Bio */}
          <div>
            <h2 className="text-[30px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[40px]">
              From IT operations to{' '}
              <span className="font-serif text-[1.05em] italic font-normal text-accent">
                machine-learning engineering
              </span>
              .
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-white/65">
              <p>
                I'm a Computer Science graduate pursuing an M.Sc. in Industrial Artificial
                Intelligence at Hochschule Albstadt-Sigmaringen. My work sits where machine
                learning meets real engineering — building end-to-end systems and holding them to
                honest, rigorous evaluation rather than headline metrics.
              </p>
              <p>
                Before returning to academia I spent nearly three years as a Senior System Associate
                at Infosys supporting Mercedes-Benz — running ITSM incident, change and service
                workflows in a large-scale production environment, coordinating with SAP teams under
                strict SLAs. That operations background shapes how I build: structured, documented,
                and focused on what actually ships.
              </p>
              <p>
                Today I'm Scrum Master and ML engineer on a live forecasting project with Bosch
                Rexroth, and I spend my own time building ML and LLM systems — from predictive
                maintenance to retrieval-augmented assistants.
              </p>
            </div>
          </div>

          {/* Quick facts */}
          <div className="liquid-glass h-fit p-7">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-white/50">
              At a glance
            </h3>
            <ul className="mt-5 space-y-5">
              {FACTS.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-white/40">
                      {label}
                    </span>
                    <span className="block text-[14px] text-white/85">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-20">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-white/50">
            Toolbox
          </h3>
          <div className="mt-7 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map(({ group, items }) => (
              <div key={group}>
                <p className="text-[13px] font-semibold text-accent">{group}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[12px] text-white/60"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
