
export const LINHAS = 6;
export const COLUNAS = 7;

export type Jogador = 1 | 2;

export type Tabuleiro = number[][];

// Cada direção representa um jeito de alinhar 4 fichas:
// horizontal, vertical, diagonal e diagonal invertida.
const DIRECOES = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

export function criarTabuleiro(): Tabuleiro {
  return Array.from(
    { length: LINHAS },
    () => Array(COLUNAS).fill(0)
  );
}

export function realizarJogada(
  tabuleiro: Tabuleiro,
  coluna: number,
  jogador: Jogador
): Tabuleiro | null {
  if (coluna < 0 || coluna >= COLUNAS) {
    return null;
  }

  for (let linha = LINHAS - 1; linha >= 0; linha--) {
    if (tabuleiro[linha][coluna] === 0) {
      const novoTabuleiro = tabuleiro.map((linhaAtual) => [
        ...linhaAtual,
      ]);

      novoTabuleiro[linha][coluna] = jogador;

      return novoTabuleiro;
    }
  }

  return null;
}

// Retorna as colunas que ainda têm espaço (a linha do topo está vazia).
export function colunasDisponiveis(tabuleiro: Tabuleiro): number[] {
  const colunas: number[] = [];

  for (let coluna = 0; coluna < COLUNAS; coluna++) {
    if (tabuleiro[0][coluna] === 0) {
      colunas.push(coluna);
    }
  }

  return colunas;
}

export function verificarVitoria(
  tabuleiro: Tabuleiro,
  jogador: Jogador
): boolean {
  for (let linha = 0; linha < LINHAS; linha++) {
    for (let coluna = 0; coluna < COLUNAS; coluna++) {
      if (tabuleiro[linha][coluna] !== jogador) {
        continue;
      }

      for (const [direcaoLinha, direcaoColuna] of DIRECOES) {
        let contador = 1;

        for (let i = 1; i < 4; i++) {
          const novaLinha = linha + direcaoLinha * i;
          const novaColuna = coluna + direcaoColuna * i;

          if (
            novaLinha < 0 ||
            novaLinha >= LINHAS ||
            novaColuna < 0 ||
            novaColuna >= COLUNAS
          ) {
            break;
          }

          if (tabuleiro[novaLinha][novaColuna] === jogador) {
            contador++;
          } else {
            break;
          }
        }

        if (contador === 4) {
          return true;
        }
      }
    }
  }

  return false;
}

// Quando há vitória, retorna as posições [linha, coluna] das 4 fichas
// vencedoras (usado para destacá-las na tela). Retorna null se não houver.
export function encontrarSequenciaVitoria(
  tabuleiro: Tabuleiro,
  jogador: Jogador
): [number, number][] | null {
  for (let linha = 0; linha < LINHAS; linha++) {
    for (let coluna = 0; coluna < COLUNAS; coluna++) {
      if (tabuleiro[linha][coluna] !== jogador) {
        continue;
      }

      for (const [direcaoLinha, direcaoColuna] of DIRECOES) {
        const celulas: [number, number][] = [[linha, coluna]];

        for (let i = 1; i < 4; i++) {
          const novaLinha = linha + direcaoLinha * i;
          const novaColuna = coluna + direcaoColuna * i;

          if (
            novaLinha < 0 ||
            novaLinha >= LINHAS ||
            novaColuna < 0 ||
            novaColuna >= COLUNAS
          ) {
            break;
          }

          if (tabuleiro[novaLinha][novaColuna] === jogador) {
            celulas.push([novaLinha, novaColuna]);
          } else {
            break;
          }
        }

        if (celulas.length === 4) {
          return celulas;
        }
      }
    }
  }

  return null;
}

export function verificarEmpate(tabuleiro: Tabuleiro): boolean {
  return tabuleiro.every((linha) =>
    linha.every((celula) => celula !== 0)
  );
}


