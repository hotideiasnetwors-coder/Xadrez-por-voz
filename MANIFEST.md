# MANIFEST — Rei Falante (Xadrez por Voz)

Quem é dono de cada parte. Cada entrega só pode alterar as partes da IA dona.

## Donos

- **DeepSeek (motores e lances):** resposta do computador (Stockfish e níveis), jogada do bot, lance aleatório de segurança, finalização de lance do jogador, fim de partida.
- **ChatGPT (voz PT-BR):** reconhecimento de voz, normalização do texto, interpretação de lances falados, fala (TTS), comandos por voz, confirmação e abandono por voz.
- **Gemini (visual):** peças em SVG, tema escuro, cores, avisos visuais e feedback.
- **Claude (telas e consolidação):** telas (menu, Safári, resultado, erros), relógio e tempo, pontuação de estrelas, pop-up de abandono, revisor de partida, registro, testes automatizados e este arquivo.
- **Kimi (missões e diário):** missões históricas (ainda não iniciadas) e organização do DIARIO.txt.

## Testes

- Botão "▶ Rodar todos os testes" na área de depuração.
- Cada resultado é anotado no registro baixável.
- O teste de escopo confere que toda função do jogo tem uma IA dona listada na tabela `DONOS` dentro do `index.html`.
- Comparação de diferenças entre duas entregas é feita na revisão do diário.

## Regras fixas

- `<script src="../selo.js"></script>` antes de `</body>`.
- Chave do localStorage sempre com `location.pathname`.
- Nunca pedir ou publicar senha/chave do Lichess.
- Sem comentários explicativos no código.
