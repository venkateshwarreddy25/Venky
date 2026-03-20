import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.sectionTag}>About Me</div>
          <h2 className={styles.heading}>
            Crafting Digital<br />
            <span className={styles.accent}>Experiences</span>
          </h2>
          <p className={styles.body}>
            I'm <strong>Muduganti Venkateshwar Reddy</strong>, a Full Stack Developer from
            Sri Indu Institute of Engineering and Technology, pursuing B.Tech in Computer
            Science (Expected 2027, CGPA: 8.2).
          </p>
          <p className={styles.body}>
            I specialize in building <strong>scalable, production-ready web applications</strong>
            using the MERN stack. From designing RESTful APIs to crafting intuitive interfaces,
            I love turning complex problems into elegant solutions.
          </p>
          <p className={styles.body}>
            Beyond web dev, I'm deeply interested in <strong>Machine Learning</strong> —
            building predictive systems and AI-powered tools that create real-world impact.
          </p>

          <div className={styles.links}>
            <a
              href="https://github.com/venkateshwarreddy25"
              target="_blank"
              rel="noreferrer"
              className={styles.linkBtn}
            >
              <span>↗</span> GitHub
            </a>
            <a
              href="https://linkedin.com/in/muduganti-venkateshwar-reddy"
              target="_blank"
              rel="noreferrer"
              className={styles.linkBtn}
            >
              <span>↗</span> LinkedIn
            </a>
            <a
              href="mailto:mvreddy052005@gmail.com"
              className={`${styles.linkBtn} ${styles.accent}`}
            >
              <span>✉</span> mvreddy052005@gmail.com
            </a>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.avatar}>
            <div className={styles.avatarInner}>
              <span className={styles.avatarText}>VR</span>
            </div>
            <div className={styles.avatarRing} />
            <div className={styles.avatarDot} style={{ '--angle': '30deg' }} />
            <div className={styles.avatarDot} style={{ '--angle': '150deg' }} />
            <div className={styles.avatarDot} style={{ '--angle': '270deg' }} />
          </div>

          <div className={styles.cards}>
            {[
              { icon: '🎓', title: 'Education', body: 'B.Tech CSE · CGPA 8.2 · 2027' },
              { icon: '📍', title: 'Location', body: 'Telangana, India' },
              { icon: '🏆', title: 'DSA', body: '100+ Problems on LeetCode & CodeChef' },
              { icon: '🚀', title: 'Deployed', body: '4+ Production Applications' },
            ].map((c) => (
              <div key={c.title} className={styles.infoCard}>
                <span className={styles.infoIcon}>{c.icon}</span>
                <div>
                  <div className={styles.infoTitle}>{c.title}</div>
                  <div className={styles.infoBody}>{c.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
