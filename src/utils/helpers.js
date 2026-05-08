// src/utils/helpers.js

/**
 * Retorna clases CSS según el nivel de dificultad.
 * Usado por ConferenceCard para colorear el badge.
 */
export function getLevelColor(level) {
  const map = {
    Básico:      'badge--green',
    Intermedio:  'badge--yellow',
    Avanzado:    'badge--red',
  };
  return map[level] ?? 'badge--default';
}

/**
 * Retorna el ícono/emoji del formato.
 */
export function getFormatIcon(format) {
  const map = {
    '.mp4': '🎬',
    '.mov': '🎥',
    'DVR':  '📡',
  };
  return map[format] ?? '📹';
}
