import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Ambient bubbles that rise behind the whole page.
export default function Bubbles({ count = 18 }) {
  const reduce = useReducedMotion();
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        size: 14 + Math.random() * 70,
        left: Math.random() * 100,
        duration: 14 + Math.random() * 16,
        delay: Math.random() * 10,
        sway: 20 + Math.random() * 50,
      })),
    [count]
  );

  if (reduce) return null;

  return (
    <div className="bubbles" aria-hidden="true">
      {bubbles.map((b) => (
        <motion.span
          key={b.id}
          className="bubble"
          style={{ width: b.size, height: b.size, left: `${b.left}%` }}
          initial={{ y: '0vh', opacity: 0 }}
          animate={{ y: '-125vh', x: [0, b.sway, -b.sway, 0], opacity: [0, 0.9, 0.9, 0] }}
          transition={{
            y: { duration: b.duration, repeat: Infinity, ease: 'linear', delay: b.delay },
            x: { duration: b.duration / 2, repeat: Infinity, ease: 'easeInOut', delay: b.delay },
            opacity: { duration: b.duration, repeat: Infinity, times: [0, 0.1, 0.85, 1], delay: b.delay },
          }}
        />
      ))}
    </div>
  );
}
