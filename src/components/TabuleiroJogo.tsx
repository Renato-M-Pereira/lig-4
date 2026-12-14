
import { Pressable, StyleSheet, View } from 'react-native';

import { Tabuleiro } from '../logic/tabuleiro';

type Props = {
  tabuleiro: Tabuleiro;
  onSelecionarColuna: (coluna: number) => void;
  desabilitado?: boolean;
  sequenciaVitoria?: [number, number][] | null;
};

export default function TabuleiroJogo({
  tabuleiro,
  onSelecionarColuna,
  desabilitado = false,
  sequenciaVitoria = null,
}: Props) {
  return (
    <View style={[styles.tabuleiro, desabilitado && styles.tabuleiroDesabilitado]}>
      {tabuleiro.map((linha, indiceLinha) => (
        <View key={indiceLinha} style={styles.linha}>
          {linha.map((celula, indiceColuna) => {
            const ehVencedora = sequenciaVitoria?.some(
              ([l, c]) => l === indiceLinha && c === indiceColuna
            );

            return (
              <Pressable
                key={indiceColuna}
                style={styles.celula}
                disabled={desabilitado}
                onPress={() => onSelecionarColuna(indiceColuna)}
              >
                <View
                  style={[
                    styles.ficha,
                    celula === 1 && styles.fichaVermelha,
                    celula === 2 && styles.fichaAzul,
                    ehVencedora && styles.fichaVencedora,
                  ]}
                />
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabuleiro: {
    backgroundColor: '#2563EB',
    padding: 6,
    borderRadius: 12,
    width: '100%',
  },
  tabuleiroDesabilitado: {
    opacity: 0.6,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  celula: {
    flex: 1,
    aspectRatio: 1,
    padding: 3,
  },
  ficha: {
    flex: 1,
    borderRadius: 100,
    backgroundColor: '#FFFFFF',
  },
  fichaVermelha: {
    backgroundColor: '#EF4444',
  },
  fichaAzul: {
    backgroundColor: '#1D4ED8',
  },
  fichaVencedora: {
    borderWidth: 3,
    borderColor: '#FACC15',
  },
});
