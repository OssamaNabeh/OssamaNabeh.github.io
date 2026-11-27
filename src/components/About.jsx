import { motion } from 'framer-motion'
import { aboutCards } from '../data/education'
import { Icon, Reveal, SectionHeading, stagger, item } from './ui'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading index="01" label="About" title="More Than Just Writing Code." />
        <div className="about-grid">
          <Reveal className="about-text">
            <p>
              I&apos;m a Data Science &amp; Artificial Intelligence student passionate about understanding how technology works and using it to solve
              real-world problems.
            </p>
            <p>
              My academic journey has introduced me to fundamental Computer Science concepts such as algorithms, data structures, programming
              paradigms, and software development.
            </p>
            <p>
              I&apos;ve also studied Artificial Intelligence topics including Machine Learning and Deep Learning, alongside data-oriented subjects
              such as Data Visualization and Data Integration.
            </p>
            <p>
              Beyond AI, I enjoy exploring software development and web technologies, building projects, and continuously improving my technical
              skills.
            </p>
          </Reveal>

          <motion.ul className="about-cards" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
            {aboutCards.map((c) => (
              <motion.li key={c.title} variants={item} className="card hl-card" whileHover={{ y: -4 }}>
                <span className="icon-box"><Icon name={c.icon} size={22} /></span>
                <h3>{c.title}</h3>
                <ul>
                  {c.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
