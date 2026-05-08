// src/components/Header.jsx

import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoText}>Learn<strong>Stream</strong></span>
      </div>
      <p className={styles.tagline}>Conferencias técnicas y Conocimiento continuo.</p>
    </header>
  );
}
