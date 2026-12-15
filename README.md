# NER Explorer

Named entity recognition on the GMB corpus with a CRF model and a live web demo.

Live demo: https://ner-explorer.vercel.app
Report: see the project report PDF in this repository (NLP course project, Dr. Mohamed Gamal, December 2026)

Team: Abdallah Elwasify, Amr Mohamed, Ahmed Yosry, Abdallah Mohamed

## Overview

NER Explorer reads English text and marks eight entity types: person (PER), organization (ORG), geographical location (GEO), geopolitical entity (GPE), time (TIM), artifact (ART), event (EVE) and natural phenomenon (NAT).

Three models were compared on the same split. Only the CRF runs live, because it is small, needs no PyTorch and fits in a serverless function.

| Model | Token accuracy | Entity micro F1 | Setup | Live |
| --- | --- | --- | --- | --- |
| CRF (sklearn-crfsuite) | 0.9662 | 0.8102 | Serving path, 9,592 test sentences | Yes |
| BiLSTM (PyTorch) | 0.9629 | 0.7842 | 100d embeddings, 128 hidden units, 0.3 dropout, 5 epochs | No |
| DistilBERT-base-cased | 0.9592 | 0.7757 | Subset: 5K train, 1K test, 1 epoch | No |

The DistilBERT row uses a smaller subset and should not be ranked against the other two. The CRF row uses NLTK tokenization and POS tagging on raw text, so it reflects what the live demo does.

## Dataset

- Source: Kaggle, Annotated Corpus for Named Entity Recognition (built from the Groningen Meaning Bank), file `ner_dataset.csv`
- Size: 47,959 sentences and 1,048,575 tokens
- Split: 80/20 by sentence, 38,367 train and 9,592 test, `random_state=42`
- Columns: Sentence #, Word, POS, Tag (latin1 encoding)
- Tags: geo, gpe, per, org, tim, art, eve, nat with B- and I- prefixes, plus O
- BiLSTM padding: 43 tokens (99th percentile of sentence length)

`ner_dataset.csv` is gitignored. Place it in the repository root before running training or evaluation.

## Repository layout

| Path | Content |
| --- | --- |
| `src/` | React components and the Python package in `src/ner/` |
| `api/predict.py` | Vercel Python function that serves the CRF |
| `models/` | Trained CRF model (`crf.crfsuite`) |
| `data/` | Truecase lexicon and name lists |
| `metrics/` | Saved evaluation results |
| `figures/` | Plots used in the README and the report |
| `scripts/` | Lexicon builders, plotting and error analysis |
| `nltk_data/` | English NLTK resources packaged for Vercel |
| `vercel.json` | Vercel build and function configuration |

## Run locally

Terminal 1, Python API on port 8000:

```bash
pip install -r requirements.txt
python api/predict.py
```

Terminal 2, front end on port 5173 (proxies `/api` to port 8000):

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
```

## API

`POST /api/predict` with a JSON body:

```json
{"text": "Microsoft opened a new office in London in 2019."}
```

`GET /api/predict` returns a health response.

- English text only. Input is rejected with HTTP 400 when ASCII letters are under 70% of the letters.
- Maximum 4,000 characters. Larger bodies are rejected before JSON parsing.
- Every token and entity has zero-based `start_char` and end-exclusive `end_char` offsets into the original string.
- Token rows contain `token`, `pos`, `tag`. Entity rows contain `text`, `type`, `start_token`, `end_token`.
- Entity text is sliced from the original input. A possessive `'s` stays with the preceding entity, and leading prepositions are removed from multi-token TIM spans.

## Serving pipeline

1. NLTK `word_tokenize` and `pos_tag` produce tokens and Penn Treebank tags.
2. A selective truecaser restores capital letters in sentences with no internal capitalization, using casing counts from the training split.
3. The CRF predicts BIO tags sentence by sentence using the shared features in `src/ner/features.py`.
4. BIO tags are merged into entity spans and mapped back to the original text.

## Try these sentences

The demo shows four example sentences you can click:

- Barack Obama visited Cairo in May.
- The United Nations sent aid to Sudan in March.
- Microsoft opened a new office in London in 2019.
- Google is based in California.

## Evaluation

Headline metric: strict entity micro F1 (span and type must both match), computed with seqeval. Token accuracy is reported for reference only, because predicting O everywhere already scores 0.8466.

