import { useNavigate } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className={styles.wrap}>
      <div className={styles.code}>404</div>
      <h1 className={styles.msg}>Page Not Found</h1>
      <p className={styles.sub}>Looks like this route got lost in the matrix.</p>
      <button className={styles.btn} onClick={() => navigate('/')}>
        ← Back Home
      </button>
    </div>
  );
}
