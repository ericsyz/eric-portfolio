"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

// "a" vs "an" by spoken sound: vowel-letter starts, or acronyms whose first
// letter is pronounced with a leading vowel sound (F, H, L, M, N, R, S, X).
function indefiniteArticle(word: string): string {
  const startsVowelSound =
    /^[aeiou]/i.test(word) ||
    (/^[A-Z]{2,}/.test(word) && "FHLMNRSX".includes(word[0]));
  return startsVowelSound ? "an" : "a";
}

export default function Banner(): React.JSX.Element {
  const texts = ["AI Researcher", "ML Engineer", "Software Engineer"];
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentText = texts[currentTextIndex];
    
    if (!isDeleting) {
      // Typing effect
      if (displayedText.length < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length + 1));
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        // Finished typing, wait before deleting
        const timeout = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(50); // Faster deletion
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      // Deleting effect
      if (displayedText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length - 1));
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        // Finished deleting, move to next text
        setIsDeleting(false);
        setTypingSpeed(100); // Reset typing speed
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }
    }
  }, [displayedText, isDeleting, currentTextIndex, texts, typingSpeed]);
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center ">
          {/* Right side - Profile photo */}
          <div className="flex justify-center lg:justify-end relative w-full lg:w-auto order-1 lg:order-2">
            <div className="relative top-10">
              {/* Glow behind photo */}
              <div className="absolute -inset-6 bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 rounded-full blur-3xl opacity-30"></div>
              <Image
                src="/assets/eric.png"
                alt="Eric Zhou - AI Researcher and Engineer"
                width={340}
                height={340}
                className="relative rounded-3xl border border-emerald-500/30 shadow-2xl shadow-emerald-900/50 w-[260px] h-[260px] lg:w-[340px] lg:h-[340px] object-cover"
                priority
              />
            </div>
          </div>
          <div className="flex-1 space-y-6 text-center lg:text-left order-2 lg:order-1">
            {/* Greeting */}
            <div className="inline-block relative">
              <div style={{ bottom: 40, position: "relative" }}>
                <p className="text-white text-lg">
                  Hello! I Am{" "}
                  <span className="text-emerald-400">Eric Zhou</span>
                </p>
              </div>
              <div className="absolute -bottom-2 left-8 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white/10 hidden lg:block"></div>
            </div>
            <div className="">
              <p className="text-2xl"> A researcher who </p>
              <h1 className="text-5xl tracking-tight lg:text-7xl font-semibold text-white leading-tight">
                Teaches machines
                <br /> to{" "}
                <span className="relative inline-block">
                  <Image src="/assets/circle.png" alt="Circle" width={200} height={200} className="absolute mt-2" />
                  <span className="bg-gradient-to-r from-emerald-600 via-emerald-300 to-emerald-600 bg-clip-text text-transparent">
                    understand
                  </span>
                </span>
                {" "}us...
              </h1>
              <p className="text-md text-white/80">
                From speech to stories to reinforcement learning.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-3 pt-15 text-center lg:text-left">
          <p className="text-5xl text-white font-bold">
            I&apos;m {indefiniteArticle(texts[currentTextIndex])} {displayedText}
            <span className="animate-pulse">|</span>
          </p>
          <p className="text-lg lg:text-xl text-white/90 tracking-wide flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span>Currently, I&apos;m an AI Engineer Intern at</span>
            <span className="text-emerald-400 font-semibold">New York Life</span>
          </p>
          <p className="text-lg text-white/80 max-w-2xl mt-15 mx-auto lg:mx-0">
            I&apos;m an M.S. Computer Science student at Columbia University
            (B.S. from Georgia Tech) and a graduate AI researcher. I build
            retrieval-augmented and agentic systems, and study how language and
            speech models can be made more reliable &mdash; with past stints at
            Core42, Carnegie Mellon, and WW.
          </p>
        </div>
      </div>
    </section>
  );
}
