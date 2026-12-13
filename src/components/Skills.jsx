import { motion } from 'framer-motion';
import { skills } from '../data.js';
import { TechIcon } from '../icons.jsx';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

const list = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } } };
const pop = { hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 350, damping: 20 } } };

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle>What I work with</SectionTitle>
        <div className="skills">
          {skills.map((g, gi) => (
            <Reveal className="skill-group" key={g.group} from="zoom" delay={gi * 0.08}>
              <h3>{g.group}</h3>
              <motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
                {g.items.map((item) => (
                  <motion.li key={item} className="tag" variants={pop} whileHover={{ y: -3, scale: 1.06 }}>
                    <TechIcon name={item} />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
