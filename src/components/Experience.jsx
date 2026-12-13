import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useSpring } from 'framer-motion';
import { experience } from '../data.js';
import { TechIcon } from '../icons.jsx';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

const initials = (name) => name.split(' ').slice(0, 2).map((w) => w[0]).join('');

function Job({ job, from }) {
  const panelId = `job-${job.id}`;
  const headRef = useRef(null);
  const [open, setOpen] = useState(false);

  // The "band" is the strip from 15% to 55% of the screen height.
  // When the job heading is inside it, the job opens.
  const inBand = useInView(headRef, { margin: '-15% 0px -45% 0px' });

  useEffect(() => {
    const top = headRef.current?.getBoundingClientRect().top ?? 0;
    // Inside the band, or already scrolled past it: open.
    // Below the band (you scrolled back up): close.
    setOpen(inBand || top <= window.innerHeight * 0.55);
  }, [inBand]);

  return (
    <Reveal as="article" className="job" from={from}>
      <div className="job-card">
        <button
          ref={headRef}
          className="job-head"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className="job-head-main">
            <span className="mono" aria-hidden="true">{initials(job.company)}</span>
            <span>
              <span className="job-role">{job.role}</span>
              <span className="job-company">{job.company}</span>
              <span className="job-meta">{job.period}, {job.place}</span>
            </span>
          </span>
          <motion.svg
            className="chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
            animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}
          >
            <path d="m6 9 6 6 6-6" />
          </motion.svg>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              className="job-body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <div className="job-body-inner">
                <ul>{job.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
                <ul className="tags" aria-label="Technologies">
                  {job.stack.map((s) => <li className="tag" key={s}><TechIcon name={s} />{s}</li>)}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle>Where I've worked</SectionTitle>
        <div className="timeline" ref={ref}>
          <div className="timeline-track" />
          <motion.div className="timeline-fill" style={{ scaleY }} />
          {experience.map((job, i) => (
            <Job key={job.id} job={job} from={i % 2 ? 'right' : 'left'} />
          ))}
        </div>
      </div>
    </section>
  );
}