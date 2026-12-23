import type { Project } from '../../types.ts'

/**
 * Thirteen Rows — tradução fiel de `en/projects/thirteen-rows.ts`, sem
 * afirmação nova. Mesmo status (`published`) e mesmos links.
 */
export const thirteenRows: Project = {
  slug: 'thirteen-rows',
  title: 'Thirteen Rows',
  type: 'verified',
  status: 'published',
  summary:
    'Um jogo de paciência nativo para Android em Kotlin e Jetpack Compose: o Paciência Triplo, com 156 cartas, 13 colunas e 12 fundações, jogado com o celular deitado, offline, sem anúncios, com desfazer ilimitado e ranking pessoal.',
  role: 'Desenvolvedor solo',
  year: '2026',
  stack: ['Kotlin', 'Jetpack Compose', 'Android', 'Robolectric', 'Roborazzi'],
  cover: {
    src: '/images/projects/thirteen-rows.webp',
    alt: 'Mesa do Thirteen Rows num celular deitado: uma barra de couro no topo com pontos, jogadas, tempo e os botões Desfazer, Dica e Menu; abaixo, sobre o feltro verde, o monte com 65 cartas, o descarte, doze fundações vazias marcadas com A e treze colunas de 1 a 13 cartas, só a última virada para cima',
    width: 1200,
    height: 568,
    thumbSrc: '/images/projects/thirteen-rows-800.webp',
    caption:
      'Uma partida recém-distribuída no aparelho de referência, um Galaxy Note 10 deitado: 14 posições na fileira de cima e 13 colunas abaixo, tudo desenhado no código.',
  },
  sections: [
    {
      heading: 'Problema e motivação',
      paragraphs: [
        'Uma pessoa da família jogava o Paciência Triplo todo dia num site de jogos, quase sempre no celular deitado, e as propagandas do site tinham ficado cansativas. O objetivo era um app nativo que substituísse o site sem que quem joga sentisse falta de nada: mesmas regras, mesma disposição da mesa, sem anúncios, sem login e sem coleta de dados.',
        'A restrição difícil é o espaço: 14 posições na fileira de cima e 13 colunas abaixo deixam as cartas muito pequenas no celular, e quem joga tem, em geral, 40 anos ou mais. Valor e naipe legíveis e cartas fáceis de tocar vêm antes de qualquer enfeite.',
      ],
    },
    {
      heading: 'Papel e contribuições',
      items: [
        'Escrevi o motor do jogo num módulo Kotlin puro (core), sem dependência de Android: regras de cada pilha, movimento em grupo, os dois modos de virar, reciclagem do monte, dicas, detecção de jogo travado, fim automático e pontuação.',
        'Construí todas as telas em Jetpack Compose: menu inicial, diálogo de Novo Jogo, mesa com toque para mover e arrastar, menu da partida, tela de vitória, ranking, opções e como jogar.',
        'Desenhei no código as cartas, o verso, o feltro e os ícones, e gerei os efeitos sonoros com um script Python só com a biblioteca padrão, para que toda a arte seja do próprio projeto.',
        'Adicionei um ranking pessoal por modo (vira 1 e vira 3) com as 10 melhores vitórias, ordenado por uma pontuação final que junta pontos, jogadas e tempo.',
        'Escrevi 107 testes para o motor e 106 para o app, incluindo screenshots Roborazzi da mesa num celular pequeno, no Note 10 e num tablet.',
      ],
      figures: [
        {
          src: '/images/projects/thirteen-rows-menu.webp',
          alt: 'Menu inicial do Thirteen Rows: o título em versalete sobre o feltro verde emoldurado por couro costurado, um botão amarelo Continuar e três botões de contorno, Novo Jogo, Ranking e Como Jogar, com fichas de som e opções no canto',
          caption:
            'O menu inicial, no estilo de mesa de carteado: feltro verde, borda de couro costurada e linhas impressas em dourado. O Continuar só aparece quando há partida salva.',
          width: 1200,
          height: 568,
        },
        {
          src: '/images/projects/thirteen-rows-win.webp',
          alt: 'Tela de vitória do Thirteen Rows: à esquerda, um recibo creme com pontos, jogadas, tempo e a pontuação final de 52.340 sob o título “Você venceu!”; à direita, a tabela das 10 melhores do jogador com a nova vitória destacada em amarelo no 3º lugar',
          caption:
            'A tela de vitória mostra onde a pontuação final caiu entre as 10 melhores do jogador. As linhas aqui são os dados fixos do teste de screenshot.',
          width: 1200,
          height: 600,
        },
      ],
    },
    {
      heading: 'Decisões de engenharia',
      items: [
        'Kotlin e Compose com o motor num módulo próprio, em vez de Kotlin Multiplatform desde o início ou de uma engine de jogos: nativo, testável e pronto para virar KMP quando o porte para iOS começar.',
        'Estado do jogo imutável: cada jogada devolve um novo estado, e o histórico serve de pilha para o desfazer ilimitado, inclusive das viradas do monte e das cartas viradas automaticamente.',
        'Um gerador de números aleatórios próprio com Fisher–Yates em vez do da plataforma, para que o mesmo número de jogo distribua a mesma mesa no Android e, depois, no iOS. Um teste fixa a distribuição de algumas seeds.',
        'A partida inteira, com o histórico do desfazer, salva com kotlinx.serialization a cada jogada e quando o app vai para segundo plano, para que uma ligação ou um app fechado nunca percam uma partida.',
        'Números de jogo sempre sorteados, nunca digitados, e partidas reiniciadas fora do ranking, para ninguém repetir uma mesa que já conhece para subir nele.',
      ],
    },
    {
      heading: 'Desafios técnicos',
      items: [
        'Fazer colunas longas caberem numa tela de 411 dp de altura: a sobreposição se ajusta a cada coluna, apertando primeiro as cartas viradas para baixo e as viradas para cima só até uma tira que ainda mostra valor e naipe, e as colunas só rolam em último caso.',
        'Toque para mover que escolhe o melhor destino (fundação, depois coluna com cartas, depois coluna vazia para um Rei), com uma leve tremida quando não há jogada válida.',
        'Detectar o jogo travado sem interromper a partida: a verificação só roda quando o jogador pede dica e olha todas as posições de uma passada completa pelo monte.',
        'Calibrar a pontuação final com um jogador simulado que sempre segue a primeira dica, de onde saíram as jogadas de referência de cada modo; o tempo de referência ainda é uma estimativa até chegarem vitórias reais.',
      ],
    },
    {
      heading: 'Resultados e status atual',
      items: [
        'O jogo completo está jogável: os dois modos, dicas, desfazer ilimitado, fim automático, sons, opções e o ranking pessoal, com o aparelho deitado, em celulares e tablets.',
        'Versão 0.1.0, ainda fora da Play Store. O nome comercial, Thirteen Rows, foi escolhido pelas 13 colunas; a página na loja vem a seguir.',
        'A interface está só em português do Brasil, com todos os textos em strings.xml, prontos para tradução.',
        'Próximos passos: um modo com o celular em pé, um ranking global da semana e um porte para iOS que reaproveita o motor.',
      ],
    },
  ],
  links: [{ kind: 'repo', href: 'https://github.com/decoarc/MPassiencia' }],
}
