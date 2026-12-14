import { useEffect, useState } from 'react'
import portrait from './assets/MyPicture.jpeg'
import rentwavePreview from './assets/Screenshot 2026-12-15 010853.png'
import altechposPreview from './assets/Screenshot 2026-12-15 010916.png'
import tallamstechPreview from './assets/Screenshot 2026-12-15 010949.png'

const projects = [
  {
    number: '01',
    title: 'ALTECH POS',
    category: 'Full-stack point-of-sale platform',
    description: 'A mobile-first shop management system for sales, stock, workers, reporting, WhatsApp alerts, and offline operation.',
    tech: ['React', 'Django REST', 'PostgreSQL'],
    url: 'https://altechpos.co.zw',
    image: altechposPreview,
    imageAlt: 'ALTECH POS point-of-sale platform preview',
  },
  {
    number: '02',
    title: 'RentWave',
    category: 'Property rental marketplace',
    description: 'A rental lead platform where tenants browse listings and landlords publish properties and connect with qualified leads.',
    tech: ['React', 'Django REST', 'PostgreSQL'],
    url: 'https://rentwave.co.zw',
    image: rentwavePreview,
    imageAlt: 'RentWave rental marketplace preview',
  },
  {
    number: '03',
    title: 'TallamsTech',
    category: 'E-commerce platform',
    description: 'A laptop and ICT accessories storefront with product discovery and direct WhatsApp ordering for customers in Harare.',
    tech: ['Web', 'Responsive UI', 'WhatsApp'],
    url: 'https://tallamstech.co.zw',
    image: tallamstechPreview,
    imageAlt: 'TallamsTech ecommerce storefront preview',
  },
]

const experience = [
  {
    period: 'Aug 2025 — Present',
    role: 'ICT Associate',
    company: 'MoozaGroup',
    location: 'Remote',
    points: [
      'Support development, deployment and maintenance of internal platforms, including MoozaGroceries and MoozaCast infrastructure.',
      'Maintain and optimise cloud-based systems for uptime, scalability and security.',
      'Manage the company AI chatbot and produce monthly ICT, chatbot and website analytics reports.',
    ],
  },
  {
    period: 'Oct 2023 — Aug 2024',
    role: 'ICT Intern',
    company: 'Ministry of Transport and Infrastructural Development',
    location: 'Zimbabwe',
    points: [
      'Contributed to development, testing and maintenance of internal Python systems.',
      'Provided hardware and software support to ministry users.',
      'Configured and troubleshot networks for stable, secure connectivity.',
    ],
  },
]

const skills = [
  'React',
  'React Native',
  'Android',
  'Django',
  'Django REST Framework',
  'PostgreSQL',
  'REST APIs',
  'WebSockets',
  'Docker Compose',
  'Nginx',
  'Linux / Ubuntu',
  'VPS Deployment',
]

