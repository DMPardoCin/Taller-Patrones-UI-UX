// src/components/FilterBar.jsx
// Barra de filtros — maneja búsqueda, área y formato.
// El estado vive en el hook useFilters (estado centralizado).

import styles from './FilterBar.module.css';

export default function FilterBar({ filters, updateFilter, resetFilters, areas, formats, totalResults, totalConferences }) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.area !== 'Todas' ||
    filters.format !== 'Todos';

  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>

        {/* ── Búsqueda por texto ── */}
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>⌕</span>
          <input
            type="text"
            placeholder="Buscar por título o ponente…"
            value={filters.search}
            onChange={e => updateFilter('search', e.target.value)}
            className={styles.searchInput}
            aria-label="Buscar conferencias"
          />
          {filters.search && (
            <button
              className={styles.clearBtn}
              onClick={() => updateFilter('search', '')}
              aria-label="Limpiar búsqueda"
            >
              ×
            </button>
          )}
        </div>

        {/* ── Filtro por Área ── */}
        <div className={styles.selectWrapper}>
          <label className={styles.selectLabel} htmlFor="area-filter">Área</label>
          <select
            id="area-filter"
            className={styles.select}
            value={filters.area}
            onChange={e => updateFilter('area', e.target.value)}
          >
            {areas.map(area => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
        </div>

        {/* ── Filtro por Formato ── */}
        <div className={styles.selectWrapper}>
          <label className={styles.selectLabel} htmlFor="format-filter">Formato</label>
          <select
            id="format-filter"
            className={styles.select}
            value={filters.format}
            onChange={e => updateFilter('format', e.target.value)}
          >
            {formats.map(fmt => (
              <option key={fmt} value={fmt}>{fmt}</option>
            ))}
          </select>
        </div>

        {/* ── Reset ── */}
        {hasActiveFilters && (
          <button className={styles.resetBtn} onClick={resetFilters}>
            Limpiar filtros
          </button>
        )}
      </div>

      {/* ── Contador de resultados ── */}
      <p className={styles.counter}>
        Mostrando <strong>{totalResults}</strong> de {totalConferences} conferencias
      </p>
    </div>
  );
}
