import React from 'react';
import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { ProjectCard } from './components/ProjectCard';
import { TimelineItem } from './components/TimelineItem';
import './styles/App.css';

import laoFinstatLogo from './assets/lao-finstat.png';
import budapestGatewayLogo from './assets/budapest-gateway.png';
import websharperCodeReviewLogo from './assets/websharper-code-review.png';

interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

const PROJECTS_DATA: Project[] = [
  {
    title: 'Budapest Gateway Platform',
    description: 'A fullstack customer visa and residency management platform for Hungary. Features client portal onboarding checklists, dynamic case lifecycles, custom document validation streams, and an Admin hub.',
    tags: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Sentry', 'Playwright'],
    liveUrl: 'https://www.budapestgateway.com/',
    imageUrl: budapestGatewayLogo,
  },
  {
    title: 'Lao Financial Statements Automation',
    description: 'A secure document processing engine (lao-finstat) that automates financial statement creation by scanning Excel Trial Balance sheets and generating formatted Word templates using cookie token-pair auth and CSRF protection.',
    tags: ['FastAPI', 'Python', 'Next.js', 'PostgreSQL', 'Docker', 'CSRF Auth'],
    liveUrl: 'https://app.pvs-laos.com/login?from=%2F',
    imageUrl: laoFinstatLogo,
  },
  {
    title: 'WebSharper Code Review',
    description: "Offline AI code review VS Code extension for F# and WebSharper. Uses Ollama for local LLM inference, RAG over bundled references, and a shadow Git repo to snapshot accepted suggestions without touching the user's repo.",
    tags: ['TypeScript', 'VS Code API', 'Ollama', 'F#', 'WebSharper', 'RAG'],
    liveUrl: 'https://marketplace.visualstudio.com/items?itemName=souvanxay.ws-code-review',
    githubUrl: 'https://github.com/Got17/ai-code-review-vscode',
    imageUrl: websharperCodeReviewLogo,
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
    tags: ['TypeScript', 'NestJS', 'Sequelize', 'Go', 'PostgreSQL', 'Redis'],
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
  const handleScrollTo = (targetId: string) => {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    const headerOffset = window.scrollY > 20 ? 64 : 80;
    const offsetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Header />

      <main className="main-content">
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
                <a className="btn btn-primary" href="#projects" onClick={(event) => { event.preventDefault(); handleScrollTo('projects'); }}>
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
            <div className="section-heading">
              <p className="section-kicker">How I work</p>
              <h2 className="section-title">Engineering Focus</h2>
              <p className="section-subtitle">
                Practical experience building application features, working with data, and supporting integrations.
              </p>
            </div>
            <div className="focus-grid">
              {ENGINEERING_FOCUS.map((area) => (
                <article className="focus-item" key={area.number}>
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
            <h2 className="section-title text-center">Featured Projects</h2>
            <p className="section-subtitle text-center">
              A selection of recent projects demonstrating technical proficiency and visual excellence.
            </p>
            <div className="projects-grid">
              {PROJECTS_DATA.map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                  imageUrl={project.imageUrl}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="experience-section section-padding">
          <div className="container">
            <div className="section-heading">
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
                />
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="education-section section-padding">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Education & recognition</p>
              <h2 className="section-title">Education</h2>
            </div>
            <div className="education-entry">
              <p className="education-dates">September 2022 - January 2026</p>
              <div>
                <h3>Bachelor of Computer Engineering</h3>
                <p className="education-school">University of Dunaújváros · Hungary</p>
                <p className="education-honors">Graduated with honors</p>
              </div>
            </div>
            <div className="recognition-entry">
              <p className="section-kicker">Recognition</p>
              <p><strong>First place</strong> at a TDK research competition for the WebSharper Code Review thesis project.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-padding">
          <div className="container contact-layout">
            <div>
              <p className="section-kicker">Contact</p>
              <h2 className="section-title">Let’s talk about backend engineering.</h2>
            </div>
            <div className="contact-details">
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
