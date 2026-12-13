import { motion } from 'framer-motion';
import { TechIcon } from '../icons.jsx';
import { profile } from '../data.js';

// Small round tech badge that floats around an image.
export function FloatBadge({ name, className, delay = 0 }) {
  return (
    <motion.span
      className={`float-badge ${className}`}
      animate={{ y: [0, -14, 0], rotate: [0, 6, -6, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
      title={name}
    >
      <TechIcon name={name} size={22} />
    </motion.span>
  );
}

// Image 1: animated code window used in the hero.
export function CodeWindow() {
  const lines = [
    [['k', 'const '], ['v', 'developer'], ['v', ' = {']],
    [['v', '  name: '], ['s', `'${profile.name}'`], ['v', ',']],
    [['v', '  role: '], ['s', "'Full-stack'"], ['v', ',']],
    [['v', '  stack: '], ['s', "['React', 'Next.js', 'Node.js', 'AEM']"], ['v', ',']],
    [['v', '  openToWork: '], ['k', 'true'], ['v', ',']],
    [['v', '};']],
  ];
  return (
    <div className="code-wrap">
      <div className="code-window" role="img" aria-label="Code snippet describing the developer">
        <div className="code-bar" aria-hidden="true"><i /><i /><i /></div>
        <div className="code-body" aria-hidden="true">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.18, duration: 0.4 }}
            >
              {line.map(([type, text], j) => <span key={j} className={`tok-${type}`}>{text}</span>)}
              {i === lines.length - 1 && (
                <motion.span className="caret" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
      <FloatBadge name="React" className="fb-1" />
      <FloatBadge name="Node.js" className="fb-2" delay={0.8} />
      <FloatBadge name="Next.js" className="fb-3" delay={1.4} />
      <FloatBadge name="Docker" className="fb-4" delay={2} />
    </div>
  );
}

// Image 2: portrait for the About section (your photo if profile.photo is set).
export function Portrait() {
  return (
    <div className="portrait">
      {profile.photo ? (
        <img className="portrait-img" src={profile.photo} alt={profile.name} />
      ) : (
        <svg viewBox="0 0 320 380" className="portrait-svg" role="img" aria-label="Illustration of a developer at a desk">
          <defs>
            <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.6" className="svg-line" />
            </pattern>
          </defs>
          <rect width="320" height="380" rx="28" className="svg-bg" />
          <rect width="320" height="380" rx="28" fill="url(#dots)" opacity="0.7" />
          <circle cx="250" cy="90" r="46" className="svg-accent2" opacity="0.85" />
          <circle cx="60" cy="300" r="30" className="svg-accent" opacity="0.5" />
          <path d="M50 380 C50 285 105 245 160 245 C215 245 270 285 270 380 Z" className="svg-accent2" />
          <circle cx="160" cy="165" r="62" className="svg-accent" />
          <rect x="112" y="285" width="96" height="62" rx="8" className="svg-bg" />
          <rect x="120" y="293" width="80" height="46" rx="4" className="svg-accent" opacity="0.35" />
          <path d="M132 308 l-8 8 8 8 M188 308 l8 8 -8 8 M170 303 l-12 26" className="svg-code" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <FloatBadge name="TypeScript" className="pb-1" />
      <FloatBadge name="MongoDB" className="pb-2" delay={1} />
      <FloatBadge name="Jest" className="pb-3" delay={1.8} />
    </div>
  );
}
