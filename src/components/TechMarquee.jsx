import { TechIcon } from '../icons.jsx';

const items = ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Nest.js', 'Express.js', 'Redux', 'SCSS', 'PostgreSQL', 'MongoDB', 'MySQL', 'Docker', 'Jest', 'Git', 'Java'];

export default function TechMarquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Technologies I use">
      <div className="marquee-track">
        {row.map((name, i) => (
          <span className="marquee-item" key={i} aria-hidden={i >= items.length}>
            <TechIcon name={name} size={26} />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
