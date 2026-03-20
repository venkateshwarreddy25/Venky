import { useRef, useEffect, useState } from 'react';
import { skills } from '../data/skills';
import styles from './Skills.module.css';

function SkillBar({ name, level, color }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className={styles.skillItem} ref={ref}>
      <div className={styles.skillTop}>
        <span className={styles.skillName}>{name}</span>
        <span className={styles.skillLevel} style={{ color }}>{level}%</span>
      </div>
      <div className={styles.bar}>
        <div
          className={styles.fill}
          style={{
            width: animated ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            transition: 'width 1s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.sectionTag}>Technical Skills</div>
          <h2 className={styles.heading}>
            Tools & <span className={styles.accent}>Technologies</span>
          </h2>
          <p className={styles.sub}>
            A curated stack I use to build full-stack applications and ML systems.
          </p>
        </div>

        <div className={styles.tabs}>
          {skills.map((cat, i) => (
            <button
              key={cat.category}
              className={`${styles.tab} ${active === i ? styles.tabActive : ''}`}
              onClick={() => setActive(i)}
              style={active === i ? { '--tc': cat.color } : {}}
            >
              <span>{cat.icon}</span>
              {cat.category}
            </button>
          ))}
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelIcon}>{skills[active].icon}</span>
            <h3 style={{ color: skills[active].color }}>{skills[active].category}</h3>
          </div>
          <div className={styles.bars}>
            {skills[active].items.map((s) => (
              <SkillBar key={s.name} name={s.name} level={s.level} color={skills[active].color} />
            ))}
          </div>
        </div>

        <div className={styles.techPills}>
          {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Django', 'TensorFlow',
            'Scikit-learn', 'JavaScript', 'Git', 'Postman', 'Vercel', 'JWT', 'REST APIs', 'OpenCV', 'Pandas'].map((t) => (
            <span key={t} className={styles.pill}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
