import React from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from 'lenis/react';
import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { ProjectCard, type ProjectCardAction } from './components/ProjectCard';
import { TimelineItem } from './components/TimelineItem';
import './styles/App.css';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  status: string;
  description: string;
  tags: string[];
  actions: ProjectCardAction[];
}

const PROJECTS_DATA: Project[] = [
  {
    title: 'Budapest Gateway Platform',
    status: 'Public website',
    description: 'A Hungary-based immigration and business services website with a client portal for file sharing and progress updates.',
    tags: [],
    actions: [
      { label: 'Visit website', url: 'https://www.budapestgateway.com/', variant: 'primary' },
    ],
  },
  {
    title: 'Lao Financial Statements Automation',
    status: 'Private application',
    description: 'An application for financial statement automation. Access requires sign-in, so this link opens the sign-in page rather than a public demo.',
    tags: [],
    actions: [
      { label: 'Sign-in page', url: 'https://app.pvs-laos.com/login?from=%2F', variant: 'primary' },
    ],
  },
  {
    title: 'WebSharper Code Review',
    status: 'Published extension',
    description: 'An offline code-review extension for F# and WebSharper that runs local Ollama models. It streams suggestions as diffs, can use bundled references, and can snapshot accepted changes in a separate Shadow Git history. Developed as a B.Sc. thesis project and published on the VS Code Marketplace.',
    tags: ['F#', 'WebSharper', 'VS Code', 'Ollama'],
    actions: [
      { label: 'Marketplace', url: 'https://marketplace.visualstudio.com/items?itemName=souvanxay.ws-code-review', variant: 'primary' },
      { label: 'Source code', url: 'https://github.com/Got17/ai-code-review-vscode', variant: 'outline' },
    ],
  },
];

interface Experience {
  year: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
}

const EXPERIENCE_DATA: Experience[] = [
  {
    year: 'March 2026 - Present',
    title: 'Backend Developer Officer',
    company: 'AIF Group · Laos',
    description: 'Develop backend APIs and database-backed workflows for enterprise applications, including transaction handling, authentication, authorization, and service integration. Also support infrastructure troubleshooting and integration work.',
    tags: ['TypeScript', 'NestJS', 'Sequelize', 'PostgreSQL', 'Redis'],
  },
  {
    year: 'August 2024 - December 2025',
    title: 'F# Developer Intern',
    company: 'IntelliFactory · Hungary',
    description: 'Built F#/.NET application features involving account recovery and SQL Server-backed workflows. Maintained F# bindings for JavaScript libraries and web APIs, and contributed to developer documentation tooling.',
    tags: ['F#/.NET', 'SQL Server', 'WebSharper', 'JavaScript'],
  },
];

const ENGINEERING_FOCUS = [
  {
    number: '01',
    title: 'Transactional workflows',
    description: 'Transaction-aware application flows, validation, related-record consistency, and failure handling.',
  },
  {
    number: '02',
    title: 'API development & integration',
    description: 'REST APIs, authentication and authorization, and integration between enterprise services.',
  },
  {
    number: '03',
    title: 'Data & caching',
    description: 'PostgreSQL, SQL Server, Sequelize, and Redis across database-backed applications.',
  },
  {
    number: '04',
    title: 'Infrastructure & reliability',
    description: 'Linux, Nginx, Docker, troubleshooting, and selected high-availability and load-balancing work under established procedures.',
  },
];

