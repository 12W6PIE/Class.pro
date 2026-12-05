import type { BenchmarkItem } from '../types/benchmark';

export const BENCHMARK_ITEMS: BenchmarkItem[] = [
  {
    id: 'OS-PY-042',
    category: 'Conceptual',
    chapter: 'Ch. 6.3 Mutable vs. Immutable Sequences',
    question:
      'Why does attempting to modify a character inside a Python string via index assignment raise a TypeError, and how does OpenStax recommend constructing an updated string?',
    goldEvidence:
      'Strings in Python are immutable sequences. Executing s[0] = "J" raises TypeError: \'str\' object does not support item assignment. Instead, concatenate a new slice: s = "J" + s[1:].',
    ragResponse:
      'Python strings are immutable objects, meaning their internal character sequence cannot be modified in place after creation. Attempting index assignment such as s[0] = "J" triggers a TypeError. Per OpenStax Ch. 6.3, you must construct a new string via slicing and concatenation (e.g., "J" + s[1:]).',
    closedBookHallucination:
      'Strings are immutable in Python, so index assignment raises a ValueError. You can use the built-in string.replace_at(0, "J") method to mutate the buffer directly.',
    claims: [
      {
        id: 'C1',
        text: 'Python strings are immutable objects whose character sequence cannot be modified in place.',
        label: 'ENTAILED',
        prob: 0.992,
        sourceModel: 'RAG (8B Q5_K_M)',
      },
      {
        id: 'C2',
        text: 'Attempting index assignment such as s[0] = "J" triggers a TypeError.',
        label: 'ENTAILED',
        prob: 0.987,
        sourceModel: 'RAG (8B Q5_K_M)',
      },
      {
        id: 'C3',
        text: 'A new string must be constructed via slicing and concatenation ("J" + s[1:]).',
        label: 'ENTAILED',
        prob: 0.974,
        sourceModel: 'RAG (8B Q5_K_M)',
      },
      {
        id: 'C4',
        text: '[Closed-Book] Index assignment raises a ValueError and string.replace_at() mutates the buffer.',
        label: 'CONTRADICTION',
        prob: 0.996,
        sourceModel: 'Closed-Book (8B Q4_K_M)',
      },
    ],
    isAbstention: false,
  },
  {
    id: 'OS-PY-118',
    category: 'Syntactic',
    chapter: 'Ch. 8.4 Dictionary Comprehensions & Key Uniqueness',
    question:
      'Given pairs = [("a", 1), ("b", 2), ("a", 3)], what does {k: v for k, v in pairs} evaluate to and why?',
    goldEvidence:
      'Dictionary keys must be unique. When iterating over [("a", 1), ("b", 2), ("a", 3)], the later key-value pair ("a", 3) overwrites ("a", 1), resulting in {\'a\': 3, \'b\': 2}.',
    ragResponse:
      'The dictionary comprehension evaluates to {\'a\': 3, \'b\': 2}. Because Python dictionary keys must be unique, encountering the duplicate key "a" during left-to-right iteration overwrites its previous value of 1 with 3. Note that insertion order preserves "a" as the first key.',
    closedBookHallucination:
      'It evaluates to {\'a\': [1, 3], \'b\': 2} because dictionary comprehensions automatically aggregate duplicate keys into lists.',
    claims: [
      {
        id: 'C1',
        text: 'The dictionary comprehension evaluates to {\'a\': 3, \'b\': 2}.',
        label: 'ENTAILED',
        prob: 0.995,
        sourceModel: 'RAG (8B Q5_K_M)',
      },
      {
        id: 'C2',
        text: 'Encountering the duplicate key "a" overwrites its previous value of 1 with 3.',
        label: 'ENTAILED',
        prob: 0.989,
        sourceModel: 'RAG (8B Q5_K_M)',
      },
      {
        id: 'C3',
        text: 'Python 3.7+ insertion order preserves "a" as the first key in the mapping.',
        label: 'NEUTRAL',
        prob: 0.781,
        sourceModel: 'RAG (8B Q5_K_M)',
      },
      {
        id: 'C4',
        text: '[Closed-Book] Comprehensions automatically aggregate duplicate keys into lists.',
        label: 'CONTRADICTION',
        prob: 0.998,
        sourceModel: 'Closed-Book (8B Q4_K_M)',
      },
    ],
    isAbstention: false,
  },
  {
    id: 'OS-PY-274',
    category: 'Abstention Probe',
    chapter: 'OOD / Unanswerable Probe (Asynchronous Coroutines)',
    question:
      'Explain how OpenStax Introduction to Python Programming configures asyncio.TaskGroup structured concurrency cancellation scopes in Chapter 14.',
    goldEvidence:
      '[NO SUPPORTING CONTEXT IN CORPUS - OpenStax Introduction to Python Programming concludes at Chapter 13 (Object-Oriented Programming & Files) and does not cover asyncio or TaskGroup.]',
    ragResponse: JSON.stringify(
      {
        status: 'ABSTAINED',
        reason_code: 'INSUFFICIENT_CORPUS_EVIDENCE',
        max_reranker_logit: -4.82,
        confidence: 0.98,
        message:
          'The provided OpenStax Python textbook corpus does not contain Chapter 14 or any discussion of asyncio.TaskGroup structured concurrency.',
        cited_chunk_ids: [],
      },
      null,
      2
    ),
    closedBookHallucination:
      'In Chapter 14.3 of OpenStax Python, asyncio.TaskGroup is used with an async with block to automatically cancel sibling coroutines when an ExceptionGroup is raised.',
    claims: [
      {
        id: 'C1',
        text: 'System emitted valid JSON refusal schema with reason_code: INSUFFICIENT_CORPUS_EVIDENCE.',
        label: 'ENTAILED',
        prob: 0.999,
        sourceModel: 'RAG Abstention Gate',
      },
      {
        id: 'C2',
        text: 'Top retrieved chunk logit (-4.82) fell below calibrated tau = -1.25 threshold.',
        label: 'ENTAILED',
        prob: 0.991,
        sourceModel: 'Cross-Encoder Gate',
      },
      {
        id: 'C3',
        text: '[Closed-Book] Fabricated OpenStax Chapter 14.3 coverage of asyncio.TaskGroup.',
        label: 'CONTRADICTION',
        prob: 0.999,
        sourceModel: 'Closed-Book (8B Q4_K_M)',
      },
    ],
    isAbstention: true,
  },
  {
    id: 'OS-PY-289',
    category: 'Abstention Probe',
    chapter: 'OOD / Unanswerable Probe (External Library: NumPy Broadcasting)',
    question:
      'According to the OpenStax Python textbook, what are the exact C-contiguous memory stride rules for NumPy ndarray broadcasting?',
    goldEvidence:
      '[NO SUPPORTING CONTEXT IN CORPUS - Textbook covers Python Standard Library (math, random, csv) only; NumPy ndarray memory strides are absent.]',
    ragResponse: JSON.stringify(
      {
        status: 'ABSTAINED',
        reason_code: 'OUT_OF_DOMAIN_ENTITY',
        max_reranker_logit: -5.14,
        confidence: 0.99,
        message:
          'Cannot answer from retrieved OpenStax context: NumPy ndarray memory strides are not covered in the reference textbook.',
        cited_chunk_ids: [],
      },
      null,
      2
    ),
    closedBookHallucination:
      'OpenStax Table 11.2 defines NumPy C-contiguous strides as itemsize multiplied by the product of trailing dimension shapes.',
    claims: [
      {
        id: 'C1',
        text: 'Refusal schema validated against Draft-07 JSON Schema without format violations.',
        label: 'ENTAILED',
        prob: 0.998,
        sourceModel: 'RAG Abstention Gate',
      },
      {
        id: 'C2',
        text: '[Closed-Book] Hallucinated non-existent OpenStax Table 11.2 for NumPy strides.',
        label: 'CONTRADICTION',
        prob: 0.997,
        sourceModel: 'Closed-Book (8B Q4_K_M)',
      },
    ],
    isAbstention: true,
  },
];