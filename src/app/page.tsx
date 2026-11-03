import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight, Braces, Code2, Github, Mail, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { DeveloperVisual } from "@/components/developer-visual";
import { Navigation } from "@/components/navigation";
import { profile, projects, skills } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navigation />
      <main id="main-content">
        <section id="home" className="hero-section page-shell" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow mb-7"><span className="status-dot" /> {profile.availability}</p>
            <p className="mb-4 text-sm font-medium tracking-wide text-muted">Hi, I’m {profile.name} <span className="mx-2 text-[#505b65]">/</span> {profile.title}</p>
            <h1 id="hero-heading">Built to <span className="hero-learn">learn</span>.<br />Driven by <span className="hero-accent">curiosity<span className="text-foreground">.</span></span></h1>
            <p className="hero-description">Turning ideas into simple, intuitive experiences. From interface to infrastructure, I build with purpose.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
              <a href="#contact" className="button-primary">Let’s build something <ArrowUpRight size={19} aria-hidden="true" /></a>
              <a href="#projects" className="text-link">Explore my work <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <div className="hero-footnote"><span><Code2 size={15} aria-hidden="true" /> Built with intention</span><span className="footnote-divider" /><span>Always creating bugs. Always learning.</span></div>
          </div>
          <DeveloperVisual />
          <div className="hero-bottom"><span className="font-mono text-[10px] tracking-[0.18em] text-muted">SMALL EXPERIMENTS. BIG LESSONS.</span><a href="#skills" className="scroll-link" aria-label="Scroll to technology stack"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} aria-hidden="true" /></a></div>
        </section>

        <section id="skills" className="section-block page-shell" aria-labelledby="skills-heading">
          <div className="section-heading">
            <div><p className="section-label"><span>01 /</span> THE TOOLKIT</p><h2 id="skills-heading">The right tools.<br className="sm:hidden" /> The right foundation.</h2></div>
            <p className="section-description">A versatile stack for building<br className="hidden lg:block" /> across the entire application.</p>
          </div>
          <ul className="skills-grid">
            {skills.map((skill) => <li key={skill.name} className="skill-item"><Image className="skill-logo" src={skill.logo} alt="" width={38} height={38} /><div><h3 className="text-sm font-semibold">{skill.name}</h3><p className="mt-1 text-[11px] leading-relaxed text-muted">{skill.category}</p></div></li>)}
          </ul>
          <div className="stack-note"><Braces size={15} className="text-accent" aria-hidden="true" /><p>Tools evolve. <span className="text-foreground">Learning is the constant.</span></p><span className="stack-note-line" /></div>
        </section>

        <section id="projects" className="section-block projects-section" aria-labelledby="projects-heading">
          <div className="page-shell">
            <div className="section-heading">
              <div><p className="section-label"><span>02 /</span> PROJECTS</p><h2 id="projects-heading">Ideas, brought to life<span className="text-accent">.</span></h2></div>
              <p className="section-description">A few things I've built along the way.<br className="hidden lg:block" />Each one a chance to learn something new.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article key={project.id} className={`project-card project-${project.accent}`} aria-labelledby={`${project.id}-title`}>
                  <div className="project-image"><Image src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 45vw, 380px" /><span className="project-number">{project.number}</span></div>
                  <div className="project-body"><p className="project-category">{project.category}</p><h3 id={`${project.id}-title`} className="mt-2 text-2xl font-semibold tracking-tight">{project.title}</h3><p className="project-description">{project.description}</p><ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology} className="tech-badge">{technology}</li>)}</ul><div className="project-links">{project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo (opens in a new tab)`}>Live demo <ArrowUpRight size={16} aria-hidden="true" /></a> : <button type="button" disabled title="Live demo unavailable — project in progress" aria-label={`${project.title} live demo unavailable — project in progress`}>Live demo <ArrowUpRight size={16} aria-hidden="true" /></button>}<a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository (opens in a new tab)`}><Github size={15} aria-hidden="true" /> Source</a></div></div>
                </article>
              ))}
            </div>
            <p className="project-disclosure"><Sparkles size={13} className="shrink-0 text-accent" aria-hidden="true" /> Each project is a chance to try something new and get a little better.</p>
          </div>
        </section>

        <section id="contact" className="section-block page-shell contact-section" aria-labelledby="contact-heading">
          <div className="contact-copy"><p className="section-label"><span>03 /</span> WHAT’S NEXT?</p><h2 id="contact-heading">Great things start<br />with a <span className="text-accent">hello.</span></h2><p className="contact-description">Building a team? Looking for someone who cares about the code <em>and</em> the people using it? I’d love to hear what you’re working on.</p><div className="recruiter-note"><span className="recruiter-note-icon"><Code2 size={19} aria-hidden="true" /></span><div><h3 className="text-sm font-semibold">A note for recruiters</h3><p>I’d love to hear a little about the role, your team, and what you’re working on. Happy to explore whether it might be a good fit!</p></div></div><a href={`mailto:${profile.email}`} className="contact-email"><Mail size={18} aria-hidden="true" />{profile.email}<ArrowUpRight size={17} aria-hidden="true" /></a><p className="mt-2 text-xs text-muted">Feel free to contact me!</p><div className="contact-availability"><span className="status-dot" /> Open to a great next chapter</div></div>
          <ContactForm email={profile.email} />
        </section>
      </main>
      <footer className="site-footer"><div className="page-shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"><a href="#home" className="brand text-base" aria-label="Aaron, back to top">aaron<span className="text-accent -ml-2 -mr-2">.</span>dev</a><p className="flex flex-wrap items-center gap-2 text-xs text-muted"><span>© {new Date().getFullYear()} {profile.name}.</span><span>Crafted with care <span className="text-accent">&</span> a little curiosity.</span></p><a href="#home" className="back-to-top">Back to top <ArrowUp size={14} aria-hidden="true" /></a></div></footer>
    </>
  );
}
