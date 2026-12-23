# Guia de comandos de voz

Este guia descreve exemplos identificados na implementação atual. O reconhecimento depende do navegador e pode interpretar frases de maneiras diferentes.

## Menu
- **“jogar livre”**: inicia uma partida livre.
- **“safári”** ou **“campeonato”**: abre a seleção de níveis.
- **“um”** até **“cinco”**: escolhe o nível.
- **“continuar”**: retoma campeonato salvo, quando disponível.

## Exemplos de lances
- **“peão para e4”**
- **“cavalo f3”**
- **“e2 para e4”**
- **“roque pequeno”**
- **“roque grande”**

A jogada precisa ser legal na posição atual. Se houver ambiguidade, informe peça e casas de origem e destino.

## Confirmação e correção
- **“confirmar”** ou **“sim”**: confirma lance pendente.
- **“cancelar”** ou **“não”**: cancela uma confirmação.
- Para escolher entre opções numeradas, diga **“um”**, **“dois”**, **“três”** ou **“quatro”**.

## Controles
- **“menu”**: retorna ao menu.
- **“nova partida”** ou **“reiniciar”**: solicita nova partida.
- **“desfazer”** ou **“voltar lance”**: desfaz um lance.
- **“repetir”**: solicita repetição do último lance pelo recurso de áudio disponível.
- **“parar”** ou **“pausar”**: interrompe a escuta.
- **“jogar de brancas”** ou **“jogar de pretas”**: escolhe a cor e reinicia.
- **“modo blitz”**, **“modo rápidas”** ou **“modo clássicas”**: altera modo de confirmação/tempo.
- **“baixar registro”**: baixa o registro local.

## Testar sem falar
Use a área de teste manual/simulador de voz para digitar comandos.

## Observações
As casas usam letras **a–h** e números **1–8**. O suporte ao reconhecimento varia entre navegadores. O recurso identificado como TTS ainda emite um sinal sonoro simples; síntese de fala completa precisa ser desenvolvida.
