import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { coursework } from '../data/education'
import { profile } from '../data/profile'
import { Icon, Reveal, SectionHeading, stagger, item } from './ui'

export default function Education() {
  return (
    <section id="education" className="section section-alt" aria-labelledby="edu-title">
      <div className="container">
        <SectionHeading index="02" label="Education" title="My Academic Foundation">
          The subjects below form my technical knowledge map — what I&apos;ve studied and built my foundation on.
        </SectionHeading>

        <Reveal className="uni-card card">
          <span className="icon-box icon-lg"><GraduationCap size={26} /></span>
          <div>
            <h3>{profile.university}</h3>
            <p>Program: <strong>Data Science &amp; Artificial Intelligence</strong></p>
          </div>
        </Reveal>

        <motion.div className="map-grid" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
          {coursework.map((c, idx) => (
            <motion.article key={c.title} variants={item} className={`card map-card accent-${c.accent} ${idx === 0 ? 'map-wide' : ''}`} whileHover={{ y: -4 }}>
              <header>
                <span className="icon-box"><Icon name={c.icon} size={22} /></span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                </div>
              </header>
              <ul className="pill-list">
                {c.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
