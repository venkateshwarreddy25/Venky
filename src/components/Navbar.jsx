import { useState, useEffect } from 'react';
import { useScrollY, useActiveSection } from '../hooks/useScroll';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const scrollY = useScrollY();
  const active = useActiveSection(navLinks.map((n) => n.id));
  const [open, setOpen] = useState(false);
  const scrolled = scrollY > 50;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <button className={styles.logo} onClick={() => scrollTo('hero')}>
          <span className={styles.logoMark}>V</span>
          <span className={styles.logoText}>enky</span>
        </button>

        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`${styles.link} ${active === link.id ? styles.active : ''}`}
                onClick={() => scrollTo(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="mailto:mvreddy052005@gmail.com"
          className={styles.cta}
        >
          Hire Me
        </a>

        <button className={styles.burger} onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={`${styles.bar} ${open ? styles.bar1Open : ''}`} />
          <span className={`${styles.bar} ${open ? styles.bar2Open : ''}`} />
          <span className={`${styles.bar} ${open ? styles.bar3Open : ''}`} />
        </button>
      </div>

      {open && (
        <div className={styles.mobileMenu}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  className={`${styles.mobileLink} ${active === link.id ? styles.mobileActive : ''}`}
                  onClick={() => scrollTo(link.id)}
                >
                  <span className={styles.mobileLinkNum}>0{navLinks.indexOf(link) + 1}.</span>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <a href="mailto:mvreddy052005@gmail.com" className={styles.mobileCta}>
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
