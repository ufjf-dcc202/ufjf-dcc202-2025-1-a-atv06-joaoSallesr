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

export function movimentoValido(t, li, ci, lf, cf) {
    if (t[lf][cf] !== 0 || t[li][ci] !== 1) return false;
    
    const dl = Math.abs(lf - li);
    const dc = Math.abs(cf - ci);
    
    if ((dl === 2 && dc === 0) || (dl === 0 && dc === 2)) {
        const lm = (li + lf) / 2;
        const cm = (ci + cf) / 2;
        return t[lm][cm] === 1;
    }
    return false;
}

export function realizarMovimento(t, li, ci, lf, cf) {
    if (!movimentoValido(t, li, ci, lf, cf)) return false;
    
    t[li][ci] = 0;
    t[(li + lf) / 2][(ci + cf) / 2] = 0;
    t[lf][cf] = 1;
    return true;
}

export function contarPecas(t) {
    let count = 0;
    for(let i = 0; i < 7; i++) {
        for(let j = 0; j < 7; j++) {
            if(t[i][j] === 1) count++;
        }
    }
    return count;
}