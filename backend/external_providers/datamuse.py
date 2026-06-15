import requests

def get_synonyms(lemma: str):
    try:
        res = requests.get(
            "https://api.datamuse.com/words",
            params={"rel_syn": lemma, "max": 10},
            timeout=2
        )
        return [w["word"] for w in res.json()]
    except:
        return []