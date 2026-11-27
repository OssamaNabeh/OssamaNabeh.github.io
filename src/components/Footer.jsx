import { Mail } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, SafeLink } from './ui'

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#home" className="logo" onClick={(e) => go(e, 'home')}>
            <span className="logo-mark">ON</span>
            <span className="logo-text">{profile.logo}</span>
          </a>
          <p className="footer-role">{profile.role}</p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="footer-nav">
            {navLinks.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} onClick={(e) => go(e, l.id)}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="socials">
          <SafeLink href={profile.github} className="social" aria-label="GitHub" soon="GitHub link coming soon"><GithubIcon width={18} height={18} /></SafeLink>
          <SafeLink href={profile.linkedin} className="social" aria-label="LinkedIn" soon="LinkedIn link coming soon"><LinkedinIcon width={18} height={18} /></SafeLink>
          <a href={`mailto:${profile.email}`} className="social" aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>Designed &amp; Developed with Passion.</span>
      </div>
    </footer>
  )
}
