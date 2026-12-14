# Lig-4

Lig-4 é um jogo mobile desenvolvido com Expo e React Native. O jogador controla as fichas vermelhas, começa a partida e enfrenta o computador, que usa busca minimax com poda alfa-beta para escolher suas jogadas.

## Funcionalidades

- Tabuleiro 6 x 7 com jogadas por toque
- Inteligência artificial com detecção de vitória, bloqueio e busca minimax
- Detecção de vitória horizontal, vertical e diagonal
- Destaque das quatro fichas vencedoras
- Detecção de empate
- Placar persistido localmente no dispositivo
- Tela inicial com instruções
- Reinício de partida
- Retorno automático à tela inicial ao reabrir o aplicativo

## Tecnologias

- Expo SDK 58
- React 19
- React Native 0.88
- TypeScript 6
- AsyncStorage
- React Native Safe Area Context
- ESLint 9

## Pré-requisitos

- Node.js
- pnpm
- Expo Go ou Android Studio/iOS Simulator para executar o aplicativo

Na primeira instalação, habilite o projeto como gerenciador pnpm:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

## Instalação

Na pasta do projeto:

```bash
pnpm install
```

## Executando o projeto

Inicie o servidor de desenvolvimento:

```bash
pnpm start
```

Depois, use uma das opções exibidas pelo Expo:

- Leia o QR Code com o Expo Go
- Pressione `a` para abrir no Android Emulator
- Pressione `i` para abrir no iOS Simulator
- Pressione `w` para abrir no navegador

Também é possível iniciar diretamente em uma plataforma:

```bash
pnpm android
pnpm ios
pnpm web
```

## Como jogar

1. O jogador começa com as fichas vermelhas.
2. Toque em uma coluna para soltar uma ficha na primeira posição livre.
3. O computador joga em seguida com as fichas azuis.
4. Conecte quatro fichas na horizontal, vertical ou diagonal para vencer.
5. Ao finalizar uma partida, use **JOGAR NOVAMENTE** para reiniciar o tabuleiro.

Vitórias e empates são registrados no placar. O placar é mantido entre sessões por meio do AsyncStorage.

## Estrutura do projeto

```text
lig-4/
├── App.tsx                     # Navegação entre tela inicial e partida
├── index.ts                    # Registro do aplicativo Expo
├── src/
│   ├── components/
│   │   └── TabuleiroJogo.tsx   # Interface visual do tabuleiro
│   ├── logic/
│   │   ├── ia.ts               # Decisão de jogadas da inteligência artificial
│   │   └── tabuleiro.ts        # Regras e operações do tabuleiro
│   ├── screens/
│   │   ├── GameScreen.tsx      # Fluxo e estado da partida
│   │   └── HomeScreen.tsx      # Tela inicial e instruções
│   └── storage/
│       └── pontuacao.ts        # Persistência do placar
├── assets/                     # Ícones e imagens do aplicativo
├── app.json                    # Configuração Expo
├── package.json                # Dependências e scripts
└── pnpm-lock.yaml              # Dependências fixadas pelo pnpm
```

## Comandos disponíveis

| Comando | Descrição |
|---|---|
| `pnpm start` | Inicia o Expo |
| `pnpm android` | Abre o aplicativo no Android |
| `pnpm ios` | Abre o aplicativo no iOS |
| `pnpm web` | Abre o aplicativo no navegador |
| `pnpm lint` | Executa o ESLint |
| `pnpm exec tsc --noEmit` | Executa a verificação de tipos |

Antes de entregar uma alteração, execute:

```bash
pnpm lint
pnpm exec tsc --noEmit
```

## Licença

Consulte o arquivo [LICENSE](LICENSE) para os termos de licença presentes no projeto.
