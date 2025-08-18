export function inicializarTabuleiro() {
  let t = Array.from({ length: 7 }, () => Array(7).fill(-1));

  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      if (
        (i >= 2 && i <= 4) ||
        (j >= 2 && j <= 4)
      ) {
        t[i][j] = 1;
      }
    }
  }
  t[3][3] = 0;
  return t;
}