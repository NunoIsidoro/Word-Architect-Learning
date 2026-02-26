# Word Architect Learning

Projeto de aprendizagem com React Native + Expo para construir um **circle game de palavras**.

O objetivo é praticar fundamentos de frontend/mobile enquanto implementas uma mecânica onde o jogador:

1. vê letras dispostas num círculo;
2. arrasta o dedo para ligar letras;
3. forma palavras válidas;
4. acompanha progresso numa lista de palavras possíveis.

## Objetivo do projeto

Este repositório foi criado para aprender, de forma prática:

- React e React Native (componentes, state, hooks, layout);
- TypeScript com tipagem estrita;
- interação por toque/gestos;
- desenho com `@shopify/react-native-skia`;
- organização de código por responsabilidade (UI, lógica, geometria, tipos).

## Estado atual

Atualmente o projeto já tem:

- wheel de letras com desenho de path;
- feedback háptico ao selecionar letras;
- palavra atual em tempo real;
- validação simples de palavra alvo (`chameleon`);
- ecrã com lista de palavras possíveis para as letras de `CHAMELEON`;
- marcação de palavras encontradas quando o gesto termina.

## Estrutura principal

```text
app/
  _layout.tsx                # layout raiz (expo-router + gesture root)
  index.tsx                  # ecrã principal

src/components/
  DrawLetters.tsx            # componente visual do wheel + integração
  drawLetters/
    constants.ts             # defaults (cores/letras)
    geometry.ts              # cálculo de posições e proximidade
    types.ts                 # tipos compartilhados
    useLetterDrawing.ts      # hook de gesto/desenho/palavra
  drawWords/
    drawWordsInList.tsx      # ecrã que junta wheel + lista de palavras
```

## Como correr

Pré-requisitos:

- Node.js instalado
- npm

Instalação e arranque:

```bash
npm install
npx expo start
```

Scripts úteis:

```bash
npm run android
npm run ios
npm run web
npm run lint
npx tsc --noEmit
```

## Fluxo de aprendizagem recomendado

1. Ler `DrawLetters.tsx` para entender a composição da UI.
2. Ler `useLetterDrawing.ts` para perceber state + eventos de toque.
3. Ler `geometry.ts` para a lógica matemática do círculo.
4. Ler `drawWordsInList.tsx` para integração entre componentes.
5. Adicionar novas regras de jogo (pontuação, tentativas, níveis).

## Próximos passos sugeridos

- pontuação por palavra (e bónus por comprimento);
- dicionário de palavras externo (ficheiro JSON);
- níveis com conjuntos de letras diferentes;
- animações de sucesso/erro;
- testes unitários para `geometry.ts` e validação de palavras.

## Nota

Este é um projeto de estudo. O foco é clareza e evolução incremental do código, não “produção” imediata.
