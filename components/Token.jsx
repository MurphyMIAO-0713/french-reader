"use client";

export default function Token({
    token,
    isHovered,
    isSelected,
    locked,
    onHover,
    onClick
}) {

    return (

        <span
            onMouseEnter={(e) => {
                onHover(token, e);
            }}

            onMouseLeave={() => {
                onHover(null, null);
            }}

            onClick={(e) => {
                onClick(token, e);
            }}

            style={{

                cursor: "pointer",
                display: "inline",
                marginRight: "4px",
                marginBottom: "8px",

                padding: "0px 2px",
                borderRadius: "3px",

                background:

                    isSelected
                        ? "#cfcfcf"
                        : isHovered
                            ? "#e6e6e6"
                            : "transparent",

                transition: "background 0.15s"

            }}

        >

            {token.text}

        </span>

    );
}