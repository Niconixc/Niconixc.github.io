/* Busca la solución fuera del hilo principal. Nunca usa la cara de atrás, así el cubo no se da vuelta. */
importScripts('vendor/cube.js', 'vendor/solve.js');
Cube.initSolver();
postMessage({ ready: true });
onmessage = e => {
  const { id, state } = e.data;
  try {
    let sol;
    /* primero una solución corta; si tarda más de 1,5 s, acepta una un poco más larga */
    for (const [max, ms] of [[25, 1500], [27, 2500], [30, 0]]) {
      Cube.deadline = ms && Date.now() + ms;
      try { sol = Cube.fromString(state).solveUpright(max); if (sol) break; } catch (err) { if (!ms) throw err; }
    }
    postMessage({ id, sol });
  }
  catch (err) { postMessage({ id, error: String(err) }); }
};
