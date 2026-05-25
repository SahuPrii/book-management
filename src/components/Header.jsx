import { BookOpen } from 'lucide-react';
import styles from './Header.module.css';

export default function Header({ bookCount }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.iconWrap}>
            <BookOpen size={22} />
          </div>
          <div>
            <h1 className={styles.title}>Bibliotheca</h1>
            <p className={styles.sub}>Book Management System</p>
          </div>
        </div>
        <div className={styles.badge}>
          <span className={styles.count}>{bookCount}</span>
          <span className={styles.label}>Books in library</span>
        </div>
      </div>
    </header>
  );
}
