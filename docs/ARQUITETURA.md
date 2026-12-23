# Visão técnica do protótipo

## Estrutura
A implementação desta branch está concentrada em `index.html`, que reúne estrutura da interface, estilos e lógica JavaScript.

## Componentes identificados
- Estado e regras da partida com chess.js.
- Tabuleiro renderizado dinamicamente e peças SVG.
- Entrada por voz com SpeechRecognition / webkitSpeechRecognition e idioma `pt-BR`.
- Normalização de expressões em português e correspondência com lances legais.
- Confirmação/cancelamento e seleção entre opções quando há ambiguidade.
- Modos contínuo, seletivo e confirmação sempre.
- Tentativa de uso do Stockfish em Web Worker, com fallback aleatório em situações de falha ou timeout.
- Níveis temáticos e progresso de campeonato armazenado no navegador.
- Simulador manual, exemplos de comandos, testes internos e registro local.

## Pontos de atenção
- O suporte ao reconhecimento de fala varia entre navegadores e plataformas.
- O fallback aleatório não equivale a um motor de xadrez.
- A função identificada como TTS ainda não realiza leitura falada completa.
- Microfone e escuta contínua precisam de testes em navegadores diferentes.
- É necessária uma licença explícita para estabelecer regras claras de reutilização e distribuição.

Este documento é uma visão geral do protótipo e não substitui testes funcionais em dispositivos reais.