const Arrow = ({ diagonal = false }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
    {diagonal ? (
      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
)

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal], [data-text-reveal]')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('revealed'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0d10] text-[#edf1ea]">
      <header className="header-enter fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#0b0d10]/90 backdrop-blur-md">
        <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3" aria-label="Home">
            <span className="grid h-9 w-9 place-items-center rounded-md border border-[#86efac]/30 bg-[#86efac]/10 font-mono text-xs font-bold text-[#86efac]">LC</span>
            <span className="hidden font-mono text-[12px] font-semibold uppercase tracking-[0.14em] sm:inline">lordshare@portfolio:~</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            <a className="nav-link" href="#work">Work</a>
            <a className="nav-link" href="#experience">Experience</a>
            <a className="nav-link" href="#skills">Skills</a>
          </div>

          <a href="mailto:lordsharechida@gmail.com" className="hidden items-center gap-2 rounded-md border border-[#86efac]/30 bg-[#86efac]/[0.06] px-4 py-2.5 font-mono text-xs text-[#86efac] transition-colors hover:bg-[#86efac] hover:text-[#0b0d10] md:flex">
            ./contact <Arrow diagonal />
          </a>

          <button type="button" className="grid h-10 w-10 place-items-center md:hidden" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>
            <span className={`menu-icon ${menuOpen ? 'menu-icon-open' : ''}`} />
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/[0.08] bg-[#0b0d10] px-5 py-6 md:hidden">
            <div className="flex flex-col gap-5 text-lg">
              <a href="#work" onClick={closeMenu}>Work</a>
              <a href="#experience" onClick={closeMenu}>Experience</a>
              <a href="#skills" onClick={closeMenu}>Skills</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="hero-grid mx-auto min-h-[760px] max-w-[1280px] px-5 pt-[72px] sm:px-8 lg:px-12">
          <div className="grid min-h-[688px] items-center gap-10 py-16 lg:grid-cols-[1.25fr_0.75fr] lg:py-20">
            <div className="hero-enter">
              <p data-text-reveal="1" className="mb-7 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86efac]">
                <span className="h-px w-10 bg-[#86efac]" />
                role: full_stack_developer
              </p>
              <h1 data-text-reveal="2" className="max-w-[820px] text-[clamp(3.25rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
                Build.<br />
                <span className="text-[#86efac]">Deploy.</span><br />
                <span className="text-white/55">Scale.</span>
              </h1>
              <p data-text-reveal="3" className="mt-8 max-w-xl border-l border-[#86efac]/50 pl-5 text-base leading-7 text-[#a7afaa] sm:text-lg">
                <span className="font-mono text-[#86efac]">$</span> I build responsive web systems with React and Django REST Framework, backed by PostgreSQL, Docker and Linux.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#work" className="group flex w-fit items-center gap-4 rounded-md bg-[#86efac] px-6 py-4 font-mono text-xs font-bold text-[#0b0d10]">
                  cd ./projects
                  <span className="grid h-9 w-9 place-items-center rounded bg-[#0b0d10]/10 transition-transform group-hover:translate-x-1"><Arrow /></span>
                </a>
                <a href="mailto:lordsharechida@gmail.com" className="flex w-fit items-center gap-3 rounded-md border border-white/15 px-6 py-4 font-mono text-xs">
                  init ./conversation <Arrow diagonal />
                </a>
              </div>
              <p className="mt-7 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8a938d]">
                <span className="status-dot h-2 w-2 rounded-full bg-[#86efac]" />
                available=true · location=Harare/Remote · tz=CAT
              </p>
            </div>

            <div className="portrait-enter relative mx-auto w-full max-w-[390px] lg:mr-0">
              <div className="terminal-frame relative aspect-[4/5] overflow-hidden rounded-md border border-white/10 bg-[#11151a] p-3">
                <div className="absolute left-3 right-3 top-3 z-10 flex h-8 items-center justify-between border-b border-white/[0.08] px-2 font-mono text-[9px] text-[#87918a]">
                  <span>profile.jpeg</span>
                  <span className="text-[#86efac]">● live</span>
                </div>
                <img src={portrait} alt="Lordshare Chida" className="h-full w-full object-cover object-top" />
                <div className="absolute inset-x-3 bottom-3 border-t border-white/[0.08] bg-[#0b0d10]/80 px-3 py-2 font-mono text-[9px] text-[#86efac] backdrop-blur-sm">
                  process: building_future.sh
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-md border border-[#86efac]/20 bg-[#11151a] px-5 py-4 shadow-[0_16px_50px_rgba(0,0,0,0.35)]">
                <p className="font-mono text-xs font-semibold text-[#86efac]">React + Django</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#87918a]">stack_status: operational</p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="border-y border-white/[0.08] bg-[#101318] py-24 text-white sm:py-28" data-reveal>
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <p data-text-reveal="1" className="section-kicker text-white/50">Selected work</p>
                <h2 data-text-reveal="2" className="mt-4 text-5xl font-medium tracking-[-0.05em] sm:text-6xl">Projects</h2>
              </div>
              <a href="https://github.com/theWebSpecialist223" target="_blank" rel="noreferrer" className="hidden items-center gap-2 text-sm text-white/70 hover:text-white sm:flex">
                View GitHub <Arrow diagonal />
              </a>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {projects.map((project) => (
                <article key={project.title} className="project-card group">
                  <a href={project.url} target="_blank" rel="noreferrer" className="project-preview relative block aspect-[16/10] overflow-hidden rounded-[3px] bg-[#11151a]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10]/35 via-transparent to-transparent" />
                    <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-md border border-white/20 bg-[#0b0d10]/85 text-[#86efac] backdrop-blur-sm"><Arrow diagonal /></span>
                  </a>
                  <div className="pt-6">
                    <p className="text-xs uppercase tracking-[0.16em] text-white/45">{project.category}</p>
                    <h3 data-text-reveal="1" className="mt-2 text-2xl font-medium">{project.title}</h3>
                    <p data-text-reveal="2" className="mt-3 max-w-sm text-sm leading-6 text-white/55">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((item) => <span key={item} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">{item}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-y border-white/[0.08] bg-[#101318]">
          <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
          <p data-text-reveal="1" className="section-kicker text-[#86efac]">01 / Work history</p>
          <h2 data-text-reveal="2" className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">Experience</h2>
          <div className="mt-10 space-y-5">
            {experience.map((job) => (
              <article key={job.company} className="experience-card grid gap-6 rounded-md border border-white/[0.12] bg-[#0b0d10] p-6 sm:p-8 lg:grid-cols-[0.32fr_0.68fr]">
                <div className="border-l-2 border-[#86efac] pl-5">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#86efac]">{job.period}</p>
                  <p className="mt-3 font-mono text-xs text-[#a7afaa]">location: {job.location}</p>
                </div>
                <div>
                  <h3 data-text-reveal="1" className="text-2xl font-semibold text-white sm:text-3xl">{job.role}</h3>
                  <p data-text-reveal="2" className="mt-1 font-mono text-xs text-[#86efac]">@{job.company}</p>
                  <ul className="mt-5 space-y-3 text-sm leading-7 text-[#c1c7c3]">
                    {job.points.map((point) => <li key={point} className="flex gap-3"><span className="mt-[13px] h-1.5 w-1.5 shrink-0 rounded-sm bg-[#86efac]" />{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-md border border-white/[0.12] bg-[#0b0d10] p-6">
              <p className="section-kicker text-[#86efac]">Education</p>
              <h3 className="mt-4 text-xl font-semibold text-white">Computer Engineering</h3>
              <p className="mt-2 text-sm leading-6 text-[#c1c7c3]">Chinhoyi University of Technology<br />Oct 2020 — Jun 2025</p>
            </div>
            <div className="rounded-md border border-white/[0.12] bg-[#0b0d10] p-6">
              <p className="section-kicker text-[#86efac]">Location</p>
              <h3 className="mt-4 text-xl font-semibold text-white">Harare, Zimbabwe</h3>
              <p className="mt-2 text-sm leading-6 text-[#c1c7c3]">Open to remote and on-site opportunities<br />Central Africa Time (CAT)</p>
            </div>
          </div>
          </div>
        </section>

        <section id="skills" className="border-y border-white/[0.08] bg-[#101318]" data-reveal>
          <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
            <p data-text-reveal="1" className="section-kicker">Technical skills</p>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {skills.map((skill, index) => <div key={skill} className="group rounded-md border border-white/[0.08] bg-[#0b0d10] px-4 py-5 font-mono text-xs text-[#cbd2cd] transition-colors hover:border-[#86efac]/40 hover:text-[#86efac]"><span className="mr-2 text-[#526057]">{String(index + 1).padStart(2, '0')}</span>{skill}</div>)}
            </div>
            <div className="mt-10 max-w-2xl border-l-2 border-[#86efac] pl-5">
              <p data-text-reveal="2" className="font-mono text-xs leading-6 text-[#87918a]">learning=true — cybersecurity & networking<br />other_skills=[problem-solving, troubleshooting, remote_work, ICT_system_admin]</p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12" data-reveal>
          <div className="grid gap-10 rounded-md border border-[#86efac]/20 bg-[#11151a] px-7 py-12 sm:px-12 lg:grid-cols-[1fr_auto] lg:items-end lg:px-16 lg:py-16">
            <div>
              <p data-text-reveal="1" className="section-kicker">Start a conversation</p>
              <h2 data-text-reveal="2" className="mt-5 max-w-[760px] text-5xl leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Have a role or project?<br />Let&apos;s talk.
              </h2>
              <p data-text-reveal="3" className="mt-6 font-mono text-xs leading-6 text-[#86efac]">mail: lordsharechida@gmail.com · tel: +263 78 510 3570</p>
            </div>
            <a href="mailto:lordsharechida@gmail.com" className="group grid h-28 w-28 place-items-center rounded-md border border-[#86efac]/30 bg-[#86efac] text-[#0b0d10] transition-transform hover:-translate-y-1 sm:h-36 sm:w-36" aria-label="Email Lordshare Chida">
              <span className="text-center font-mono text-xs font-bold">send_mail()<span className="mt-2 block transition-transform group-hover:translate-x-1"><Arrow /></span></span>
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-5 py-8 font-mono text-xs text-[#87918a] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>© {new Date().getFullYear()} Lordshare Chida</p>
          <div className="flex gap-6">
            <a href="https://www.linkedin.com/in/lordshare-chida-402933427/" target="_blank" rel="noreferrer" className="hover:text-[#86efac]">LinkedIn</a>
            <a href="https://github.com/theWebSpecialist223" target="_blank" rel="noreferrer" className="hover:text-[#86efac]">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
