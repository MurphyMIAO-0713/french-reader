"use client";

export async function getDictionary(
    lemma
){

    const res = await fetch(

        `http://127.0.0.1:8000/dictionary?lemma=${encodeURIComponent(lemma)}`

    );

    return await res.json();
}