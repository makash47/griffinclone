"use client";
import { useRef, useState } from "react";

type Props = {
  text: string;
  className?: string;
};

const ScrambleText = ({ text, className = "" }: Props) => {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const characters = "!<>-_\\/[]{}—=+*^?#@";

  const scramble = () => {
    let iteration = 0;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      const updatedText = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";

          if (index < iteration) {
            return text[index];
          }

          return characters[
            Math.floor(Math.random() * characters.length)
          ];
        })
        .join("");

      setDisplayText(updatedText);

      iteration += 0.4;

      if (iteration >= text.length) {
        clearInterval(intervalRef.current!);
        setDisplayText(text);
      }
    }, 30);
  };

  return (
    <span
      className={`relative inline-grid ${className}`}
      onMouseEnter={scramble}
    >
      <span className="invisible col-start-1 row-start-1">
        {text}
      </span>
      <span
        className="col-start-1 row-start-1 font-mono 
        "
      >
        {displayText}
      </span>
    </span>
  );
};

export default ScrambleText;


