"use client";

import { useEffect, useState } from "react";

interface TypewriterTextProps {
  paragraphs: string[];
  revealKey: string;
}

export function TypewriterText({ paragraphs, revealKey }: TypewriterTextProps) {
  const fullText = paragraphs.join("\n\n");
  const [visibleCount, setVisibleCount] = useState<number>(fullText.length);
  const [done, setDone] = useState<boolean>(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setVisibleCount(fullText.length);
      setDone(true);
      return;
    }

    setVisibleCount(0);
    setDone(false);

    // ~60 chars/sec = 1 char every ~16ms (step 2 chars every 32ms for smooth CPU cost)
    const interval = window.setInterval(() => {
      setVisibleCount((prev) => {
        const next = prev + 2;
        if (next >= fullText.length) {
          window.clearInterval(interval);
          setDone(true);
          return fullText.length;
        }
        return next;
      });
    }, 32);

    const skip = () => {
      window.clearInterval(interval);
      setVisibleCount(fullText.length);
      setDone(true);
    };

    const onKey = () => {
      skip();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("keydown", onKey);
    };
  }, [fullText, revealKey]);

  const sliced = fullText.slice(0, visibleCount);
  const renderedParagraphs = sliced.split("\n\n");

  return (
    <div
      className="typewriter-block"
      onClick={() => {
        if (!done) {
          setVisibleCount(fullText.length);
          setDone(true);
        }
      }}
    >
      {renderedParagraphs.map((para, idx) => (
        <p key={idx} className="bio-paragraph">
          {para}
          {!done && idx === renderedParagraphs.length - 1 && (
            <span className="cursor" aria-hidden="true" />
          )}
        </p>
      ))}
      {done ? (
        <span className="about-caret" aria-hidden="true" />
      ) : (
        <p className="typewriter-hint">[CLICK TEXT OR PRESS SPACE TO SKIP]</p>
      )}
    </div>
  );
}
