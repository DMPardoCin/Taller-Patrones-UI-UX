// src/components/CardGrid.jsx
// Recorre el arreglo filtrado y genera las tarjetas dinámicamente.
// Maneja el estado de "sin resultados" (requerimiento técnico).

import ConferenceCard from './ConferenceCard';
import EmptyState from './EmptyState';
import styles from './CardGrid.module.css';

export default function CardGrid({ conferences }) {
  if (conferences.length === 0) {
    return <EmptyState />;
  }

  return (
    <section className={styles.grid} aria-label="Catálogo de conferencias">
      {conferences.map(conference => (
        <ConferenceCard key={conference.id} conference={conference} />
      ))}
    </section>
  );
}
