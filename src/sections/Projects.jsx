import { useState } from 'react';
import { projects } from '../data/projects';
import styles from './Projects.module.css';

const FILTERS = ['All', 'Full Stack', 'ML / AI'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.sectionTag}>My Work</div>
          <h2 className={styles.heading}>
            Featured <span className={styles.accent}>Projects</span>
          </h2>
          <p className={styles.sub}>
            Production-deployed applications spanning full-stack web and machine learning.
          </p>
        </div>

        <div className={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p }) {
  return (
    <div className={styles.card} style={{ '--pc': p.color }}>
      <div className={styles.cardTop}>
        <span className={styles.icon}>{p.icon}</span>
        <span className={styles.tag}>{p.tag}</span>
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <span className={styles.category}>{p.category}</span>
        </div>
        <h3 className={styles.title}>{p.title}</h3>
        <p className={styles.subtitle}>{p.subtitle}</p>
        <p className={styles.desc}>{p.description}</p>
      </div>

      <div className={styles.highlights}>
        {p.highlights.map((h) => (
          <span key={h} className={styles.highlight}>{h}</span>
        ))}
      </div>

      <div className={styles.tech}>
        {p.tech.map((t) => (
          <span key={t} className={styles.techPill}>{t}</span>
        ))}
      </div>

      <div className={styles.actions}>
        {p.live !== '#' && (
          <a href={p.live} target="_blank" rel="noreferrer" className={styles.livBtn}>
            Live Demo ↗
          </a>
        )}
        <a href={p.github} target="_blank" rel="noreferrer" className={styles.ghBtn}>
          GitHub
        </a>
      </div>

      <div className={styles.glow} />
    </div>
  );
}
