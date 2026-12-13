import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data.js';
import { FaStar, FaExternalLinkAlt, FaCodeBranch } from 'react-icons/fa';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');
  const [lang, setLang] = useState('All');
  // Repo names you don't want on the portfolio
  const EXCLUDE = ['Portfolio-Website', 'Thiruvenkatraja'];
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${EXCLUDE[1]}/repos?per_page=100&sort=updated`, { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((data) => {
        const list = data
          .filter((r) => !r.fork && !r.archived && !EXCLUDE.includes(r.name))
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
        setRepos(list);
        setStatus(list.length ? 'ready' : 'empty');
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setStatus('error');
      });
    return () => ctrl.abort();
  }, []);

  const languages = useMemo(() => ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))], [repos]);
  const shown = useMemo(() => repos.filter((r) => lang === 'All' || r.language === lang).slice(0, 9), [repos, lang]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle>Projects from GitHub</SectionTitle>

        {status === 'loading' && (
          <div className="repo-grid" aria-busy="true">
            {[0, 1, 2].map((i) => <div className="skeleton" key={i} />)}
          </div>
        )}

        {(status === 'error' || status === 'empty') && (
          <p className="notice">
            {status === 'error' ? "GitHub didn't respond, so the projects couldn't load. " : 'No public repositories to show yet. '}
            <a href={profile.github} target="_blank" rel="noreferrer">Open my GitHub profile</a>
          </p>
        )}

        {status === 'ready' && (
          <>
            <Reveal className="filters" from="up">
              <div className="filters-inner" role="group" aria-label="Filter by language">
                {languages.map((l) => (
                  <button key={l} className="filter" onClick={() => setLang(l)} aria-pressed={lang === l}>
                    {lang === l && <motion.span layoutId="filter-active" className="filter-active" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                    <span>{l}</span>
                  </button>
                ))}
              </div>
            </Reveal>
            <motion.div className="repo-grid" layout>
              <AnimatePresence mode="popLayout">
                {shown.map((r, i) => (
                  <motion.a
                    key={r.id}
                    layout
                    className="repo"
                    href={r.homepage || r.html_url}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                  >
                    <h3>{r.name}</h3>
                    <p>{r.description || 'No description yet.'}</p>
                    <div className="repo-foot">
                      {r.language && <span><span className="lang-dot" />{r.language}</span>}
                      <span className="repo-stat"><FaStar aria-hidden="true" /> {r.stargazers_count}</span>
                      <span className="repo-stat">{r.homepage ? <FaExternalLinkAlt aria-hidden="true" /> : <FaCodeBranch aria-hidden="true" />} {r.homepage ? 'Live site' : 'Source'}</span>
                    </div>
                  </motion.a>
                ))}
              </AnimatePresence>
            </motion.div>
            <p style={{ marginTop: '1.5rem' }}>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">View all on GitHub</a>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
