"use client";

import { useState, useRef } from "react";

import Token from "./Token";
import DictionaryTooltip from "./DictionaryTooltip";

import {
    useFloating,
    offset,
    flip,
    shift,
    autoUpdate
} from "@floating-ui/react";

export default function Reader() {

    const [inputText, setInputText] = useState("");
    const [tokens, setTokens] = useState([]);

    // interaction states
    const [hoveredToken, setHoveredToken] = useState(null);
    const [selectedToken, setSelectedToken] = useState(null);
    const [locked, setLocked] = useState(false);

    const [dictionaryData, setDictionaryData] = useState(null);

    // anchor for floating UI
    const anchorRef = useRef(null);

    const { refs, floatingStyles } = useFloating({
        placement: "right-start",
        middleware: [
            offset(12),
            flip(),
            shift({ padding: 8 })
        ],
        whileElementsMounted: autoUpdate
    });

    // update anchor position
    const setAnchorFromEvent = (event) => {

        if (!anchorRef.current) return;

        const x = event.clientX;
        const y = event.clientY;

        anchorRef.current.style.left = `${x}px`;
        anchorRef.current.style.top = `${y}px`;

        refs.setReference(anchorRef.current);
    };

    // tokenize
    async function startReading() {
        console.log("CLICKED")

        const res = await fetch(
            `http://127.0.0.1:8000/tokenize?sentence=${encodeURIComponent(inputText)}`
        );

        const data = await res.json();

        setTokens(data.tokens || []);
    }

    // hover: UI only
    function handleHover(token, event) {

        if (locked) return;

        setHoveredToken(token);
    }

    // click: fetch + lock
    async function handleClick(token, event) {

        setAnchorFromEvent(event);

        if (locked && selectedToken?.lemma === token.lemma) {
            setLocked(false);
            setSelectedToken(null);
            setDictionaryData(null);
            return;
        }

        setLocked(true);
        setSelectedToken(token);

        const res = await fetch(
            `http://127.0.0.1:8000/dictionary?lemma=${encodeURIComponent(token.lemma)}`
        );

        const data = await res.json();

        setDictionaryData(data);
    }

    const activeToken = locked ? selectedToken : hoveredToken;

    return (

        <div
            style={{
                maxWidth: "900px",
                margin: "40px auto",
                padding: "30px",
                fontFamily: "Arial",
                border: "1px solid #ddd",
                borderRadius: "12px"
            }}
        >

            <h2>French Reader</h2>

            <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste French text..."
                style={{
                    width: "100%",
                    height: "120px",
                    fontSize: "16px",
                    padding: "10px"
                }}
            />

            <button
                onClick={startReading}
                style={{
                    marginTop: "10px",
                    padding: "8px 14px"
                }}
            >
                Start Reading
            </button>

            {/* invisible floating anchor */}
            <div
                ref={anchorRef}
                style={{
                    position: "fixed",
                    width: 1,
                    height: 1,
                    pointerEvents: "none",
                    left: 0,
                    top: 0
                }}
            />

            {/* text rendering */}
            <div
                style={{
                    marginTop: "30px",
                    fontSize: "20px",
                    lineHeight: 1.8,
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "4px 6px"
                }}
            >
                {tokens.map((token) => (
                    <Token
                        key={token.index}
                        token={token}
                        onHover={handleHover}
                        onClick={handleClick}

                        isHovered={
                            !locked &&
                            hoveredToken?.index === token.index
                        }

                        isSelected={
                            selectedToken?.index === token.index
                        }
                    />
                ))}
            </div>

            {/* tooltip */}
            {dictionaryData && (
                <DictionaryTooltip
                    data={dictionaryData}
                    floatingStyles={floatingStyles}
                    refs={refs}
                    anchorToken={activeToken}
                />
            )}

        </div>
    );
}