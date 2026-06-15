"use client";

import { useFloating } from "@floating-ui/react";

export default function DictionaryTooltip({
    data,
    floatingStyles,
    refs
}) {

    if (!data) return null;

    return (

        <div
            ref={refs.setFloating}
            style={{
                ...floatingStyles,

                width: 280,
                background: "white",
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,.15)",
                zIndex: 1000
            }}
        >

            <h3 style={{ marginTop: 0 }}>
                {data.lemma}
            </h3>

            <p><b>Meaning</b></p>
            <ul>
                {data.meaning?.map((m, i) => (
                    <li key={i}>{m}</li>
                ))}
            </ul>

            {/* {data.synonyms?.length > 0 && (
                <>
                    <p><b>Synonyms</b></p>
                    <ul>
                        {data.synonyms.map((s, i) => (
                            <li key={i}>{s}</li>
                        ))}
                    </ul>
                </>
            )} */}

            {data.conjugation?.present && (
                <>
                    <p><b>Present</b></p>
                    <ul>
                        {data.conjugation.present.map((c, i) => (
                            <li key={i}>{c}</li>
                        ))}
                    </ul>
                </>
            )}

        </div>
    );
}