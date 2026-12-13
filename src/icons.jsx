import { SiNextdotjs, SiRedux, SiTypescript, SiJavascript, SiExpress, SiNestjs, SiPostgresql, SiMongodb, SiMysql, SiJest, SiTestinglibrary } from 'react-icons/si';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaSass, FaJava, FaGitAlt, FaDocker, FaLayerGroup, FaUniversalAccess, FaSearch, FaSyncAlt, FaPlug, FaShieldAlt, FaCogs } from 'react-icons/fa';

const map = {
  'React.js': FaReact, React: FaReact,
  'Next.js': SiNextdotjs, Redux: SiRedux,
  TypeScript: SiTypescript, JavaScript: SiJavascript,
  SCSS: FaSass, HTML5: FaHtml5, CSS3: FaCss3Alt,
  'Node.js': FaNodeJs, 'Express.js': SiExpress, 'Nest.js': SiNestjs,
  'REST APIs': FaPlug,
  'Java service integration': FaJava, 'Java services': FaJava, Java: FaJava,
  PostgreSQL: SiPostgresql, MongoDB: SiMongodb, MySQL: SiMysql,
  Jest: SiJest, 'React Testing Library': SiTestinglibrary,
  SonarQube: FaShieldAlt, Docker: FaDocker, Git: FaGitAlt, 'CI pipelines': FaCogs,
  AEM: FaLayerGroup, 'Adobe Experience Manager': FaLayerGroup,
  'WCAG accessibility': FaUniversalAccess, SEO: FaSearch, Agile: FaSyncAlt,
};

export function TechIcon({ name, size = 16 }) {
  const Icon = map[name];
  return Icon ? <Icon size={size} aria-hidden="true" /> : null;
}
