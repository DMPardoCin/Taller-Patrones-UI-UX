// src/App.jsx
// Componente raíz — orquesta FilterBar y CardGrid.
// El estado de filtros vive en useFilters (estado centralizado).

import { useFilters } from './hooks/useFilters';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import CardGrid from './components/CardGrid';
import styles from './App.module.css';

export default function App() {
  const {
    filters,
    updateFilter,
    resetFilters,
    filteredConferences,
    areas,
    formats,
    totalResults,
    totalConferences,
  } = useFilters();

  return (
    <div className={styles.page}>
      {/* Fondo decorativo */}
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className={styles.container}>
        <Header />

        {/* Barra de filtros — estado centralizado */}
        <FilterBar
          filters={filters}
          updateFilter={updateFilter}
          resetFilters={resetFilters}
          areas={areas}
          formats={formats}
          totalResults={totalResults}
          totalConferences={totalConferences}
        />

        {/* Grilla de tarjetas — renderizado dinámico */}
        <CardGrid conferences={filteredConferences} />
      </div>
    </div>
  );
}
