// Anuncios recompensados: solo la interfaz, preparada para M5 (recargar habilidades,
// recuperar una oportunidad y ganar Fragmentos). En este hito NO hay publicidad real ni simulador de
// anuncios (D-09): NoRewardedAds no muestra nada y nunca concede recompensas.
//
// Contrato para M5: `available` indica si se puede mostrar un anuncio ahora; `show(placement)`
// devuelve una promesa que se resuelve a true solo si el jugador ganó la recompensa (si falla
// o se cancela, false, y no se concede nada).

export class NoRewardedAds {
  get available() { return false; }
  async show() { return false; }
}
