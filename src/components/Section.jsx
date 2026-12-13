import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Wraps a section: it slides, scales and fades in as you scroll toward it,
// and a blurred glow drifts behind it.
// from: 'up' | 'left' | 'right'   blob: 'left' | 'right'   tint: 'accent' | 'two'
export default function Section({ children, from = 'up', blob = 'left', tint = 'accent' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // 0 -> 1 while the top of the section travels from the bottom edge to 55% of the screen
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 55%'] });
  // 0 -> 1 while the whole section passes through the screen
  const { scrollYProgress: full } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const opacity = useTransform(enter, [0, 1], [0, 1]);
  const scale = useTransform(enter, [0, 1], [0.96, 1]);
  const x = useTransform(enter, [0, 1], [from === 'left' ? -80 : from === 'right' ? 80 : 0, 0]);
  const y = useTransform(enter, [0, 1], [from === 'up' ? 80 : 40, 0]);
  const blobY = useTransform(full, [0, 1], [-120, 120]);

  if (reduce) return <div className="reveal-section">{children}</div>;

  return (
    <motion.div ref={ref} className="reveal-section" style={{ opacity, scale, x, y, transformOrigin: 'top center' }}>
      <div className="blob-layer" aria-hidden="true">
        <motion.div className={`blob blob-${blob} blob-${tint}`} style={{ y: blobY }} />
      </div>
      {children}
    </motion.div>
  );
}