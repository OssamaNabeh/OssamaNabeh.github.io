import { motion } from 'framer-motion'
import { services } from '../data/skills'
import { Icon, SectionHeading, stagger, item } from './ui'

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading index="05" label="Services" title="What I Can Help You Build" />
        <motion.div className="services-grid" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
          {services.map((s) => (
            <motion.article key={s.title} variants={item} className="card service-card" whileHover={{ y: -5 }}>
              <span className="icon-box"><Icon name={s.icon} size={22} /></span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
