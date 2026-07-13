import { Download, Mail, Linkedin, Github, MapPin, ArrowUpRight } from 'lucide-react';

const CV_FILE = '/CV_Abel_Raphel.pdf'; // served from /public

const CONTACTS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'abelraphelp@gmail.com',
    href: 'mailto:abelraphelp@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/abelraphel',
    href: 'https://linkedin.com/in/abelraphel',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'abelraphelp',
    href: 'https://github.com/abelraphelp',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Albstadt, Germany',
    href: null,
  },
];

export default function Footer() {
  return (
    <>
      {/* Resume / CV download band */}
      <section id="resume" className="border-t border-white/5 bg-ink py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col items-start gap-8 rounded-3xl border border-accent/20 bg-accent/[0.06] p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="text-[26px] font-extrabold tracking-tight text-white sm:text-[34px]">
                Want the full picture on paper<span className="text-accent">?</span>
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-white/65">
                My complete CV — education, work experience, projects and certifications — in a
                single PDF.
              </p>
            </div>

            <div className="flex flex-none flex-wrap items-center gap-3">
              <a
                href={CV_FILE}
                download="Abel_Raphel_CV.pdf"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[13px] font-bold uppercase tracking-wide text-ink transition-transform duration-200 hover:scale-[1.03]"
              >
                <Download size={18} className="transition-transform duration-200 group-hover:translate-y-0.5" />
                Download CV
              </a>
              <a
                href="mailto:abelraphelp@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-[13px] font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                Email me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact footer */}
      <footer id="contact" className="border-t border-white/10 bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="font-jakarta text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
            Contact
          </p>
          <h2 className="mt-4 max-w-2xl text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
            Let's build something<span className="text-accent">.</span>
          </h2>
          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-white/60">
            Open to working-student, thesis and full-time roles in ML / AI from September 2026.
            The fastest way to reach me is email.
          </p>

          {/* Contact grid */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACTS.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-white/[0.04] text-accent">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-white/40">
                      {label}
                    </span>
                    <span className="block truncate text-[14px] text-white/85">{value}</span>
                  </span>
                  {href && (
                    <ArrowUpRight
                      size={16}
                      className="ml-auto flex-none text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  )}
                </>
              );

              const base =
                'group flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-colors';

              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className={`${base} hover:border-white/25`}
                >
                  {content}
                </a>
              ) : (
                <div key={label} className={base}>
                  {content}
                </div>
              );
            })}
          </div>

          {/* Bottom bar */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[12px] text-white/40 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Abel Raphel Pulikottil</span>
            <span>Built with React &amp; Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </>
  );
}