| Type | Precision | Recall | F1 | Support |
| --- | --- | --- | --- | --- |
| TIM | 0.8994 | 0.8612 | 0.8799 | 4,049 |
| GEO | 0.8326 | 0.8925 | 0.8615 | 7,664 |
| GPE | 0.9348 | 0.7814 | 0.8513 | 3,175 |
| PER | 0.7564 | 0.7377 | 0.7469 | 3,389 |
| ORG | 0.6663 | 0.6984 | 0.6820 | 3,913 |
| NAT | 0.6364 | 0.2800 | 0.3889 | 50 |
| EVE | 0.4483 | 0.2167 | 0.2921 | 60 |
| ART | 0.2979 | 0.1628 | 0.2105 | 86 |
| Micro avg | 0.8126 | 0.8077 | 0.8102 | 22,386 |
| Macro avg | 0.6840 | 0.5788 | 0.6141 | 22,386 |

ART, EVE and NAT have very few test examples, so treat their scores as rough indications.

### Truecaser and gazetteer

| Configuration | Entity micro F1 | Shipped |
| --- | --- | --- |
| Original casing, no truecaser | 0.8111 | No |
| Original casing + truecaser | 0.8102 | Yes |
| Original casing + name gazetteer | 0.8005 | No |
| Lowercase input, no truecaser | 0.3175 | No |
| Lowercase input + truecaser | 0.7663 | Yes |

The truecaser costs 0.0009 micro F1 on normally cased text and raises lowercase input from 0.3175 to 0.7663. The name gazetteer relabelled 318 tokens as PER and only 23 were correct, so it was rejected and stays off.

### Reproduce the numbers

```bash
pip install sklearn-crfsuite seqeval pandas scikit-learn nltk python-crfsuite
python src/ner/train_crf.py --baseline
python src/ner/eval_crf.py --model models/crf.crfsuite --baseline --truecase
python scripts/build_truecase_lexicon.py
```

`train_crf.py` scores on gold tokens and POS tags. `eval_crf.py` scores the real serving path and is the number that reflects the live demo.

## Error analysis

The most frequent span confusions, from `scripts/error_analysis.py`:

| Gold | Predicted | Count |
| --- | --- | --- |
| ORG | GEO | 475 |
| PER | PER (span boundary) | 370 |
| GPE | ORG | 312 |
| O | ORG | 304 |
| GPE | GEO | 302 |

Most mistakes sit between place and organization types. A name such as U.S. or Pakistani can be a place, a government or a group, and the CRF context window is often too narrow to decide.

## Recent changes and open issues

After the main evaluation, three changes were made to the serving code for names the model never saw:

1. An unseen first name is relabelled PER when a person verb follows it (for example "Mona works at ...").
2. Known names written in lowercase inside a mixed-case sentence are capitalized (microsoft, sudan).
3. The same restore rule covers two-word names (united nations, new york).

All three were checked on hand-written sentences only. None has been scored on the 9,592-sentence test split, so the 0.8102 figure should be re-run before final submission:

```bash
python src/ner/eval_crf.py --model models/crf.crfsuite --baseline --truecase --context-names
```

Known limitations:

- Person names not in the training data are often labelled as places (for example Rania).
- Some well-known names are mislabelled (Putin as ORG, Amazon as GEO).
- The restore rule can capitalize ordinary phrases that appear in the lexicon (public affairs).
- Arabic-script input is rejected. The Arabic name list only covers Latin spellings.

The results do not show that the system works on any English text. It was trained and tested on one corpus, covers eight fixed types, and its rare classes are weak.

## Training pipeline and Streamlit app

Full training (BiLSTM, DistilBERT) and the original Streamlit demo need the training dependencies:

```bash
pip install -r requirements-train.txt
python -m spacy download en_core_web_sm
python src/ner/ner_pipeline.py
streamlit run src/ner/app.py
```

DistilBERT fine-tuning runs only when CUDA is available.

## Deploy on Vercel

Import the repository in Vercel and deploy with the checked-in `vercel.json`. It builds the Vite front end and packages `api/predict.py` with the CRF model and the English NLTK resources. `.python-version` pins Python 3.12 and `requirements.txt` holds inference dependencies only. Leave `VITE_API_URL` unset for a same-origin deployment. After deploying, open `/api/predict` to check the health response.

## References

1. Kaggle. Annotated Corpus for Named Entity Recognition (Groningen Meaning Bank)
2. sklearn-crfsuite and python-crfsuite
3. seqeval
4. NLTK