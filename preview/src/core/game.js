// Estado de una partida: eliminación, historial, reinicio y estado de victoria o derrota. Sin DOM.
//
// Oportunidades (R6.1, D-58): en la campaña cada intento empieza con MAX_CHANCES. `attempt()`
// elimina una pieza y, si el solucionador indica que la figura ya no se puede formar, restaura el
// estado anterior, suma un error y resta una oportunidad. Desde R6.2.1
// (D-65) los retos diarios también usan `attempt()`; `remove()` solo se usa ya para repetir
// movimientos guardados.
//
// Figura evolutiva (R3.3): si el nivel tiene `targets` (varias figuras en orden), la partida
// avanza de etapa al formar la figura actual, sin reiniciar ni añadir piezas, y se gana al
// formar la última. La derrota se declara cuando la figura actual ya no se puede formar: las
// figuras completadas cuentan aunque después no se pueda seguir.
import { clonePieces, pieceIdAt } from './grid.js?v=a279411';
import { initialState } from './level.js?v=a279411';
import { lockedIds, matchesTarget, removalGroup, removePiece } from './rules.js?v=a279411';
import { isSolvable, solveSequence } from './solver.js?v=a279411';

export const STATUS = Object.freeze({ PLAYING: 'playing', WON: 'won', LOST: 'lost' });
/** Oportunidades de cada intento de la campaña (R6.1). */
export const MAX_CHANCES = 3;

export class Game {
  constructor(level) {
    this.level = level;
    this.restart();
  }

  /**
   * Vuelve al estado inicial y vacía el historial (y las protecciones). Desde la interfaz,
   * reiniciar es gratuito (D-28).
   */
  restart() {
    this.state = initialState(this.level);
    this.history = [];
    // Piezas protegidas (habilidad Protección): no se pueden eliminar en todo el intento.
    // Se conservan al restaurar un movimiento; reiniciar las quita.
    this.protected = new Set();
    this.removed = [];
    this.moves = 0;
    // Errores acumulados (deciden las estrellas) y oportunidades que quedan (R6.1). Son cosas
    // distintas: recuperar una oportunidad no borra errores. Reiniciar empieza de cero.
    this.errors = 0;
    this.chances = MAX_CHANCES;
    // Veces que se ha deshecho (R3.1). La interfaz ya no lo ofrece desde R6.1; se conserva para
    // leer las partidas guardadas de versiones anteriores (savegame.js).
    this.undos = 0;
    // Figura evolutiva: etapa actual (figuras ya formadas). Reiniciar vuelve a la primera.
    this.stage = 0;
    this.status = this.#evaluate();
  }

  /** Figura que hay que formar ahora (la única, salvo en la figura evolutiva). */
  get target() {
    const targets = this.level.targets;
    return targets ? targets[Math.min(this.stage, targets.length - 1)] : this.level.target;
  }

  /** Número de figuras del nivel (1 salvo en la figura evolutiva). */
  get stageCount() {
    return this.level.targets?.length ?? 1;
  }

  get pieces() {
    return this.state.pieces;
  }

  pieceAt(x, y) {
    return pieceIdAt(this.state, x, y);
  }

  /**
   * Elimina la pieza indicada (con su pareja vinculada, a la vez) y aplica la gravedad.
   * Antes guarda una instantánea completa (posiciones previas a la caída incluidas).
   * `stage`: figuras formadas tras el movimiento; `advanced`: este movimiento ha formado una.
   * @returns {{ removed: string, group: string[], falls: Record<string, number>, status: string, stage: number, advanced: boolean } | null}
   *          null si la partida no está en juego, la pieza no existe o no se puede eliminar
   *          (fija, protegida o vinculada a una protegida).
   */
  remove(pieceId) {
    if (this.status !== STATUS.PLAYING || this.exhausted) return null;
    if (!this.state.pieces.some((p) => p.id === pieceId)) return null;
    if (this.isLocked(pieceId)) return null;
    this.history.push(this.snapshot());
    const group = removalGroup(this.state, pieceId);
    const { state, falls } = removePiece(this.state, pieceId);
    this.state = state;
    this.removed.push(pieceId);
    this.moves += 1;
    const before = this.stage;
    this.status = this.#evaluate();
    return { removed: pieceId, group, falls, status: this.status, stage: this.stage, advanced: this.stage > before };
  }

  /** ¿Sin oportunidades? El tablero queda en su último estado válido y no admite eliminaciones. */
  get exhausted() {
    return this.chances <= 0;
  }

