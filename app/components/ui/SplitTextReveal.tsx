"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type HeadingTag = "h1" | "h2" | "h3";

export default function SplitTextReveal({
  children,
  className = "",
  as = "h2",
  immediate = false,
}: {
  children: string;
  className?: string;
  as?: HeadingTag;
  immediate?: boolean;
}) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.from(".reveal-word", {
          y: 28,
          duration: 0.75,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
      } else {
        gsap.from(".reveal-word", {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
          immediateRender: false,
          yPercent: 100,
          duration: 0.75,
          stagger: 0.045,
          ease: "power4.out",
          clearProps: "transform",
        });
      }
    }, containerRef);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [children, immediate]);

  const Tag = as;
  const words = children.split(" ");

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className={`inline-block mr-[0.2em] last:mr-0 ${
            immediate ? "" : "overflow-hidden"
          }`}
        >
          <span className="reveal-word inline-block">{word}</span>
        </span>
      ))}
    </Tag>
  );
}
