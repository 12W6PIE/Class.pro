import type {
  RetrievalChartPoint,
  RetrievalStrategy,
  StrategyId,
} from '../types/benchmark';

export const RETRIEVAL_STRATEGIES: Record<StrategyId, RetrievalStrategy> = {
  fixed: {
    id: 'fixed',
    name: 'Fixed-Window Dense Search',
    subtitle: '512-token sliding baseline (128-token overlap), bge-base-en-v1.5',
    badge: 'Baseline',
    metrics: {
      recall5: 0.612,
      mrr: 0.485,
      ndcg10: 0.534,
      contextInflation: '+0.0%',
      headerStripRate: '31.4%',
      evidenceDropShare: '81.2%',
    },
    description:
      'Naive character/token windowing severs Markdown table column headers and splits multi-line Python AST blocks mid-scope, causing severe header disassociation.',
    chunkPreview: {
      status: 'FRAGMENTED',
      alert:
        'HEADER DISASSOCIATION DETECTED: Table header row "| Operator | Precedence | Associativity |" stripped at token boundary 512. Gold span containment = 41.2% (< 80% threshold).',
      rawChunk: `| ** | 1 | Right-to-left | Exponentiation (e.g., 2 ** 3 ** 2 == 512) |
| +x, -x, ~x | 2 | Right-to-left | Unary plus, minus, bitwise NOT |
| *, /, //, % | 3 | Left-to-right | Multiplication, true div, floor div, modulo |

# Note: Chained exponentiation evaluates right-to-left unlike arithmetic operators.
def evaluate_power_tower(base, exp1, exp2):
    # Truncated mid-function at token 512...`,
      goldSpan: '| ** | 1 | Right-to-left | Exponentiation (e.g., 2 ** 3 ** 2 == 512) |',
      spanCoverage: 41.2,
      chunkContainment: 48.0,
      passesStrictMatch: false,
    },
  },
  structure: {
    id: 'structure',
    name: 'Structure-Aware Dense Search',
    subtitle: 'Markdown discourse breaks + Tree-sitter AST linearized S-expressions',
    badge: '+0.181 nDCG@10',
    metrics: {
      recall5: 0.782,
      mrr: 0.684,
      ndcg10: 0.715,
      contextInflation: '+6.1% Combined (+4.2% MD / +8.6% AST)',
      headerStripRate: '2.1%',
      evidenceDropShare: '14.5%',
    },
    description:
      'Injects parent section headers into every Markdown table slice and wraps Python functions in Tree-sitter AST linearized structural prefixes.',
    chunkPreview: {
      status: 'PRESERVED',
      alert:
        'STRUCTURAL INTEGRITY VERIFIED: Parent Markdown table header and Tree-sitter AST scope [Module > FunctionDef: evaluate_power_tower] preserved.',
      rawChunk: `[SECTION: Ch. 2.5 Operator Precedence > Table 2.4 Python Precedence]
| Operator | Precedence | Associativity | Description & OpenStax Example |
| :--- | :--- | :--- | :--- |
| ** | 1 | Right-to-left | Exponentiation (e.g., 2 ** 3 ** 2 == 512) |
| +x, -x, ~x | 2 | Right-to-left | Unary plus, minus, bitwise NOT |
| *, /, //, % | 3 | Left-to-right | Multiplication, true div, floor div, modulo |

[AST_CONTEXT: (function_definition name: (identifier "evaluate_power_tower") parameters: (parameters (identifier "base") (identifier "exp1") (identifier "exp2")))]
def evaluate_power_tower(base, exp1, exp2):
    return base ** (exp1 ** exp2)`,
      goldSpan: '| ** | 1 | Right-to-left | Exponentiation (e.g., 2 ** 3 ** 2 == 512) |',
      spanCoverage: 100.0,
      chunkContainment: 94.6,
      passesStrictMatch: true,
    },
  },
  hybrid: {
    id: 'hybrid',
    name: 'Hybrid BM25 + Dense + Cross-Encoder',
    subtitle: 'RRF Fusion (k=60) + bge-reranker-large (top-25 -> top-5)',
    badge: 'Optimal (+0.258 nDCG@10)',
    metrics: {
      recall5: 0.865,
      mrr: 0.768,
      ndcg10: 0.792,
      contextInflation: '+6.1% Combined',
      headerStripRate: '0.8%',
      evidenceDropShare: '6.3%',
    },
    description:
      'Eliminates first-stage dense routing collapse (-0.033 nDCG@10 drop on exact syntax identifiers) via lexical BM25 fusion and cross-encoder pairwise scoring.',
    chunkPreview: {
      status: 'VERIFIED_TOP_1',
      alert:
        'CROSS-ENCODER RERANKED (Logit: +6.84): Exact lexical match on "**" operator + AST FunctionDef signature ranked #1 with 100% gold span coverage.',
      rawChunk: `[RERANK_SCORE: 0.994 | BM25_RANK: 1 | DENSE_RANK: 2]
[SECTION: Ch. 2.5 Operator Precedence > Table 2.4 Python Precedence]
| Operator | Precedence | Associativity | Description & OpenStax Example |
| :--- | :--- | :--- | :--- |
| ** | 1 | Right-to-left | Exponentiation (e.g., 2 ** 3 ** 2 == 512) |
| +x, -x, ~x | 2 | Right-to-left | Unary plus, minus, bitwise NOT |

[AST_CONTEXT: (function_definition name: (identifier "evaluate_power_tower"))]
def evaluate_power_tower(base, exp1, exp2):
    """Demonstrates right-associative exponentiation per OpenStax Ch. 2.5."""
    return base ** (exp1 ** exp2)`,
      goldSpan: '| ** | 1 | Right-to-left | Exponentiation (e.g., 2 ** 3 ** 2 == 512) |',
      spanCoverage: 100.0,
      chunkContainment: 98.2,
      passesStrictMatch: true,
    },
  },
};

export const RETRIEVAL_CHART_DATA: RetrievalChartPoint[] = [
  {
    metric: 'Recall@5',
    'Fixed-Window (512t)': 0.612,
    'Structure-Aware (MD+AST)': 0.782,
    'Hybrid + Reranker': 0.865,
  },
  {
    metric: 'MRR',
    'Fixed-Window (512t)': 0.485,
    'Structure-Aware (MD+AST)': 0.684,
    'Hybrid + Reranker': 0.768,
  },
  {
    metric: 'nDCG@10',
    'Fixed-Window (512t)': 0.534,
    'Structure-Aware (MD+AST)': 0.715,
    'Hybrid + Reranker': 0.792,
  },
];