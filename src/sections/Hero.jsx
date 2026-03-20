import { useEffect, useRef } from 'react';
import Button from '../components/Button';
import styles from './Hero.module.css';

const ROLES = ['Full Stack Developer', 'MERN Stack Engineer', 'React.js Developer', 'ML/AI Enthusiast'];

export default function Hero() {
  const roleRef = useRef(null);
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timeout;
    const type = () => {
      const role = ROLES[roleIdx.current];
      if (!deleting.current) {
        charIdx.current++;
        if (roleRef.current) roleRef.current.textContent = role.slice(0, charIdx.current);
        if (charIdx.current === role.length) {
          deleting.current = true;
          timeout = setTimeout(type, 1600);
          return;
        }
        timeout = setTimeout(type, 70);
      } else {
        charIdx.current--;
        if (roleRef.current) roleRef.current.textContent = role.slice(0, charIdx.current);
        if (charIdx.current === 0) {
          deleting.current = false;
          roleIdx.current = (roleIdx.current + 1) % ROLES.length;
        }
        timeout = setTimeout(type, 38);
      }
    };
    timeout = setTimeout(type, 600);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.grid} />
        <div className={styles.blob1} />
        <div className={styles.blob2} />
      </div>

      <div className={styles.inner}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for opportunities
        </div>

        <h1 className={styles.name}>
          <span className={styles.nameSmall}>Hi, I'm</span>
          <br />
          <span className={styles.nameBig}>Venkateshwar</span>
          <br />
          <span className={styles.nameAccent}>Reddy</span>
        </h1>

        <div className={styles.roleWrap}>
          <span className={styles.roleLabel}>I build &nbsp;</span>
          <span className={styles.role} ref={roleRef} />
          <span className={styles.cursor}>|</span>
        </div>

        <p className={styles.desc}>
          Results-driven Full Stack Developer specializing in the <strong>MERN stack</strong>,
          building scalable production-ready web applications with clean code and intuitive UIs.
          Also passionate about <strong>Machine Learning</strong> and intelligent systems.
        </p>

        <div className={styles.actions}>
          <Button href="#projects" variant="primary">View Projects</Button>
          <Button href="#contact" variant="outline">Get In Touch</Button>
          <Button
            href="https://github.com/venkateshwarreddy25"
            target="_blank"
            rel="noreferrer"
            variant="ghost"
          >
            GitHub ↗
          </Button>
        </div>

        <div className={styles.stats}>
          {[
            { val: '4+', label: 'Projects Deployed' },
            { val: '100+', label: 'DSA Problems' },
            { val: '8.2', label: 'CGPA' },
            { val: '2027', label: 'B.Tech Grad' },
          ].map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statVal}>{s.val}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.scroll}>
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </div>
    </section>
  );
}
