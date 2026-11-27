import { motion } from 'framer-motion'
import { interests } from '../data/skills'
import { Icon, SectionHeading, stagger, item } from './ui'

export default function Interests() {
  return (
    <section id="interests" className="section section-alt" aria-labelledby="interests-title">
      <div className="container">
        <SectionHeading index="06" label="Interests" title="Always Exploring What's Next">
          Where I&apos;m heading — the areas I&apos;m actively working to grow in.
        </SectionHeading>
        <motion.ul className="interest-map" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
          {interests.map((it, i) => (
            <motion.li key={it.title} variants={item} className="interest" tabIndex={0}>
              <span className="interest-idx">{String(i + 1).padStart(2, '0')}</span>
              <span className="icon-box"><Icon name={it.icon} size={20} /></span>
              <h3>{it.title}</h3>
              <p>{it.note}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
