
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Pontuacao = {
  jogador: number;
  computador: number;
};

const CHAVE_PONTUACAO = '@lig4:pontuacao';

const PONTUACAO_INICIAL: Pontuacao = {
  jogador: 0,
  computador: 0,
};

export async function salvarPontuacao(
  pontuacao: Pontuacao
): Promise<void> {
  try {
    const dados = JSON.stringify(pontuacao);
    await AsyncStorage.setItem(CHAVE_PONTUACAO, dados);
  } catch {
    // Se a gravação falhar, o jogo continua normalmente (só perde o placar).
  }
}

export async function carregarPontuacao(): Promise<Pontuacao> {
  try {
    const dados = await AsyncStorage.getItem(CHAVE_PONTUACAO);

    if (dados === null) {
      return PONTUACAO_INICIAL;
    }

    const pontuacao = JSON.parse(dados);

    if (
      typeof pontuacao.jogador === 'number' &&
      typeof pontuacao.computador === 'number'
    ) {
      return pontuacao;
    }
  } catch {
    // Se os dados estiverem inválidos, retorna a pontuação inicial.
  }

  return PONTUACAO_INICIAL;
}
