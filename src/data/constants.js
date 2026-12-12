export const ENTITY_META = {
  PER: {
    label: "Person",
    color: "#c96f6b",
    bg: "bg-[#b85d5b]/15",
    border: "border-[#d48482]/45",
    text: "text-[#f7d8d7]",
    pill: "bg-[#b85d5b] text-[#fff8f6]",
  },
  ORG: {
    label: "Organization",
    color: "#8ba64c",
    bg: "bg-[#768f3f]/15",
    border: "border-[#9ab55e]/45",
    text: "text-[#e7f2cd]",
    pill: "bg-[#637a32] text-[#f7faec]",
  },
  GEO: {
    label: "Geographical",
    color: "#5ba37a",
    bg: "bg-[#448a63]/15",
    border: "border-[#6cb38b]/45",
    text: "text-[#d4f2e1]",
    pill: "bg-[#387553] text-[#f2fbf6]",
  },
  GPE: {
    label: "Geopolitical",
    color: "#C7AE6A",
    bg: "bg-[#C7AE6A]/15",
    border: "border-[#d5c28f]/45",
    text: "text-[#f0e4c4]",
    pill: "bg-[#C7AE6A] text-[#09090b]",
  },
  TIM: {
    label: "Time",
    color: "#4ba397",
    bg: "bg-[#388c81]/15",
    border: "border-[#62b3a8]/45",
    text: "text-[#d3f2ee]",
    pill: "bg-[#2c756c] text-[#f2fbfa]",
  },
  ART: {
    label: "Artifact",
    color: "#a1998e",
    bg: "bg-[#8a8378]/18",
    border: "border-[#aba398]/45",
    text: "text-[#efece6]",
    pill: "bg-[#6b665e] text-[#faf9f7]",
  },
  EVE: {
    label: "Event",
    color: "#c26b8c",
    bg: "bg-[#ad5879]/15",
    border: "border-[#cf7c9d]/45",
    text: "text-[#f7dce7]",
    pill: "bg-[#8f4562] text-[#fff7fa]",
  },
  NAT: {
    label: "Natural Phenomenon",
    color: "#cc8049",
    bg: "bg-[#c47139]/15",
    border: "border-[#db915c]/45",
    text: "text-[#fae2d2]",
    pill: "bg-[#9e5929] text-[#fff8f2]",
  },
};

export const EXAMPLE_SENTENCES = [
  "Barack Obama visited Cairo in May and met officials from the United Nations.",
  "Mona works at Microsoft in London since January.",
  "The European Union summit in Brussels discussed climate change policies.",
  "Google is based in Mountain View, California.",
  "Shakespeare wrote Hamlet in the early 1600s.",
];

export const MODEL_COMPARISON = [
  {
    name: "CRF (sklearn-crfsuite)",
    shortName: "CRF",
    tokenAccuracy: 0.9662,
    entityF1: 0.8102,
    baselineAcc: 0.8466,
    note: "Raw-text serving path · 9,592 test sentences",
    live: true,
    subset: false,
    description:
      "Baseline L-BFGS CRF with NLTK tokenization and POS tagging plus selective truecasing.",
  },
  {
    name: "BiLSTM (PyTorch)",
    shortName: "BiLSTM",
    tokenAccuracy: 0.9629,
    entityF1: 0.7842,
    baselineAcc: 0.8466,
    note: "Full dataset (38,367 train)",
    live: false,
    subset: false,
    description:
      "Bidirectional LSTM (100d embeddings, 128 hidden dim, 0.3 dropout, 5 epochs) trained on padded sequences (MAXLEN = 43).",
  },
  {
    name: "DistilBERT-base-cased",
    shortName: "DistilBERT",
    tokenAccuracy: 0.9592,
    entityF1: 0.7757,
    baselineAcc: 0.8466,
    note: "Subset (5K train, 1K test, 1 epoch)",
    live: false,
    subset: true,
    description:
      "Fine-tuned transformer with subword label alignment (word_ids, -100 on continuation subwords) on a smaller GPU subset.",
  },
];

export const DATASET_STATS = {
  corpus: "Groningen Meaning Bank (GMB)",
  sentences: 47959,
  tokens: 1048575,
  trainSentences: 38367,
  testSentences: 9592,
  maxlen: 43,
  entityTypesCount: 8,
  baselineAllO: 0.8466,
};

export const PER_ENTITY_METRICS = [
  { type: "TIM", precision: 0.8994, recall: 0.8612, f1: 0.8799, support: 4049 },
  { type: "GEO", precision: 0.8326, recall: 0.8925, f1: 0.8615, support: 7664 },
  { type: "GPE", precision: 0.9348, recall: 0.7814, f1: 0.8513, support: 3175 },
  { type: "PER", precision: 0.7564, recall: 0.7377, f1: 0.7469, support: 3389 },
  { type: "ORG", precision: 0.6663, recall: 0.6984, f1: 0.6820, support: 3913 },
  { type: "NAT", precision: 0.6364, recall: 0.28, f1: 0.3889, support: 50 },
  { type: "EVE", precision: 0.4483, recall: 0.2167, f1: 0.2921, support: 60 },
  { type: "ART", precision: 0.2979, recall: 0.1628, f1: 0.2105, support: 86 },
];
