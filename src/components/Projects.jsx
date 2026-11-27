import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { projects, moreProjects, allProjectsUrl } from '../data/projects'
import { profile } from '../data/profile'
import { GithubIcon, SafeLink, SectionHeading, Reveal } from './ui'
import ProjectVisual from './ProjectVisual'

function ProjectCard({ p, flip }) {
  return (
    <Reveal as="article" className={`card project ${flip ? 'project-flip' : ''}`}>
      <div className="project-media">
        <ProjectVisual type={p.visual} title={p.title} />
        <span className="project-num">{p.number}</span>
      </div>
      <div className="project-body">
        <span className="project-cat">{p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <ul className="features">
          {p.highlights.map((h) => (
            <li key={h}><Check size={14} /> {h}</li>
          ))}
        </ul>
        <ul className="tags" aria-label="Technologies">
          {p.tech.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="project-actions">
          <SafeLink href={p.github} className="btn btn-ghost btn-sm" soon="Repository link coming soon" aria-label={`${p.title} â€” GitHub repository`}>
            <GithubIcon width={15} height={15} /> GitHub
          </SafeLink>
          <SafeLink href={p.demo} className="btn btn-primary btn-sm" soon="Live demo not available yet" aria-label={`${p.title} â€” live demo`}>
            Live Demo <ArrowUpRight size={15} />
          </SafeLink>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const all = allProjectsUrl || (profile.github ? `${profile.github}?tab=repositories` : '')
  return (
    <section id="projects" className="section section-alt" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading index="04" label="Projects" title="Selected Work & Projects">
          Academic and personal projects that show how I approach problems â€” from search algorithms to full applications.
        </SectionHeading>
        <div className="projects-list">
          {projects.map((p, i) => <ProjectCard key={p.id} p={p} flip={i % 2 === 1} />)}
        </div>
        <Reveal className="more-head"><h3>More on GitHub</h3></Reveal>
        <div className="more-grid">
          {moreProjects.map((m) => (
            <Reveal as="article" key={m.title} className="card more-card">
              <h4>{m.title}</h4>
              <p>{m.description}</p>
              <ul className="tags">{m.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <SafeLink href={m.github} className="btn btn-ghost btn-sm"><GithubIcon width={15} height={15} /> View Repository</SafeLink>
            </Reveal>
          ))}
        </div>
        <Reveal className="center">
          <SafeLink href={all} className="btn btn-ghost" soon="Add your GitHub URL in src/data/profile.js">
            View All Projects <ArrowUpRight size={16} />
          </SafeLink>
        </Reveal>
      </div>
    </section>
  )
}
