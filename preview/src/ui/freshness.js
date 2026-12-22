// Versión publicada al día (solo en la publicación de GitHub Pages).
//
// GitHub Pages sirve todo con «Cache-Control: max-age=600» y no se puede cambiar. La
// publicación (tools/publish-pages.ps1) marca cada versión: <html data-build="…">, todos los
// módulos y la hoja de estilos con «?v=…» (así nunca se mezclan archivos de dos versiones) y
// un version.json. Si la página abierta (de la caché o de una pestaña restaurada) no es la
// última publicada, se recarga una vez. La partida está guardada, así que no se pierde nada.
// En desarrollo (sin data-build) no hace nada.

import { STORAGE_PREFIX } from './storage.js?v=877db67';

// Recarga ya hecha por versión, por publicación (la demo y la versión de revisión, aparte).
const KEY = `${STORAGE_PREFIX}.reloadedFor`;

export function keepBuildFresh(win = window) {
  const current = win.document.documentElement.dataset.build;
  if (!current) return;
  const check = async () => {
    try {
      const res = await win.fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const { build } = await res.json();
      if (!build || build === current) return;
      // Una sola recarga por versión nueva (evita bucles si un proxy insiste en la antigua).
      if (win.sessionStorage.getItem(KEY) === build) return;
      win.sessionStorage.setItem(KEY, build);
      win.location.reload();
    } catch { /* sin red o sin almacenamiento: se sigue con la versión abierta */ }
  };
  check();
  // Pestaña restaurada desde la memoria del navegador (atrás/adelante, móviles).
  win.addEventListener('pageshow', (e) => { if (e.persisted) check(); });
}
