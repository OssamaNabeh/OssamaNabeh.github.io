import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, SafeLink } from './ui'
import HeroVisual from './HeroVisual'

const ease = [0.22, 1, 0.36, 1]
const up = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease } })

export default function Hero() {
  const go = (e) => {
    e.preventDefault()
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    history.replaceState(null, '', '#projects')
  }
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span className="chip" {...up(0.05)}>
            <span className="chip-dot" /> DATA SCIENCE &amp; AI STUDENT
          </motion.span>

          <motion.h1 id="hero-title" {...up(0.15)}>
            Building <span className="grad-text">Intelligent Solutions.</span>
            <br />
            Engineering <span className="grad-text-2">Digital Experiences.</span>
          </motion.h1>

          <motion.p className="hero-desc" {...up(0.25)}>
            I&apos;m Osama Nabih, a Data Science &amp; Artificial Intelligence student with a strong academic foundation in programming,
            algorithms, data structures, machine learning, deep learning, and software development. I enjoy transforming technical
            knowledge into practical applications and intelligent solutions.
          </motion.p>

          <motion.div className="hero-cta" {...up(0.35)}>
            <a href="#projects" onClick={go} className="btn btn-primary">
              Explore My Projects <ArrowRight size={17} />
            </a>
            <a href={`./${profile.cv}`} download className="btn btn-ghost">
              <Download size={17} /> Download My CV
            </a>
          </motion.div>

          <motion.div className="hero-meta" {...up(0.45)}>
            <div className="socials">
              <SafeLink href={profile.github} className="social" aria-label="GitHub" soon="GitHub link coming soon">
                <GithubIcon width={18} height={18} />
              </SafeLink>
              <SafeLink href={profile.linkedin} className="social" aria-label="LinkedIn" soon="LinkedIn link coming soon">
                <LinkedinIcon width={18} height={18} />
              </SafeLink>
              <a href={`mailto:${profile.email}`} className="social" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
            <span className="avail">
              <span className="pulse" /> Open to Internships &amp; Freelance Opportunities
            </span>
          </motion.div>
        </div>

        <motion.div className="hero-visual-wrap" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2, ease }}>
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
