// src/components/EmptyState.jsx
// Mensaje amigable cuando los filtros no producen resultados.
// Requerimiento técnico: no dejar espacio en blanco.

import styles from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.icon} aria-hidden="true">🔍</div>
      <h3 className={styles.title}>Sin resultados</h3>
      <p className={styles.message}>
        No encontramos conferencias con los filtros actuales.
        <br />
        Intenta con otros términos o limpia los filtros.
      </p>
    </div>
  );
}
