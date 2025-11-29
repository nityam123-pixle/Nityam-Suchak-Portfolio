"use client";

import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const textContent = [
  { text: "I believe in ", highlight: false },
  { text: "building products", highlight: true },
  { text: " that solve ", highlight: false },
  { text: "real problems.", highlight: true },
  { text: " The best code is ", highlight: false },
  { text: "invisible", highlight: true },
  { text: " — users don't see it, they ", highlight: false },
  { text: "feel it.", highlight: true },
  { text: " I obsess over ", highlight: false },
  { text: "details", highlight: true },
  { text: " because ", highlight: false },
  { text: "every pixel matters.", highlight: true },
  { text: " From ", highlight: false },
  { text: "frontend to backend,", highlight: true },
  { text: " I craft ", highlight: false },
  { text: "end-to-end solutions", highlight: true },
  { text: " that ", highlight: false },
  { text: "ship fast", highlight: true },
  { text: " and ", highlight: false },
  { text: "iterate faster.", highlight: true },
];

export function About() {
  const containerRef = useRef<HTMLElement>(null);

  const { words, totalWords } = useMemo(() => {
    const wordList: { word: string; highlight: boolean; index: number }[] = [];
    let wordIndex = 0;
    textContent.forEach((segment) => {
      const segmentWords = segment.text.split(" ").filter((w) => w.length > 0);
      segmentWords.forEach((word) => {
        wordList.push({ word, highlight: segment.highlight, index: wordIndex });
        wordIndex++;
      });
    });
    return { words: wordList, totalWords: wordIndex };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[200vh] bg-background py-32"
    >
      {/* Sticky Container */}
      <div className="sticky top-0 min-h-screen flex flex-col justify-center px-8 md:px-12 lg:px-24 bg-background">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">
            03 — PHILOSOPHY
          </p>
        </motion.div>

        {/* Scroll-Highlighted Text */}
        <div className="max-w-5xl">
          <p className="font-Mono text-3xl md:text-5xl lg:text-6xl font-sans font-medium leading-tight tracking-tight">
            {words.map(({ word, highlight, index }) => (
              <Word
                key={index}
                word={word}
                highlight={highlight}
                index={index}
                totalWords={totalWords}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </p>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-8 md:left-12 lg:left-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="w-px h-16 bg-gradient-to-b from-foreground to-transparent"
            style={{
              scaleY: scrollYProgress,
              transformOrigin: "top",
            }}
          />
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}

function Word({
  word,
  highlight,
  index,
  totalWords,
  scrollYProgress,
}: {
  word: string;
  highlight: boolean;
  index: number;
  totalWords: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const safeTotal = totalWords > 0 ? totalWords : 1;
  const start = index / safeTotal;
  const end = (index + 1) / safeTotal;

  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
  const scale = useTransform(scrollYProgress, [start, end], [1, 1.05]);

  return (
    <motion.span
      style={{ opacity, scale }}
      className={`inline-block mr-[0.25em] transition-all duration-200 ${
        highlight ? "font-semibold text-[#2563eb]" : "text-neutral-500"
      }`}
    >
      {word}
    </motion.span>
  );
}
