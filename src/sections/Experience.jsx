import styles from './Experience.module.css';

const timeline = [
  {
    year: '2027',
    type: 'education',
    title: 'B.Tech – Computer Science & Engineering',
    org: 'Sri Indu Institute of Engineering and Technology',
    detail: 'CGPA: 8.2 / 10 · Expected Graduation',
    color: '#c8f04a',
    icon: '🎓',
  },
  {
    year: '2024–Present',
    type: 'project',
    title: 'ML / AI Projects',
    org: 'Self-Directed',
    detail: 'Built LifeShield AI (disease prediction using Random Forest & Django) and PlantVision AI (plant detection using CNN & TensorFlow).',
    color: '#b44af0',
    icon: '🤖',
  },
  {
    year: '2024',
    type: 'project',
    title: 'Full Stack MERN Development',
    org: 'Independent Projects',
    detail: 'Designed, built, and deployed 4+ production-grade full-stack applications including an E-Commerce Platform, Campground Manager, Doctor Connect, and CineVault Movie DB.',
    color: '#4af0d8',
    icon: '⚡',
  },
  {
    year: '2023–2024',
    type: 'achievement',
    title: '100+ DSA Problems Solved',
    org: 'LeetCode & CodeChef',
    detail: 'Solved 100+ Data Structures and Algorithms challenges, sharpening problem-solving skills in arrays, trees, graphs, and dynamic programming.',
    color: '#f0a44a',
    icon: '🏆',
  },
  {
    year: '2023',
    type: 'education',
    title: 'Started B.Tech Journey',
    org: 'Sri Indu Institute of Engineering and Technology',
    detail: 'Enrolled in Computer Science & Engineering. Began with core programming in C and Python, then progressed to full-stack JavaScript and ML.',
    color: '#c8f04a',
    icon: '🚀',
  },
];

export default function Experience() {
  return (
    <section id="experience" className={styles.exp}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.sectionTag}>Journey</div>
          <h2 className={styles.heading}>
            Experience &amp; <span className={styles.accent}>Timeline</span>
          </h2>
        </div>

        <div className={styles.timeline}>
          <div className={styles.line} />
          {timeline.map((item, i) => (
            <div key={i} className={`${styles.item} ${i % 2 === 0 ? styles.left : styles.right}`}>
              <div className={styles.card} style={{ '--ic': item.color }}>
                <div className={styles.cardHeader}>
                  <span className={styles.icon}>{item.icon}</span>
                  <div>
                    <div className={styles.year}>{item.year}</div>
                    <div className={styles.type}>{item.type}</div>
                  </div>
                </div>
                <h3 className={styles.title}>{item.title}</h3>
                <div className={styles.org}>{item.org}</div>
                <p className={styles.detail}>{item.detail}</p>
              </div>
              <div className={styles.dot} style={{ background: item.color }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
