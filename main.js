import { inicializarTabuleiro } from './logica.js';

let tabuleiro = inicializarTabuleiro();
let selecionada = null;

function criarTabuleiro() {
    const container = document.querySelector("#tabuleiro");
    
    for(let i = 0; i < 7; i++) {
        for(let j = 0; j < 7; j++) {
            const celula = document.createElement('div');
            celula.className = 'celula';
            
            if(tabuleiro[i][j] === 1) {
                const peca = document.createElement('div');
                peca.className = 'peca';
                celula.appendChild(peca);
            } else if(tabuleiro[i][j] === 0) {
                celula.classList.add('vazio');
            } else if(tabuleiro[i][j] === -1) {
                celula.classList.add('invalido');
            }
            
            container.appendChild(celula);
        }
    }
}

criarTabuleiro();