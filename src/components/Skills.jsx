import { motion } from 'framer-motion'
import { skillCategories, levels } from '../data/skills'
import { Icon, SectionHeading, stagger, item } from './ui'

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading index="03" label="Skills" title="Technologies & Technical Toolkit">
          No inflated percentages. Each item is tagged honestly by how I know it.
        </SectionHeading>

        <ul className="legend" aria-label="Skill level legend">
          {Object.entries(levels).map(([k, v]) => (
            <li key={k} title={v.hint}><span className={`dot lvl-${k}`} /> <strong>{v.label}</strong> <span className="legend-hint">{v.hint}</span></li>
          ))}
        </ul>

        <motion.div className="skills-grid" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
          {skillCategories.map((cat) => (
            <motion.article key={cat.title} variants={item} className="card skill-card" whileHover={{ y: -4 }}>
              <header>
                <span className="icon-box"><Icon name={cat.icon} size={20} /></span>
                <h3>{cat.title}</h3>
              </header>
              <ul>
                {cat.skills.map((s) => (
                  <li key={s.name} title={levels[s.level].hint}>
                    <span>{s.name}</span>
                    <span className={`tag lvl-${s.level}`}>{levels[s.level].label}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
