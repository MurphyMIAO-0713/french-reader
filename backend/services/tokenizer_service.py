import spacy

nlp=spacy.load(
    "fr_core_news_sm"
)

def tokenize_sentence(
    sentence
):

    doc=nlp(
        sentence
    )

    tokens=[]

    for t in doc:

        if t.is_space:
            continue

        tokens.append({

            "text":t.text,
            "lemma":t.lemma_,
            "pos":t.pos_,
            "index":t.i

        })

    return tokens