// src/hooks/useFilters.js
// Maneja el estado centralizado de los filtros.
// Filtra el arreglo original SIN mutarlo (cumple requerimiento técnico).

import { useState, useMemo } from 'react';
import conferences from '../data/conferences';

const INITIAL_FILTERS = {
  search: '',
  area: 'Todas',
  format: 'Todos',
};

export function useFilters() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Actualiza un filtro individual manteniendo los demás
  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(INITIAL_FILTERS);

  // Filtrado derivado — no modifica la fuente de datos
  const filteredConferences = useMemo(() => {
    return conferences.filter(conf => {
      const matchSearch =
        filters.search === '' ||
        conf.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        conf.author.toLowerCase().includes(filters.search.toLowerCase());

      const matchArea =
        filters.area === 'Todas' || conf.area === filters.area;

      const matchFormat =
        filters.format === 'Todos' || conf.format === filters.format;

      return matchSearch && matchArea && matchFormat;
    });
  }, [filters]);

  // Opciones únicas derivadas del dataset original
  const areas = useMemo(() => {
    const unique = [...new Set(conferences.map(c => c.area))].sort();
    return ['Todas', ...unique];
  }, []);

  const formats = useMemo(() => {
    const unique = [...new Set(conferences.map(c => c.format))].sort();
    return ['Todos', ...unique];
  }, []);

  return {
    filters,
    updateFilter,
    resetFilters,
    filteredConferences,
    areas,
    formats,
    totalResults: filteredConferences.length,
    totalConferences: conferences.length,
  };
}
