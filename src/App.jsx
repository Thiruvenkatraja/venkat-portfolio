import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Section from './components/Section.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Bubbles from './components/Bubbles.jsx';
import TechMarquee from './components/TechMarquee.jsx';
import BackToTop from './components/BackToTop.jsx';
import { profile } from './data.js';

function readTheme() {
  try {
    return localStorage.getItem('theme') || 'midnight';
  } catch {
    return 'midnight';
  }
}

export default function App() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage can be blocked; theme still works for this visit */
    }
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <Bubbles />
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <TechMarquee />
        <Section from="left" blob="right"><About /></Section>
        <Section from="up" blob="left" tint="two"><Experience /></Section>
        <Section from="right" blob="right"><Skills /></Section>
        <Section from="up" blob="left" tint="two"><Projects /></Section>
        <Section from="left" blob="right"><Contact /></Section>
      </main>
      <footer className="footer">
        <div className="container">
          {new Date().getFullYear()} {profile.name}. Built with React and Framer Motion.
        </div>
      </footer>
      <BackToTop />
    </MotionConfig>
  );
}
