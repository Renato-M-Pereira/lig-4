
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';
import GameScreen from './src/screens/GameScreen';

export default function App() {
  const [telaAtual, setTelaAtual] = useState<'home' | 'game'>('home');

  // Sempre que o app voltar do segundo plano (botão home, outra tela etc.),
  // retorna para a tela inicial.
  useEffect(() => {
    let estadoAnterior = AppState.currentState;

    const assinatura = AppState.addEventListener('change', (estado) => {
      if (estadoAnterior === 'background' && estado === 'active') {
        setTelaAtual('home');
      }
      estadoAnterior = estado;
    });

    return () => assinatura.remove();
  }, []);

  return (
    <SafeAreaProvider>
      {telaAtual === 'home' ? (
        <HomeScreen onJogar={() => setTelaAtual('game')} />
      ) : (
        <GameScreen />
      )}
    </SafeAreaProvider>
  );
}
