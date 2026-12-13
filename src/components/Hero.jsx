import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { profile } from '../data.js';
import { CodeWindow } from './Art.jsx';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } };
const letter = { hidden: { y: '110%' }, show: { y: 0, transition: { type: 'spring', damping: 20, stiffness: 140 } } };

function SplitName({ text, animate }) {
  return (
    <motion.h1 className="hero-name" variants={container} initial={animate ? 'hidden' : false} animate="show" aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span className="word" key={w} aria-hidden="true">
          {word.split('').map((ch, i) => (
            <span className="mask" key={i}>
              <motion.span className="char" variants={letter}>{ch}</motion.span>
            </span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
}

// Little burst of bubbles where you click in the hero.
function Burst({ cx, cy, onDone }) {
  const parts = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.5;
        const d = 50 + Math.random() * 70;
        return { i, x: Math.cos(a) * d, y: Math.sin(a) * d - 60, s: 8 + Math.random() * 16 };
      }),
    []
  );
  return parts.map((p) => (
    <motion.span
      key={p.i}
      className="bubble burst"
      style={{ left: cx, top: cy, width: p.s, height: p.s }}
      initial={{ x: 0, y: 0, opacity: 0.9, scale: 0.4 }}
      animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.4 }}
      transition={{ duration: 1.1, ease: 'easeOut' }}
      onAnimationComplete={p.i === 0 ? onDone : undefined}
    />
  ));
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [bursts, setBursts] = useState([]);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 90, damping: 18 });
  const sy = useSpring(y, { stiffness: 90, damping: 18 });
  const { scrollY } = useScroll();
  const visualY = useTransform(scrollY, [0, 700], [0, -90]);
  const heroOpacity = useTransform(scrollY, [0, 450], [1, 0.15]);
  const heroScale = useTransform(scrollY, [0, 450], [1, 0.94]);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left - 200);
    y.set(e.clientY - r.top - 200);
  }

  function onClick(e) {
    if (reduce || e.target.closest('a, button')) return;
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, { id, cx: e.clientX - r.left, cy: e.clientY - r.top }]);
  }

  return (
    <section id="top" className="hero" onMouseMove={onMove} onClick={onClick}>
      <motion.div className="spotlight" style={{ x: sx, y: sy }} aria-hidden="true" />
      {bursts.map((b) => (
        <Burst key={b.id} cx={b.cx} cy={b.cy} onDone={() => setBursts((list) => list.filter((i) => i.id !== b.id))} />
      ))}
      <div className="container hero-grid">
        <motion.div className="hero-inner" style={{ opacity: heroOpacity, scale: heroScale, transformOrigin: 'left center' }}>
          <SplitName text={profile.name} animate={!reduce} />
          <div className="hero-role" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.span key={index} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.35 }}>
                {profile.roles[index]}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">See my work</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
          <p className="hero-hint">Click anywhere in this area to pop some bubbles.</p>
        </motion.div>
        <motion.div className="hero-visual" style={{ y: visualY }}>
          <CodeWindow />
        </motion.div>
      </div>
    </section>
  );
}
