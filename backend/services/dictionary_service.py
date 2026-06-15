from data.lexicon import LEXICON
from data.verb_forms import VERB_FORMS

from services.wiktionary import get_meaning
# from external_providers.datamuse import get_synonyms

DICTIONARY_CACHE = {}

def external_lookup(lemma):

    import logging

    logger = logging.getLogger("dictionary")
    logging.basicConfig(level=logging.INFO)

    meaning = get_meaning(lemma)
    # synonyms = get_synonyms(lemma)

    if not meaning:
        return None

    return {
        "meaning": meaning or ["(no definition)"],
        # "synonyms": synonyms,
        "conjugation": {}
    }


def get_dictionary_entry(lemma):
    print(">>> ENTER get_dictionary_entry:", lemma)
    from .wiktionary import get_meaning

    meaning = get_meaning(lemma)
    print(">>> MEANING RESULT:", meaning)

    lemma = lemma.lower().strip()

    # cache hit
    if lemma in DICTIONARY_CACHE:
        return DICTIONARY_CACHE[lemma]

    # local lexicon
    entry = LEXICON.get(lemma)

    if entry:
        result = {
            "lemma": lemma,
            "source": "local",
            "meaning": entry.get("meaning", []),
            "conjugation": VERB_FORMS.get(lemma, {})
        }

        DICTIONARY_CACHE[lemma] = result
        return result

    # external API
    external = external_lookup(lemma)

    if external:
        result = {
            "lemma": lemma,
            "source": "api",
            **external
        }

        DICTIONARY_CACHE[lemma] = result
        return result

    # fallback
    result = {
        "lemma": lemma,
        "source": "none",
        "meaning": ["Not found"],
        "conjugation": {}
    }

    DICTIONARY_CACHE[lemma] = result
    return result