import requests
from bs4 import BeautifulSoup

BASE_URL = "https://en.wiktionary.org/w/api.php"

HEADERS = {
    # 关键：否则 Wiktionary 会直接 403
    "User-Agent": "FrenchReader/1.0 (educational project; contact: youremail@example.com)"
}

PARTS_OF_SPEECH = {
    "Verb",
    "Noun",
    "Adjective",
    "Adverb",
    "Preposition",
    "Pronoun",
    "Determiner",
    "Conjunction",
    "Interjection"
}


def debug_json(response):
    print(">>> STATUS:", response.status_code)
    print(">>> RAW TEXT (first 500 chars):")
    print(response.text[:500])
    print(">>> --- END RAW ---")


def safe_json(response):
    try:
        return response.json()
    except Exception as e:
        print(">>> JSON PARSE FAILED:", e)
        debug_json(response)
        return None


def get_meaning(word):

    print(f"\n==============================")
    print(f">>> ENTER get_meaning: {word}")
    print(f"==============================")

    # -----------------------------
    # STEP 1: get sections
    # -----------------------------
    params = {
        "action": "parse",
        "page": word,
        "prop": "sections",
        "format": "json"
    }

    url = requests.Request("GET", BASE_URL, params=params).prepare().url
    print(">>> REQUEST URL (sections):", url)

    response = requests.get(url, headers=HEADERS, timeout=10)

    data = safe_json(response)
    if not data:
        return None

    if "parse" not in data:
        print(">>> NO PARSE FIELD IN RESPONSE")
        return None

    sections = data["parse"].get("sections", [])
    print(f">>> SECTIONS COUNT: {len(sections)}")

    french_found = False
    target_index = None

    for s in sections:
        title = s.get("line")
        level = s.get("toclevel")
        idx = s.get("index")

        print(f"checking -> level={level}, title={title}, index={idx}")

        if level == 1 and title == "French":
            french_found = True
            print(">>> FOUND FRENCH BLOCK")
            continue

        if french_found and level == 1:
            print(">>> EXIT FRENCH BLOCK")
            break

        if french_found and title in PARTS_OF_SPEECH:
            target_index = idx
            print(f">>> SELECTED POS: {title}, index={idx}")
            break

    if not target_index:
        print(">>> NO TARGET INDEX FOUND")
        return None

    # -----------------------------
    # STEP 2: fetch section HTML
    # -----------------------------
    params = {
        "action": "parse",
        "page": word,
        "section": target_index,
        "prop": "text",
        "format": "json"
    }

    url = requests.Request("GET", BASE_URL, params=params).prepare().url
    print(">>> REQUEST URL (section text):", url)

    response = requests.get(url, headers=HEADERS, timeout=10)

    data = safe_json(response)
    if not data:
        return None

    html = data.get("parse", {}).get("text", {}).get("*")

    if not html:
        print(">>> NO HTML IN RESPONSE")
        debug_json(response)
        return None

    soup = BeautifulSoup(html, "lxml")

    ol = soup.find("ol")

    if not ol:
        print(">>> NO <ol> FOUND")
        return None

    meanings = []


    for li in ol.find_all("li", recursive=False):
        text = li.get_text(" ", strip=True)

        if "―" in text:
            text = text.split("―")[0].strip()
        
        if len(text) > 200:
            text = text.split(".")[0].strip()

        meanings.append(text)

        if len(meanings) >= 5:
            break

    print(">>> FINAL MEANINGS:", meanings)

    return meanings if meanings else None