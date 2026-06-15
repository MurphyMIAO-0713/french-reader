from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from services.tokenizer_service import tokenize_sentence
from services.dictionary_service import get_dictionary_entry


app=FastAPI()


app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)


@app.get("/tokenize")
def tokenize(
    sentence:str
):

    tokens=tokenize_sentence(
        sentence
    )

    return {
        "tokens":tokens
    }


@app.get("/dictionary")
def dictionary(
    lemma:str
):
    print(">>> DICTIONARY HIT:", lemma)
    return get_dictionary_entry(
        lemma
    )