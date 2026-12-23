// Controles unificados de ratón y pantalla táctil mediante Pointer Events.
// Un "toque" es pulsar y soltar el mismo puntero sin desplazarlo más de `tolerance` px.

/** Convierte un punto de pantalla en la casilla del tablero, o null si cae fuera. */
export function cellFromPoint(rect, cols, rows, clientX, clientY) {
  const px = clientX - rect.left;
  const py = clientY - rect.top;
  if (px < 0 || py < 0 || px >= rect.width || py >= rect.height) return null;
  return {
    x: Math.min(cols - 1, Math.floor((px / rect.width) * cols)),
    y: Math.min(rows - 1, Math.floor((py / rect.height) * rows)),
  };
}

/**
 * @param {HTMLElement} el
 * @param {{ onTap?: Function, onHover?: Function, onPress?: Function, tolerance?: number }} handlers
 *   onPress: al pulsar (con el punto) y al soltar o cancelar (con null), para responder antes
 *   de que se complete el toque (R5.5).
 * @returns {() => void} función para desconectar los eventos
 */
export function attachPointerInput(el, { onTap, onHover, onPress, tolerance = 12 } = {}) {
  let start = null;

  const down = (e) => {
    if (!e.isPrimary) return; // ignora el segundo dedo
    if (e.pointerType === 'mouse' && e.button !== 0) return; // solo botón principal
    start = { id: e.pointerId, x: e.clientX, y: e.clientY, type: e.pointerType };
    if (e.cancelable) e.preventDefault(); // evita selección de texto y eventos de ratón emulados
    onPress?.({ clientX: e.clientX, clientY: e.clientY, pointerType: e.pointerType });
  };
  const up = (e) => {
    if (!start || e.pointerId !== start.id) return;
    const s = start;
    start = null;
    if (Math.hypot(e.clientX - s.x, e.clientY - s.y) <= tolerance) {
      onTap?.({ clientX: s.x, clientY: s.y, pointerType: s.type });
    }
    onPress?.(null); // después del toque: la pieza eliminada conserva su realce
  };
  const cancel = (e) => {
    if (start && e.pointerId === start.id) {
      start = null;
      onPress?.(null);
    }
  };
  const move = (e) => {
    if (e.pointerType === 'mouse') onHover?.({ clientX: e.clientX, clientY: e.clientY });
  };
  const leave = (e) => {
    if (e.pointerType === 'mouse') onHover?.(null);
  };
  const noMenu = (e) => e.preventDefault(); // pulsación larga en táctil

  const listeners = [
    ['pointerdown', down], ['pointerup', up], ['pointercancel', cancel],
    ['pointermove', move], ['pointerleave', leave], ['contextmenu', noMenu],
  ];
  for (const [type, fn] of listeners) el.addEventListener(type, fn);
  return () => {
    for (const [type, fn] of listeners) el.removeEventListener(type, fn);
  };
}
