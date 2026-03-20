import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.logo}>Venky</span>
          <p>Full Stack Developer · MERN · ML/AI</p>
        </div>
        <div className={styles.center}>
          <p>Built with React & ❤️ by Venkateshwar Reddy</p>
          <p className={styles.copy}>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <div className={styles.right}>
          <a href="https://github.com/venkateshwarreddy25" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/muduganti-venkateshwar-reddy" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:mvreddy052005@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}
