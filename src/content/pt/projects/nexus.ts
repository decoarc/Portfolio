import type { Project } from '../../types.ts'

/**
 * Nexus — tradução fiel de `en/projects/nexus.ts`, sem afirmação nova. Mesmo
 * status (`published`) e mesmos links.
 */
export const nexus: Project = {
  slug: 'nexus',
  title: 'Nexus',
  type: 'verified',
  status: 'published',
  summary:
    'Uma plataforma de inteligência transacional em Python e MySQL: ledger de partidas dobradas correto sob concorrência, regras de detecção de fraude escritas em SQL e medidas contra casos plantados, uma fila de jobs no próprio banco e uma camada analítica opcional no BigQuery Graph.',
  role: 'Desenvolvedor solo',
  year: '2026',
  stack: ['Python', 'MySQL', 'FastAPI', 'SQLAlchemy', 'BigQuery', 'Docker'],
  cover: {
    src: '/images/projects/nexus.webp',
    alt: 'Detalhe de um alerta circular_transfer no dashboard do Nexus: o selo diz “fraude plantada: anel (membro)”, a evidência traz o caminho de cinco contas com o valor e a data de cada transferência, e o grafo da vizinhança desenha o anel em vermelho entre as outras ligações das contas',
    width: 1200,
    height: 934,
    thumbSrc: '/images/projects/nexus-800.webp',
    caption:
      'Um alerta de anel: o dinheiro sai de uma conta e volta para ela passando por outras quatro em menos de 72 horas. O selo confirma o caso no gabarito do gerador.',
  },
  sections: [
    {
      heading: 'Problema e motivação',
      paragraphs: [
        'Mover dinheiro entre contas parece simples até duas requisições baterem no mesmo saldo ao mesmo tempo, um cliente repetir um pedido que já passou ou um deadlock interromper a transação no meio. Em cima disso vem um segundo problema: achar padrões suspeitos, como dinheiro que sai e volta à mesma conta, nesses mesmos dados.',
        'O Nexus trata os dois problemas sobre dados sintéticos de um gerador determinístico, que também planta cenários suspeitos e guarda o gabarito. Com isso, toda afirmação do projeto, sobre correção, detecção ou desempenho, vem com um teste, uma medição ou um número.',
      ],
    },
    {
      heading: 'Papel e contribuições',
      items: [
        'Construí a API de transferências em FastAPI: ledger de partidas dobradas, idempotência atômica pelo header Idempotency-Key e paginação por keyset no extrato e nas transferências.',
        'Escrevi o gerador de dados sintéticos, com quatro perfis de 200 a 300 000 clientes (até ~10,4M de transferências) e cinco cenários plantados: anéis de transferência, smurfing, rajadas, dispositivo compartilhado e telefone compartilhado.',
        'Escrevi cinco regras de risco em SQL (window functions, CTE recursiva e self-joins), orquestradas em Python, com evidências gravadas por alerta e um relatório de precisão e recall contra os casos plantados.',
        'Montei uma fila de jobs no próprio MySQL com SKIP LOCKED, backoff, recuperação de órfãos e encerramento gracioso, e uma sincronização incremental com o BigQuery por marca d’água, Parquet e MERGE.',
        'Construí um dashboard de tela única que lista os alertas, mostra as evidências e desenha o grafo da vizinhança da conta, com um selo que compara cada alerta ao gabarito do gerador.',
      ],
      figures: [
        {
          src: '/images/projects/nexus-detail.webp',
          alt: 'Detalhe de um alerta shared_device no dashboard do Nexus: o selo diz “falso positivo: família no mesmo endereço”, a evidência aponta o dispositivo #191 compartilhado por três clientes e o grafo liga as três contas ao dispositivo por linhas tracejadas vermelhas',
          caption:
            'Um alerta de dispositivo compartilhado que o gabarito marca como falso positivo: uma família no mesmo endereço. Os alertas de compartilhamento são datados pelo vínculo do dispositivo, que pode ser anterior às transferências de janeiro de 2026.',
          width: 1200,
          height: 836,
        },
      ],
    },
    {
      heading: 'Decisões de engenharia',
      items: [
        'O MySQL é a única fonte da verdade; o BigQuery é derivado, opcional e pode ser reconstruído, então docker compose up sobe o núcleo inteiro sem credenciais de nuvem.',
        'Dinheiro em centavos inteiros (BIGINT) e ledger de partidas dobradas com saldo materializado, em READ COMMITTED, travando as duas contas com FOR UPDATE em ordem crescente de id.',
        'Fila de jobs no MySQL com SKIP LOCKED em vez de Celery e Redis: um serviço a menos, e jobs idempotentes sob entrega pelo menos uma vez.',
        'Manter as foreign keys em vez de particionar por data, depois do benchmark: a partição venceu na soma do mês e no descarte, mas empatou no caminho transacional.',
        'Dados pessoais que ligam clientes (telefone, e-mail, endereço) guardados como HMAC-SHA256 com pepper, nunca em texto puro.',
        'Cada decisão registrada num ADR, dez ao todo, inclusive aquelas em que o número contrariou a intuição.',
      ],
    },
    {
      heading: 'Desafios técnicos',
      items: [
        'Provar a correção sob concorrência contra MySQL real: 50 transferências simultâneas da mesma conta efetivam exatamente as que cabem no saldo, sequências aleatórias (Hypothesis) preservam os invariantes do ledger e um deadlock real é absorvido pelo retry.',
        'Achar anéis de dinheiro de 3 a 6 contas em 72 horas com uma CTE recursiva que carrega o caminho e poda pela ordem no tempo.',
        'Comparar as mesmas quatro perguntas de grafo em CTE recursiva e em GQL no BigQuery: mesmos conjuntos nas 58 células em que as duas terminaram, sem uma base que vença sempre. A regra fica no MySQL, que acha anéis de profundidade 6 em 10,6 s contra mais de 120 s.',
        'Medir antes de afirmar: benchmarks versionados com EXPLAIN ANALYZE sobre 1M e 10M de transferências, de índices, paginação, carga em massa, concorrência e particionamento.',
      ],
    },
    {
      heading: 'Resultados e status atual',
      items: [
        'As regras de transferência chegam a 100% de precisão e recall contra os cenários plantados, e o próprio relatório explica por que isso diz mais sobre o ruído sintético do que sobre produção. As regras de compartilhamento ficam em 32–38% de precisão com 100% de recall, porque famílias de verdade dividem endereço e dispositivo.',
        'Na profundidade de 5 milhões de linhas, a paginação por keyset responde em 1,2 ms contra 461 ms do OFFSET; o ledger satura em ~215 transferências por segundo, com zero deadlocks, sobre 10M de transferências.',
        'A fase de sincronização inteira, testes incluídos, cobrou 1,5 GiB no BigQuery, 0,15% da camada gratuita.',
        'Roda localmente com Docker e uv; não está publicado. O README e o docs/results do repositório trazem todos os benchmarks, relatórios e ADRs.',
      ],
    },
  ],
  links: [
    {
      kind: 'repo',
      href: 'https://github.com/decoarc/Nexus-Transaction-Intelligence-Platform',
    },
  ],
}
