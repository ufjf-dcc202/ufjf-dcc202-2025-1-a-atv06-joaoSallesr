import { realizarMovimento } from './logica.js';

export function criarTabuleiro(tabuleiro, atualizarContador) {
    const container = document.querySelector("#tabuleiro");
    let pecaSelecionada = null;
    let posicaoSelecionada = null;
    
    container.innerHTML = '';
    for(let i = 0; i < 7; i++) {
        for(let j = 0; j < 7; j++) {
            const celula = document.createElement('div');
            celula.className = 'celula';
            
            if(tabuleiro[i][j] === 1) {
                const peca = document.createElement('div');
                peca.className = 'peca';
                celula.appendChild(peca);
                celula.addEventListener('click', () => {
                    pecaSelecionada?.classList.remove('selecionado');
                    peca.classList.add('selecionado');
                    pecaSelecionada = peca;
                    posicaoSelecionada = {linha: i, coluna: j};
                });
            } else if(tabuleiro[i][j] === 0) {
                celula.classList.add('vazio');
                celula.addEventListener('click', () => {
                    if (pecaSelecionada && posicaoSelecionada) {
                        if(realizarMovimento(tabuleiro, 
                            posicaoSelecionada.linha, 
                            posicaoSelecionada.coluna, 
                            i, j)) {
                            container.innerHTML = '';
                            criarTabuleiro(tabuleiro, atualizarContador);
                            atualizarContador();
                        }
                    }
                });
            } else {
                celula.classList.add('invalido');
            }
            container.appendChild(celula);
        }
    }
}