const App: React.FC = () => {
  const mainRef = React.useRef<HTMLElement>(null);
  const lenis = useLenis();

  React.useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const motion = gsap.matchMedia(main);

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const stopLenisSync = lenis?.on('scroll', () => ScrollTrigger.update());

      gsap.utils.toArray<HTMLElement>('.scroll-reveal', main).forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });

      return () => stopLenisSync?.();
    });

    return () => motion.revert();
  }, [lenis]);

  return (
    <div className="app-shell">
      <Header />

      <main ref={mainRef} className="main-content">
        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content animate-slide-up">
              <p className="hero-subtitle">Backend Developer · Vientiane, Laos</p>
              <h1 className="hero-title">Building reliable backend applications and integrations.</h1>
              <p className="hero-description">
                I'm Souvanxay Luangsouvannavong, a backend developer working with TypeScript, NestJS,
                PostgreSQL, Redis, and Go. My experience spans enterprise APIs, transactional workflows,
                authentication, database-backed applications, and infrastructure integration.
              </p>
              <p className="hero-technologies" aria-label="Additional experience">
                Also worked with <span>F#/.NET</span>, SQL Server, Linux, Nginx, and Docker.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primary" href="#projects">
                  Explore Projects
                </a>
                <a className="btn btn-outline" href="/Souvanxay-Luangsouvannavong-CV.pdf" download>
                  Download CV
                </a>
              </div>
              <div className="hero-social-links" aria-label="Professional profiles">
                <a href="https://github.com/Got17" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://www.linkedin.com/in/souvanxay-luangsouvannavong/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
        </section>

        <section id="focus" className="focus-section section-padding">
          <div className="container">
            <div className="section-heading scroll-reveal">
              <p className="section-kicker">How I work</p>
              <h2 className="section-title">Engineering Focus</h2>
              <p className="section-subtitle">
                Practical experience building application features, working with data, and supporting integrations.
              </p>
            </div>
            <div className="focus-grid">
              {ENGINEERING_FOCUS.map((area) => (
                <article className="focus-item scroll-reveal" key={area.number}>
                  <span className="focus-number" aria-hidden="true">{area.number}</span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="projects-section section-padding">
          <div className="container">
            <h2 className="section-title text-center scroll-reveal">Selected Projects</h2>
            <p className="section-subtitle text-center scroll-reveal">
              Public links show each project's context; the private application links to its sign-in page, not a demo.
            </p>
            <div className="projects-grid">
              {PROJECTS_DATA.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  number={String(index + 1).padStart(2, '0')}
                  status={project.status}
                  description={project.description}
                  tags={project.tags}
                  actions={project.actions}
                  className="scroll-reveal"
                />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="experience-section section-padding">
          <div className="container">
            <div className="section-heading scroll-reveal">
              <p className="section-kicker">Selected experience</p>
              <h2 className="section-title">Experience</h2>
            </div>
            <div className="timeline">
              {EXPERIENCE_DATA.map((experience) => (
                <TimelineItem
                  key={experience.title + experience.company}
                  year={experience.year}
                  title={experience.title}
                  company={experience.company}
                  description={experience.description}
                  tags={experience.tags}
                  className="scroll-reveal"
                />
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="education-section section-padding">
          <div className="container">
            <div className="section-heading scroll-reveal">
              <p className="section-kicker">Education & recognition</p>
              <h2 className="section-title">Education</h2>
            </div>
            <div className="education-entry scroll-reveal">
              <p className="education-dates">September 2022 - January 2026</p>
              <div>
                <h3>Bachelor of Computer Engineering</h3>
                <p className="education-school">University of Dunaújváros · Hungary</p>
                <p className="education-honors">Graduated with honors</p>
              </div>
            </div>
            <div className="recognition-entry scroll-reveal">
              <p className="section-kicker">Recognition</p>
              <p><strong>First place</strong> at a TDK research competition for the WebSharper Code Review thesis project.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-padding">
          <div className="container contact-layout">
            <div className="scroll-reveal">
              <p className="section-kicker">Contact</p>
              <h2 className="section-title">Let’s talk about backend engineering.</h2>
            </div>
            <div className="contact-details scroll-reveal">
              <a className="contact-email" href="mailto:souvanxay38@gmail.com">souvanxay38@gmail.com</a>
              <div className="contact-actions">
                <a className="text-link" href="https://www.linkedin.com/in/souvanxay-luangsouvannavong/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="text-link" href="https://github.com/Got17" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="text-link" href="/Souvanxay-Luangsouvannavong-CV.pdf" download>Download CV</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
