
import {
  COLUNAS,
  LINHAS,
  Tabuleiro,
  colunasDisponiveis,
  realizarJogada,
  verificarEmpate,
  verificarVitoria,
} from './tabuleiro';

// Ordem de tentativa das colunas: centro primeiro (melhor posição no jogo),
// depois as laterais do centro para as bordas.
const ORDEM_CENTRO_PRIMEIRO = [3, 2, 4, 1, 5, 0, 6];

// Quantos lances à frente a IA enxerga.
// 2 = muito fácil, 3 = fácil/médio, 4 = médio, 5+ = difícil (e mais lento).
const PROFUNDIDADE = 3;
const MAX_NOS = 200_000;
const PONTUACAO_VITORIA = 1_000_000;

// Contador de nós visitados, usado para limitar o tempo de busca.
let nosVisitados = 0;

const DIRECOES_IA = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
] as const;

// Avalia o tabuleiro do ponto de vista do computador (jogador 2).
// Pontua janelas de 4 casas: 3 fichas + 1 vazia é uma ameaça forte,
// 2 + 2 é um potencial, e a coluna central vale um pouco mais.
function avaliarPosicao(tabuleiro: Tabuleiro): number {
  let pontuacao = 0;

  for (let linha = 0; linha < LINHAS; linha++) {
    for (let coluna = 0; coluna < COLUNAS; coluna++) {
      for (const [direcaoLinha, direcaoColuna] of DIRECOES_IA) {
        const linhaFinal = linha + direcaoLinha * 3;
        const colunaFinal = coluna + direcaoColuna * 3;

        if (
          linhaFinal < 0 ||
          linhaFinal >= LINHAS ||
          colunaFinal < 0 ||
          colunaFinal >= COLUNAS
        ) {
          continue;
        }

        let fichasComputador = 0;
        let fichasHumano = 0;
        let casasVazias = 0;

        for (let passo = 0; passo < 4; passo++) {
          const celula =
            tabuleiro[linha + direcaoLinha * passo][
              coluna + direcaoColuna * passo
            ];

          if (celula === 2) {
            fichasComputador++;
          } else if (celula === 1) {
            fichasHumano++;
          } else {
            casasVazias++;
          }
        }

        // Janela com fichas dos dois lados é "morta": não pontua.
        if (fichasComputador > 0 && fichasHumano > 0) {
          continue;
        }

        if (fichasComputador === 3) {
          pontuacao += 10;
        } else if (fichasHumano === 3) {
          pontuacao -= 10;
        } else if (fichasComputador === 2 && casasVazias === 2) {
          pontuacao += 2;
        } else if (fichasHumano === 2 && casasVazias === 2) {
          pontuacao -= 2;
        }
      }

      // Bônus pequeno por ocupar a coluna central.
      if (coluna === 3) {
        if (tabuleiro[linha][coluna] === 2) {
          pontuacao += 1;
        } else if (tabuleiro[linha][coluna] === 1) {
          pontuacao -= 1;
        }
      }
    }
  }

  return pontuacao;
}

// Busca minimax com poda alfa-beta.
// turnoComputador = true quando é a vez da CPU maximizar a nota.
function minimax(
  tabuleiro: Tabuleiro,
  profundidade: number,
  turnoComputador: boolean,
  alfa: number,
  beta: number
): number {
  nosVisitados++;

  if (verificarVitoria(tabuleiro, 2)) {
    return PONTUACAO_VITORIA + profundidade;
  }
  if (verificarVitoria(tabuleiro, 1)) {
    return -PONTUACAO_VITORIA - profundidade;
  }
  if (verificarEmpate(tabuleiro)) {
    return 0;
  }
  if (profundidade === 0 || nosVisitados > MAX_NOS) {
    return avaliarPosicao(tabuleiro);
  }

  let melhor = turnoComputador ? -Infinity : Infinity;

  for (const coluna of ORDEM_CENTRO_PRIMEIRO) {
    if (tabuleiro[0][coluna] !== 0) {
      continue;
    }

    const proximo = realizarJogada(
      tabuleiro,
      coluna,
      turnoComputador ? 2 : 1
    );
    if (proximo === null) {
      continue;
    }

    const nota = minimax(proximo, profundidade - 1, !turnoComputador, alfa, beta);

    if (turnoComputador) {
      melhor = Math.max(melhor, nota);
      alfa = Math.max(alfa, melhor);
    } else {
      melhor = Math.min(melhor, nota);
      beta = Math.min(beta, melhor);
    }

    if (beta <= alfa) {
      break;
    }
  }

  return melhor;
}

// Escolhe a coluna da jogada da CPU (jogador 2).
// 1) Se houver vitória imediata, executa.
// 2) Se o humano puder vencer na próxima, bloqueia.
// 3) Caso contrário, usa minimax para escolher a melhor jogada.
export function escolherJogadaComputador(
  tabuleiro: Tabuleiro
): number | null {
  const disponiveis = colunasDisponiveis(tabuleiro);

  if (disponiveis.length === 0) {
    return null;
  }

  for (const coluna of ORDEM_CENTRO_PRIMEIRO) {
    if (!disponiveis.includes(coluna)) {
      continue;
    }
    const teste = realizarJogada(tabuleiro, coluna, 2);
    if (teste !== null && verificarVitoria(teste, 2)) {
      return coluna;
    }
  }

  for (const coluna of ORDEM_CENTRO_PRIMEIRO) {
    if (!disponiveis.includes(coluna)) {
      continue;
    }
    const teste = realizarJogada(tabuleiro, coluna, 1);
    if (teste !== null && verificarVitoria(teste, 1)) {
      return coluna;
    }
  }

  nosVisitados = 0;
  let alfa = -Infinity;
  let melhorColuna = disponiveis[0];
  let melhorNota = -Infinity;

  for (const coluna of ORDEM_CENTRO_PRIMEIRO) {
    if (!disponiveis.includes(coluna)) {
      continue;
    }

    const proximo = realizarJogada(tabuleiro, coluna, 2);
    if (proximo === null) {
      continue;
    }

    const nota = minimax(proximo, PROFUNDIDADE - 1, false, alfa, Infinity);
    if (nota > melhorNota) {
      melhorNota = nota;
      melhorColuna = coluna;
    }
    alfa = Math.max(alfa, melhorNota);
  }

  return melhorColuna;
}
