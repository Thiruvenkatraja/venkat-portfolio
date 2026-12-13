import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { about, facts } from '../data.js';
import { Portrait } from './Art.jsx';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <SectionTitle>About me</SectionTitle>
        <div className="about">
          <Reveal from="left">
            <motion.div style={{ y: portraitY }}>
              <Portrait />
            </motion.div>
          </Reveal>
          <div>
            {about.map((p, i) => (
              <Reveal as="p" key={i} from="right" delay={i * 0.12}>{p}</Reveal>
            ))}
            <dl className="panel">
              {facts.map((f, i) => (
                <Reveal key={f.label} from="up" delay={0.15 * i}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
