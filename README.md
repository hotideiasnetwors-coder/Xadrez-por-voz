# 🦁 Safari Chess — Xadrez por Voz

**Sua voz faz a jogada!**

O Safari Chess é um projeto experimental de xadrez acessível, criado para explorar uma forma de jogar usando comandos de voz em português brasileiro.

## A origem do projeto

O projeto nasceu de uma necessidade pessoal. Seu idealizador, **Marcelo Melquíades Vieira**, é cadeirante e tetraplégico, gosta de xadrez e busca uma maneira de continuar jogando utilizando somente a voz, reduzindo a necessidade de movimentos manuais.

Uma experiência pessoal pode abrir possibilidades para muitas outras pessoas. A proposta é desenvolver uma ferramenta de xadrez mais acessível com a colaboração da comunidade.

## Objetivos

- Fazer lances por voz em português brasileiro.
- Tornar os comandos mais claros e seguros, com confirmação e cancelamento.
- Melhorar a acessibilidade por meio de testes e colaboração.
- Investigar futuramente uma experiência para pessoas cegas ou com baixa visão.

## Recursos identificados no protótipo

- Tabuleiro interativo com peças SVG.
- Reconhecimento de fala `pt-BR`, quando suportado pelo navegador.
- Interpretação de lances, capturas e roques.
- Modos contínuo, seletivo e confirmação sempre.
- Confirmação e cancelamento por voz.
- Partida contra o computador: o código tenta carregar Stockfish.js e prevê uma alternativa aleatória se o motor falhar.
- Cinco níveis temáticos, campeonato e progresso salvo localmente.
- Relógio, histórico, desfazer e reiniciar.
- Simulador de comandos digitados e ferramentas de teste.

**Atenção:** é um protótipo em evolução. O reconhecimento depende do navegador, dispositivo, conexão e permissão do microfone. A alternativa aleatória não equivale a um motor de xadrez. O recurso identificado como TTS ainda produz um sinal sonoro simples; leitura falada completa precisa ser desenvolvida e testada.

## Como experimentar

1. Abra a página em navegador compatível com reconhecimento de fala.
2. Permita o acesso ao microfone.
3. Escolha **Jogar livre** ou **Safári do Xadrez**.
4. Ative a escuta por voz.
5. Experimente **“peão para e4”**.
6. Se solicitado, diga **“confirmar”** ou **“cancelar”**.

Veja o [guia de comandos](docs/COMANDOS-DE-VOZ.md).

## Acessibilidade e futuro

Uma evolução possível é um modo para pessoas cegas ou com baixa visão, com descrição falada do tabuleiro e acompanhamento dos lances por áudio. **Esse modo ainda não está implementado.** Veja [Acessibilidade e roteiro futuro](docs/ACESSIBILIDADE-E-ROADMAP.md).

## Tecnologias

HTML, CSS, JavaScript, chess.js, Web Speech API e integração com Stockfish.js em Web Worker.

## Como colaborar

Testes, sugestões de acessibilidade, melhorias nos comandos, correções e documentação são bem-vindos. Leia [CONTRIBUTING.md](CONTRIBUTING.md) e registre sugestões na aba **Issues** do GitHub.

## Sobre o criador

**Marcelo Melquíades Vieira** é o idealizador do Safari Chess. Cadeirante e tetraplégico, apaixonado por xadrez, começou o projeto procurando uma maneira de jogar utilizando somente a voz. A iniciativa transforma uma necessidade pessoal em um projeto aberto à colaboração.

## Licença

Ainda não foi identificada uma licença de código aberto neste repositório. Até que uma licença seja escolhida e adicionada, não presuma que o código esteja liberado para reutilização, distribuição ou modificação.

---

## Como colaborar e entrar em contato

O Safari Chess é um projeto em evolução e toda contribuição é bem-vinda!

Se você deseja colaborar, sugerir melhorias, relatar problemas ou participar do desenvolvimento, entre em contato pela aba **Issues** deste repositório.

**Acesse:**
https://github.com/hotideiasnetwors-coder/Xadrez-por-voz/issues

Toda ideia que possa tornar o xadrez mais acessível será recebida com muito interesse.

**Sua voz faz a jogada!**

---

**Safari Chess — Sua voz faz a jogada!**
