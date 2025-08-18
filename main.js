import { inicializarTabuleiro, contarPecas } from './logica.js';
import { criarTabuleiro } from './interface.js';

const tabuleiro = inicializarTabuleiro();

function atualizarContador() {
    const restantes = document.querySelector("#restantes");
    const pecasRestantes = contarPecas(tabuleiro);
    restantes.textContent = `Peças restantes: ${pecasRestantes}`;
}

criarTabuleiro(tabuleiro, atualizarContador);
atualizarContador();