"""
Build data/truecase_lexicon.json strictly from the 80% training split of
ner_dataset.csv (random_state=42), keeping zero overlap with the test split.

Usage:
    python scripts/build_truecase_lexicon.py
"""

import json
from collections import Counter, defaultdict
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT / "src" / "ner"))

from train_crf import load_sentences, split_sentences

OUT_PATH = ROOT / "data" / "truecase_lexicon.json"
NAMES_PATH = ROOT / "data" / "first_names.txt"
STOPLIST_PATH = ROOT / "data" / "name_stoplist.txt"


def read_word_list(path):
    words = set()
    with open(path, encoding="utf-8") as handle:
        for line in handle:
            line = line.split("#", 1)[0].strip().lower()
            if line:
                words.add(line)
    return words


def main():
    sentences = load_sentences(str(ROOT / "ner_dataset.csv"))
    train, _ = split_sentences(sentences)

    stats = defaultdict(lambda: [0, 0])
    cap_forms = defaultdict(Counter)
    bigram_stats = defaultdict(lambda: [0, 0])
    bigram_forms = defaultdict(Counter)

    for sent in train:
        for idx, (word, _pos, _tag) in enumerate(sent):
            if idx == 0 or not any(ch.isalpha() for ch in word):
                continue
            low = word.lower()
            stats[low][1] += 1
            if word[0].isupper():
                stats[low][0] += 1
                cap_forms[low][word] += 1

            if idx + 1 < len(sent):
                w2 = sent[idx + 1][0]
                if any(ch.isalpha() for ch in w2):
                    bg = f"{low} {w2.lower()}"
                    bigram_stats[bg][1] += 1
                    if word[0].isupper() and w2[0].isupper():
                        bigram_stats[bg][0] += 1
                        bigram_forms[bg][(word, w2)] += 1

    unigrams = {}
    for low, (cap_cnt, tot_cnt) in stats.items():
        if len(low) < 2:
            continue
        ratio = cap_cnt / tot_cnt
        if (tot_cnt >= 2 and ratio >= 0.70) or (tot_cnt == 1 and cap_cnt == 1):
            unigrams[low] = cap_forms[low].most_common(1)[0][0]

    bigrams = {}
    for bg, (cap_cnt, tot_cnt) in bigram_stats.items():
        if tot_cnt >= 2 and (cap_cnt / tot_cnt) >= 0.65:
            w1, w2 = bigram_forms[bg].most_common(1)[0][0]
            bigrams[bg] = [w1, w2]

    first_names = read_word_list(NAMES_PATH) - read_word_list(STOPLIST_PATH)
    safe_oov_first_names = sorted(
        name
        for name in first_names
        if len(name) >= 3 and name.isalpha() and name not in stats
    )

    payload = {
        "unigrams": unigrams,
        "bigrams": bigrams,
        "oov_first_names": safe_oov_first_names,
    }
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=False, separators=(",", ":"))

    print(
        f"Saved {OUT_PATH.relative_to(ROOT)}: "
        f"{len(unigrams)} unigrams, {len(bigrams)} bigrams, "
        f"{len(safe_oov_first_names)} OOV first names "
        f"({OUT_PATH.stat().st_size:,} bytes)"
    )


if __name__ == "__main__":
    main()
