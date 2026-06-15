"use client";

import {useRef} from "react";

import {
    getDictionary
}
from "../services/dictionaryService";

export function useDictionary(){

    const cache=useRef({});

    async function lookup(
        lemma
    ){

        if(
            cache.current[
                lemma
            ]
        ){

            return cache.current[
                lemma
            ];

        }

        const data=

        await getDictionary(
            lemma
        );

        cache.current[
            lemma
        ]=data;

        return data;
    }

    return {lookup};
}