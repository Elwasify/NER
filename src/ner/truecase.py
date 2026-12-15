import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LEXICON_PATH = ROOT / "data" / "truecase_lexicon.json"

TIME_PREPOSITIONS = frozenset({
    "in", "on", "since", "from", "until", "till", "between", "during", "after", "before", "by"
})
AMBIGUOUS_MONTHS = frozenset({"may", "march", "august"})


                                                                                 
COMMON_WORDS = frozenset({
    "president", "prime", "king", "queen", "secretary", "states", "west",
    "north", "united", "march"
})

TITLE_WORDS = frozenset({"president", "prime", "king", "queen", "secretary"})


class Truecaser:
    def __init__(self, unigrams=None, bigrams=None, oov_first_names=()):
        self.unigrams = unigrams or {}
        self.bigrams = bigrams or {}
        self.oov_first_names = frozenset(oov_first_names)

    @classmethod
    def load(cls, path=LEXICON_PATH):
        with open(path, encoding="utf-8") as handle:
            data = json.load(handle)
        return cls(
            unigrams=data.get("unigrams", {}),
            bigrams=data.get("bigrams", {}),
            oov_first_names=data.get("oov_first_names", ()),
        )

    @staticmethod
    def needs_truecasing(tokens):
        alpha = [tok for tok in tokens if len(tok) >= 2 and any(ch.isalpha() for ch in tok)]
        if not alpha:
            return False
        non_initial_caps = sum(
            1 for tok in tokens[1:] if any(ch.isalpha() for ch in tok) and tok[0].isupper()
        )
        return non_initial_caps == 0

    def _restore_leading(self, tokens):
        """Mixed-case sentence: fix only a lowercase first token the lexicon knows."""
        restored = list(tokens)
        if not tokens:
            return restored
        tok = tokens[0]
        low = tok.lower()
        if not (tok.isalpha() and tok.islower() and len(tok) >= 3):
            return restored
        cased = self.unigrams.get(low)
        if cased and cased != tok:
            restored[0] = cased
        elif low in self.oov_first_names:
            restored[0] = tok.capitalize()
        return restored

    def _restore_known_names(self, tokens):
        """Mixed-case sentence: capitalize lower-case names such as "microsoft"."""
        restored = list(tokens)
                                                              
        for i in range(len(tokens) - 1):
            first, second = tokens[i], tokens[i + 1]
            pair = f"{first} {second}"
            if (
                first.islower() and second.islower() and pair in self.bigrams
                and not {first, second} & TITLE_WORDS
            ):
                restored[i], restored[i + 1] = self.bigrams[pair]
        for i, tok in enumerate(tokens):
            if restored[i] == tok and len(tok) >= 4 and tok.isalpha() and tok.islower() and tok not in COMMON_WORDS:
                restored[i] = self.unigrams.get(tok, tok)
        return restored

    def restore(self, tokens):
        if not self.needs_truecasing(tokens):
            return self._restore_known_names(self._restore_leading(tokens))

        restored = list(tokens)
        i = 0
        while i < len(tokens):
            tok = tokens[i]
            low = tok.lower()
            if not any(ch.isalpha() for ch in tok) or tok == "I":
                i += 1
                continue

            if i + 1 < len(tokens):
                bg = f"{low} {tokens[i + 1].lower()}"
                if bg in self.bigrams:
                    restored[i], restored[i + 1] = self.bigrams[bg]
                    i += 2
                    continue

            if i > 0 and low in AMBIGUOUS_MONTHS and tokens[i - 1].lower() in TIME_PREPOSITIONS:
                restored[i] = tok.capitalize()
                i += 1
                continue

            if low in self.unigrams:
                restored[i] = self.unigrams[low]
            elif len(low) >= 3 and low.isalpha() and low in self.oov_first_names:
                restored[i] = tok.capitalize()
            elif i == 0 and tok.islower() and len(tok) >= 2:
                restored[i] = tok.capitalize()

            i += 1

        return restored