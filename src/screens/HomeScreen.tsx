
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  onJogar: () => void;
};

export default function HomeScreen({ onJogar }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        LIG <Text style={styles.titleDestaque}>4</Text>
      </Text>

      <Text style={styles.subtitle}>
        Conecte quatro fichas para vencer!
      </Text>

      <View style={styles.cartaoInstrucoes}>
        <Text style={styles.instrucao}>
          🔴 Você joga primeiro, com as fichas vermelhas
        </Text>
        <Text style={styles.instrucao}>
          🔵 O computador responde com as fichas azuis
        </Text>
        <Text style={styles.instrucao}>
          👆 Toque em uma coluna para soltar sua ficha
        </Text>
        <Text style={styles.instrucao}>
          🎯 Alinhe 4 fichas na horizontal, vertical ou diagonal
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.botao,
          pressed && styles.botaoPressionado,
        ]}
        onPress={onJogar}
      >
        <Text style={styles.textoBotao}>JOGAR</Text>
      </Pressable>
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
    fontSize: 56,
    fontWeight: 'bold',
    color: '#1E3A8A',
    letterSpacing: 2,
  },
  titleDestaque: {
    color: '#EF4444',
  },
  subtitle: {
    fontSize: 16,
    color: '#4B5563',
    marginTop: 10,
    marginBottom: 30,
  },
  cartaoInstrucoes: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 24,
    marginBottom: 35,
    width: '100%',
    maxWidth: 340,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  instrucao: {
    fontSize: 15,
    color: '#374151',
    marginVertical: 5,
  },
  botao: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 14,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  botaoPressionado: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
