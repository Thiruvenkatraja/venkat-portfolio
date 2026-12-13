import { motion, useScroll, useSpring } from 'framer-motion';
import { themes } from '../themes.js';
import { profile } from '../data.js';

const links = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];

export default function Navbar({ theme, setTheme }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#top">{profile.name}</a>
        <nav aria-label="Main">
          <ul className="nav-links">
            {links.map(([label, href]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="themes" role="group" aria-label="Colour theme">
          {themes.map((t) => (
            <button
              key={t.id}
              className="theme-btn"
              onClick={() => setTheme(t.id)}
              aria-label={`${t.label} theme`}
              aria-pressed={theme === t.id}
              title={t.label}
            >
              {theme === t.id && <motion.span layoutId="theme-pill" className="theme-pill" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className="theme-dot" style={{ background: `linear-gradient(135deg, ${t.swatch[0]} 50%, ${t.swatch[1]} 50%)` }} />
            </button>
          ))}
        </div>
      </div>
      <motion.div className="progress" style={{ scaleX }} />
    </header>
  );
}
