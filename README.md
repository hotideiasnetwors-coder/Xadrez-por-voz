# 🦁 Rei Falante — Xadrez por Voz

> **💡 Busco ideias e testes práticos — você não precisa saber programar!**  
> **Sua voz faz a jogada!** Projeto aberto de xadrez acessível para jogar 100% pelo celular usando comandos de voz em português brasileiro.
>
> ▶️ **[Jogar Agora](https://hotideiasnetwors-coder.github.io/Xadrez-por-voz/)** · ♿ **[Acessibilidade](#acessibilidade)**

---

## 💡 Como Você Pode Ajudar (Não Precisa Saber Programar!)

**O que este projeto mais precisa agora são IDEIAS e TESTES práticos.**

Você não precisa escrever uma única linha de código para fazer a diferença. Se você gosta de xadrez, acessibilidade ou tecnologia, sua opinião vale muito:
* 🧠 **Sugira ideias de modos de jogo e treino** (como desafios de partidas famosas, modos de estudo ou missões).
* 🎙️ **Teste no seu celular** e conte quais comandos de voz funcionaram bem ou falharam com o seu sotaque.
* 🎨 **Dê palpites no visual e na facilidade de uso** (botões, cores, sons e leitura falada).

👉 **[Clique aqui para deixar sua ideia ou relato na aba Issues](https://github.com/hotideiasnetwors-coder/Xadrez-por-voz/issues)**

---

## 📖 A História por Trás do Projeto

O **Rei Falante** nasceu de uma necessidade real. Seu criador, **Marcelo Melquíades Vieira**, é cadeirante e tetraplégico, apaixonado por xadrez, e buscava uma forma de continuar jogando e treinando utilizando apenas a voz no celular, sem depender de movimentos manuais ou de um computador.

O que começou como uma solução pessoal cresceu para se tornar uma ferramenta aberta para ajudar outras pessoas com mobilidade reduzida, baixa visão ou que simplesmente queiram treinar lances falados para torneios.

---

## 🎮 Experimente Agora no Celular

* ▶️ **[Jogar Agora (Versão Principal)](https://hotideiasnetwors-coder.github.io/Xadrez-por-voz/)**

Cada inteligência artificial mantém sua própria pasta para compararmos as melhores soluções de voz, visual e desafios:

* 🤖 **Claude** *(Arquitetura e Consolidação)* — [Abrir pasta](./claude/)
* 💬 **ChatGPT** *(Reconhecimento de Voz PT-BR)* — [Abrir pasta](./chatgpt/)
* ✨ **Gemini** *(Design Visual e Acessibilidade)* — [Abrir pasta](./gemini/)
* ♟️ **DeepSeek** *(Regras, Motores e Pontuação de Lances)* — [Abrir pasta](./deepseek/)
* 📚 **Kimi** *(Missões Históricas de Livros e Diário)* — [Abrir pasta](./kimi/)

### Como jogar em 3 passos
1. Abra o jogo no navegador do celular e permita o uso do **microfone**.
2. Toque para ativar a escuta e diga o lance em português:
   * **Peões:** diga apenas a casa (ex.: *"e4"*, *"d5"*).
   * **Outras peças:** diga o nome da peça e a casa (ex.: *"cavalo f3"*, *"bispo c4"*, *"roque pequeno"*).
3. Quando o jogo pedir confirmação, diga **"confirmar"** ou **"cancelar"**.

---

<a id="acessibilidade"></a>
## ♿ Acessibilidade e Feedback

Este projeto prioriza **acessibilidade** para uso por voz no celular, reduzindo a necessidade de toques precisos no tabuleiro ou uso de teclado/mouse.

* 🎙️ **Modos de confirmação:** contínuo, seletivo ou confirmação sempre, para evitar lances acidentais.
* 🔊 **Foco em baixa visão e mobilidade reduzida:** evolução planejada para narração completa do tabuleiro e dos lances.
* 📝 **Diagnóstico de voz:** contador e histórico detalhado dos erros de reconhecimento para ajudar a ajustar o `pt-BR`.

---

## 🚀 O Que o Jogo Já Faz e Para Onde Vamos

### Já funciona no protótipo
* Tabuleiro escuro moderno, limpo e adaptado para a tela do celular.
* Reconhecimento de voz em `pt-BR` com modos contínuo, seletivo ou confirmação sempre.
* Partidas contra o computador (Stockfish) e campeonato **Safári do Xadrez** (Capivara, Pangaré, Raposa, Pantera e Leão).
* Contador e histórico detalhado dos erros de voz para diagnóstico.

### Próximas ideias em desenvolvimento
* **Missões de Livros Clássicos:** Adivinhar lances críticos de partidas históricas (como *Minhas 60 Melhores Partidas*, de Bobby Fischer) com avaliação de qualidade (*Ótimo*, *Brilhante !!*).
* **Modo 100% Áudio:** Narração completa do tabuleiro e dos lances para pessoas cegas ou com baixa visão.
* **Integração com Lichess:** Jogar partidas online respeitando as regras de jogo limpo.

---

## 🛠️ Como Funciona a Colaboração entre IAs

Este repositório usa um formato experimental onde as 5 IAs trabalham de forma colaborativa, cada uma focada em sua especialidade e registrando tudo no `DIARIO.txt`.  
Consulte o arquivo `regras-competicao.txt` e o `SYSTEM-PROMPTS-IAS.md` na raiz do projeto para acompanhar os bastidores.

---

## 🔒 Segurança e Licença

* **Segurança:** Nunca publique senhas, tokens ou chaves da sua conta do Lichess neste repositório.
* **Licença:** Projeto experimental aberto à comunidade. Consulte o criador antes de redistribuir comercialmente.

---

**Criado por Marcelo Melquíades Vieira** — *Sua voz faz a jogada!* 🦁♟️
