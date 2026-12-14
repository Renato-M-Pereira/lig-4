
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import TabuleiroJogo from '../components/TabuleiroJogo';

import {
  carregarPontuacao,
  salvarPontuacao,
} from '../storage/pontuacao';

import { escolherJogadaComputador } from '../logic/ia';

import {
  criarTabuleiro,
  realizarJogada,
  verificarVitoria,
  encontrarSequenciaVitoria,
  verificarEmpate,
  type Tabuleiro,
} from '../logic/tabuleiro';

type Resultado = 1 | 2 | 'empate' | null;

// Tempo de "pensamento" da CPU antes de jogar, em milissegundos.
const TEMPO_PENSAMENTO_MS = 700;

export default function GameScreen() {
  const [tabuleiro, setTabuleiro] = useState<Tabuleiro>(criarTabuleiro);
  const [resultado, setResultado] = useState<Resultado>(null);
  const [sequenciaVitoria, setSequenciaVitoria] = useState<
    [number, number][] | null
  >(null);
  const [processandoComputador, setProcessandoComputador] = useState(false);
  const [pontuacaoJogador, setPontuacaoJogador] = useState(0);
  const [pontuacaoComputador, setPontuacaoComputador] = useState(0);
  const [pontuacaoCarregada, setPontuacaoCarregada] = useState(false);

  useEffect(() => {
    async function carregarPontuacaoJogo() {
      const pontuacao = await carregarPontuacao();
      setPontuacaoJogador(pontuacao.jogador);
      setPontuacaoComputador(pontuacao.computador);
      setPontuacaoCarregada(true);
    }

    carregarPontuacaoJogo();
  }, []);

  useEffect(() => {
    async function salvarPontuacaoJogo() {
      if (!pontuacaoCarregada) {
        return;
      }

      await salvarPontuacao({
        jogador: pontuacaoJogador,
        computador: pontuacaoComputador,
      });
    }

    salvarPontuacaoJogo();
  }, [pontuacaoJogador, pontuacaoComputador, pontuacaoCarregada]);

  // Turno do computador: espera um tempo (para parecer que ele está
  // "pensando"), escolhe a jogada e aplica no tabuleiro.
  useEffect(() => {
    if (!processandoComputador) {
      return;
    }

    const timeout = setTimeout(() => {
      const colunaComputador = escolherJogadaComputador(tabuleiro);

      if (colunaComputador === null) {
        setResultado('empate');
        setProcessandoComputador(false);
        return;
      }

      const tabuleiroComputador = realizarJogada(
        tabuleiro,
        colunaComputador,
        2
      );

      if (tabuleiroComputador === null) {
        setProcessandoComputador(false);
        return;
      }

      setTabuleiro(tabuleiroComputador);
      setProcessandoComputador(false);

      if (verificarVitoria(tabuleiroComputador, 2)) {
        setResultado(2);
        setSequenciaVitoria(
          encontrarSequenciaVitoria(tabuleiroComputador, 2)
        );
        setPontuacaoComputador((anterior) => anterior + 1);
        return;
      }

      if (verificarEmpate(tabuleiroComputador)) {
        setResultado('empate');
      }
    }, TEMPO_PENSAMENTO_MS);

    return () => clearTimeout(timeout);
  }, [processandoComputador, tabuleiro]);

  function reiniciarJogo() {
    setTabuleiro(criarTabuleiro());
    setResultado(null);
    setSequenciaVitoria(null);
    setProcessandoComputador(false);
  }

  function jogar(coluna: number) {
    // Impede novas jogadas depois do fim da partida ou durante o turno da CPU.
    if (resultado !== null || processandoComputador) {
      return;
    }

    // Jogada do jogador humano (vermelho).
    const tabuleiroJogador = realizarJogada(tabuleiro, coluna, 1);

    if (tabuleiroJogador === null) {
      return;
    }

    setTabuleiro(tabuleiroJogador);

    if (verificarVitoria(tabuleiroJogador, 1)) {
      setResultado(1);
      setSequenciaVitoria(
        encontrarSequenciaVitoria(tabuleiroJogador, 1)
      );
      setPontuacaoJogador((anterior) => anterior + 1);
      return;
    }

    if (verificarEmpate(tabuleiroJogador)) {
      setResultado('empate');
      return;
    }

    // Passa a vez para o computador (a jogada acontece no useEffect acima).
    setProcessandoComputador(true);
  }

  let mensagem = 'Sua vez! Você joga com as fichas vermelhas.';
  let corBanner = styles.bannerEmpate;

  if (resultado === 1) {
    mensagem = '🏆 Você venceu!';
    corBanner = styles.bannerVitoria;
  } else if (resultado === 2) {
    mensagem = 'O computador venceu!';
    corBanner = styles.bannerDerrota;
  } else if (resultado === 'empate') {
    mensagem = 'Empate! O tabuleiro está cheio.';
  } else if (processandoComputador) {
    mensagem = 'Vez do computador...';
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>LIG 4</Text>

      <Text style={styles.subtitle}>
        Conecte quatro fichas para vencer!
      </Text>

      {resultado === null ? (
        <View style={styles.linhaMensagem}>
          {processandoComputador && (
            <ActivityIndicator size="small" color="#2563EB" />
          )}
          <Text style={styles.mensagem}>{mensagem}</Text>
        </View>
      ) : (
        <View style={[styles.bannerResultado, corBanner]}>
          <Text style={styles.textoBanner}>{mensagem}</Text>
        </View>
      )}

      <View style={styles.placar}>
        <Text style={styles.textoPlacar}>
          🔴 Você: {pontuacaoJogador}
        </Text>

        <Text style={styles.textoPlacar}>
          🔵 Computador: {pontuacaoComputador}
        </Text>
      </View>

      <TabuleiroJogo
        tabuleiro={tabuleiro}
        onSelecionarColuna={jogar}
        desabilitado={processandoComputador || resultado !== null}
        sequenciaVitoria={sequenciaVitoria}
      />

      {resultado !== null && (
        <Pressable
          style={styles.botao}
          onPress={reiniciarJogo}
        >
          <Text style={styles.textoBotao}>JOGAR NOVAMENTE</Text>
        </Pressable>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 15,
  },
  linhaMensagem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
    minHeight: 40,
  },
  mensagem: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E3A8A',
    textAlign: 'center',
  },
  bannerResultado: {
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  bannerVitoria: {
    backgroundColor: '#16A34A',
  },
  bannerDerrota: {
    backgroundColor: '#DC2626',
  },
  bannerEmpate: {
    backgroundColor: '#6B7280',
  },
  textoBanner: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
   botao: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 25,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  placar: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: '100%',
  marginBottom: 20,
  },
  textoPlacar: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
  },
});
