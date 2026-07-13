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

const EXPERIENCE = [
  {
    role: 'Senior System Associate',
    focus: 'Virtualization & Infrastructure Engineering',
    org: 'Infosys Ltd · Client: Mercedes-Benz (Automotive OEM) · Trivandrum, India',
    period: 'Jan 2022 – Sep 2024',
    bullets: [
      'Managed enterprise virtualization infrastructure — VMware (ESXi, vSphere), Microsoft Hyper-V and KVM — and designed HA/DR solutions to minimize downtime and ensure business continuity for a large-scale Mercedes-Benz production environment.',
      'Ran daily virtualization operations — incident, change and service request workflows — through ServiceNow ITSM, resolving cases within strict SLA thresholds across international, cross-regional teams.',
      'Cut repeat production failures by conducting structured root-cause analysis on critical infrastructure incidents and turning findings into technical reports that drove permanent fixes over reactive patches.',
      'Coordinated with SAP functional teams and stakeholders across time zones to resolve complex technical incidents under pressure in a fast-paced automotive OEM environment.',
      'Administered Windows Server environments end-to-end: deployment, user/access management, and automation of routine tasks via scripting.',
      'Delivered advanced L1/L2 technical support and validated ServiceNow data quality, keeping infrastructure incident, change and service records consistent and audit-ready for enterprise reporting.',
    ],
    stack: ['VMware ESXi/vSphere', 'Hyper-V', 'KVM', 'PowerCLI', 'ServiceNow ITSM', 'SAP (basic)', 'Windows Server'],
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
                Before returning to academia I spent nearly three years as a virtualization and
                infrastructure engineer at Infosys supporting Mercedes-Benz — managing VMware,
                Hyper-V and KVM environments and running their daily operations through ServiceNow
                ITSM, under strict SLAs and in coordination with SAP teams. That infrastructure
                background shapes how I build: structured, documented, and focused on what actually
                ships.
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

        {/* Experience */}
        <div className="mt-20">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-white/50">
            Experience
          </h3>
          <div className="mt-7 space-y-6">
            {EXPERIENCE.map(({ role, focus, org, period, bullets, stack }) => (
              <div key={role} className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <div>
                    <h4 className="text-[18px] font-bold text-white">{role}</h4>
                    <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-accent">
                      {focus}
                    </p>
                    <p className="mt-1 text-[13px] text-white/50">{org}</p>
                  </div>
                  <span className="text-[12px] font-semibold uppercase tracking-wide text-accent">
                    {period}
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-[13.5px] leading-relaxed text-white/65">
                      <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {stack.map((item) => (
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
