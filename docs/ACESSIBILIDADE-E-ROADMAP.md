# Acessibilidade e roteiro de evolução

## Por que este projeto existe
O Safari Chess nasceu de uma experiência pessoal. **Marcelo Melquíades Vieira**, cadeirante e tetraplégico, gosta de xadrez e começou o projeto para buscar uma forma de jogar utilizando somente a voz, reduzindo a dependência de movimentos manuais.

A intenção é transformar essa busca em um projeto colaborativo, aberto a sugestões e testes de pessoas com diferentes experiências.

## Princípios
- Usar comandos claros e previsíveis.
- Permitir confirmar ou cancelar ações quando aplicável.
- Reduzir a dependência de gestos precisos.
- Testar com pessoas reais e dispositivos variados.
- Documentar limitações sem prometer compatibilidade universal.

## Estado atual
O protótipo possui reconhecimento de fala `pt-BR`, controles por voz e confirmação/cancelamento de jogadas. Depende do suporte do navegador à Web Speech API e da permissão do microfone. A interface ainda possui elementos visuais e controles por toque; portanto, não deve ser apresentada como totalmente operável sem visão ou sem interação manual.

## Possível evolução: xadrez para pessoas cegas
Uma evolução interessante seria criar um modo para pessoas cegas ou com baixa visão. **Essa ideia é futura e ainda não está implementada.**

Possíveis recursos a pesquisar:
1. Leitura falada da posição das peças e casas.
2. Descrição de lances e capturas por áudio.
3. Consulta por voz de casas, linhas, colunas e peças.
4. Navegação sem depender do tabuleiro visual.
5. Confirmação auditiva da origem, destino e peça movida.
6. Compatibilidade com leitores de tela.
7. Testes com pessoas cegas e com baixa visão desde o início.

Esses recursos precisam ser desenhados e validados com as próprias pessoas que irão utilizá-los.

## Roteiro sugerido
- [ ] Testar em navegadores e dispositivos diferentes.
- [ ] Melhorar o reconhecimento de frases e variantes regionais.
- [ ] Implementar síntese de fala real.
- [ ] Revisar teclado, foco, contraste e leitores de tela.
- [ ] Tornar o estado do motor de xadrez mais claro.
- [ ] Pesquisar e prototipar um modo para pessoas cegas.
- [ ] Convidar pessoas com diferentes necessidades para testes.

Este roteiro reúne possibilidades, não promessas de prazo ou recursos já disponíveis.
