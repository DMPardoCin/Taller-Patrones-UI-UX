// src/components/ConferenceCard.jsx
// Tarjeta individual — renderizada dinámicamente desde el arreglo de datos.
// Nunca instanciada con HTML estático (cumple requerimiento técnico).

import { getLevelColor, getFormatIcon } from '../utils/helpers';
import styles from './ConferenceCard.module.css';

export default function ConferenceCard({ conference }) {
  const { title, author, duration, area, format, level, thumbnailUrl } = conference;

  return (
    <article className={styles.card}>
      {/* ── Miniatura ── */}
      <div className={styles.thumbnail}>
        <img src={thumbnailUrl} alt={`Miniatura de ${title}`} loading="lazy" />
        <span className={styles.duration}>{duration}</span>
        <div className={styles.overlay} aria-hidden="true" />
        <button className={styles.playBtn} aria-label={`Reproducir ${title}`}>▶</button>
      </div>

      {/* ── Contenido ── */}
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.area}>{area}</span>
          <span className={`${styles.level} ${styles[getLevelColor(level)]}`}>{level}</span>
        </div>

        <h3 className={styles.title}>{title}</h3>

        <div className={styles.footer}>
          <span className={styles.author}>
            <span className={styles.authorAvatar}>{author[0]}</span>
            {author}
          </span>
          <span className={styles.format}>
            {getFormatIcon(format)} {format}
          </span>
        </div>
      </div>
    </article>
  );
}