  /**
   * Movimiento de la campaña (R6.1): como `remove()`, pero si la figura deja de ser posible se
   * restaura el estado anterior (piezas, posiciones tras la gravedad y protecciones) y cuenta un
   * error, también uno solo si era una pareja vinculada. `pieces` es el tablero tras la gravedad,
   * para poder dibujar el movimiento antes de restaurarlo.
   * @returns {(ReturnType<Game['remove']> & { mistake: boolean, pieces: object[] }) | null}
   */
  attempt(pieceId) {
    const result = this.remove(pieceId);
    if (!result) return null;
    const pieces = this.state.pieces;
    if (result.status !== STATUS.LOST) return { ...result, mistake: false, pieces };
    this.#rewind();
    this.errors += 1;
    this.chances -= 1;
    // Una figura formada con un movimiento que impide las siguientes no cuenta: se restaura la etapa.
    return { ...result, status: this.status, stage: this.stage, advanced: false, mistake: true, pieces };
  }

  /**
   * Recupera oportunidades (anuncio recompensado: una en la campaña, tres en los retos diarios)
   * solo si no queda ninguna: repetirlo no suma más. El tablero y los errores no cambian.
   */
  grantChance(count = 1) {
    if (!this.exhausted || this.status !== STATUS.PLAYING) return false;
    this.chances = count;
    return true;
  }

  /** Grupo que desaparece al eliminar la pieza: ella y su pareja vinculada (si sigue). */
  groupOf(pieceId) {
    return removalGroup(this.state, pieceId);
  }

  /** ¿Es una pieza fija (anclada)? */
  isFixed(pieceId) {
    return Boolean(this.state.pieces.find((p) => p.id === pieceId)?.fixed);
  }

  /** ¿No se puede eliminar? (fija, protegida o vinculada a una protegida) */
  isLocked(pieceId) {
    return lockedIds(this.state, this.protected).has(pieceId);
  }

  snapshot() {
    return {
      pieces: clonePieces(this.state.pieces),
      removed: [...this.removed],
      moves: this.moves,
      status: this.status,
      stage: this.stage,
    };
  }

  /** Restaura el estado anterior al último movimiento (también desde una derrota). */
  #rewind() {
    const previous = this.history.pop();
    if (!previous) return false;
    this.state = { ...this.state, pieces: clonePieces(previous.pieces) };
    this.removed = [...previous.removed];
    this.moves = previous.moves;
    this.stage = previous.stage ?? 0;
    // Las protecciones se conservan: el estado se recalcula teniéndolas en cuenta.
    this.status = this.protected.size ? this.#evaluate() : previous.status;
    return true;
  }

  /** Deshace el último movimiento. Sin acceso desde la interfaz desde R6.1 (D-58). */
  undo() {
    if (!this.#rewind()) return false;
    this.undos += 1;
    return true;
  }

  /** ¿Está protegida, directamente o por estar vinculada a una pieza protegida? */
  isProtected(pieceId) {
    const piece = this.state.pieces.find((p) => p.id === pieceId);
    return Boolean(piece) && (this.protected.has(pieceId) || (Boolean(piece.link) && this.protected.has(piece.link)));
  }

  /** Piezas del tablero protegidas directa o indirectamente (para dibujar los escudos). */
  protectedIds() {
    return this.state.pieces.filter((p) => this.isProtected(p.id)).map((p) => p.id);
  }

  /**
   * Protege una pieza del tablero. false si no está en juego, no existe o ya no se puede
   * eliminar (fija, o protegida directa o indirectamente): así nunca se gasta una carga en vano.
   */
  protect(pieceId) {
    if (this.status !== STATUS.PLAYING || this.exhausted || !this.state.pieces.some((p) => p.id === pieceId)) return false;
    if (this.isLocked(pieceId)) return false;
    this.protected.add(pieceId);
    this.status = this.#evaluate();
    return true;
  }

  #evaluate() {
    const targets = this.level.targets;
    if (!targets) {
      if (matchesTarget(this.state, this.level.target)) return STATUS.WON;
    } else if (this.stage < targets.length && matchesTarget(this.state, targets[this.stage])) {
      // Cada figura tiene menos casillas que la anterior: nunca se forman dos a la vez.
      this.stage += 1;
      if (this.stage === targets.length) return STATUS.WON;
    }
    // Figura evolutiva: se pierde en cuanto ninguna secuencia completa las figuras que faltan,
    // aunque la actual aún se pueda formar (las decisiones anteriores ya impiden continuar).
    // Este modo no tiene Protección. Coste medido en los 8 retos: menos de 0,5 ms por movimiento.
    if (targets) return solveSequence(this.state, targets.slice(this.stage)).solvable ? STATUS.PLAYING : STATUS.LOST;
    const required = this.protected.size ? this.protected : null;
    return isSolvable(this.state, this.target, required) ? STATUS.PLAYING : STATUS.LOST;
  }
}
