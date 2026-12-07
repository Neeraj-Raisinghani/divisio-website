"use client";
import { useMotionValue } from "motion/react";
import React, { useState, useEffect } from "react";
import { useMotionTemplate, motion } from "motion/react";
import { cn } from "@/lib/utils";

export const EvervaultCard = ({
  text,
  className,
  image,
  title,
  description,
}: {
  text?: string;
  className?: string;
  image?: React.ReactNode;
  title?: string;
  description?: string;
}) => {
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  const [randomString, setRandomString] = useState("");

  useEffect(() => {
    let str = generateRandomString(1500);
    setRandomString(str);
  }, []);

  function onMouseMove({ currentTarget, clientX, clientY }: any) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);

    const str = generateRandomString(1500);
    setRandomString(str);
  }

  return (
    <div className={cn("w-full h-full relative", className)}>
      <div
        onMouseMove={onMouseMove}
        className="group/card w-full relative overflow-hidden flex flex-col h-full border transition-colors duration-300"
        style={{ background: "var(--surface)", borderColor: "var(--border)", borderRadius: "var(--radius-3, 14px)" }}
      >
        {/* left accent bar — brightens on hover, like a highlighted ledger line */}
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--border)] transition-colors duration-300 group-hover/card:bg-[var(--brand)]" />

        <div className="relative z-10 flex items-center gap-3 px-5 pt-5">
          <span className="shrink-0" style={{ color: "var(--brand-strong)" }}>
            {image ?? text}
          </span>
          {title && (
            <p
              className="font-semibold leading-tight"
              style={{ color: "var(--text)", fontFamily: "var(--font-display)", fontSize: "var(--font-size-base)" }}
            >
              {title}
            </p>
          )}
        </div>

        {description && (
          <p
            className="relative z-10 text-sm leading-snug px-5 mt-2"
            style={{ color: "var(--text-2)" }}
          >
            {description}
          </p>
        )}

        <div className="flex-1" />

        {/* scramble-text reveal, confined to a footer strip — the Evervault effect, scaled down to a ledger scan-line */}
        <div className="relative h-7 mx-5 mb-4 mt-2 overflow-hidden rounded" style={{ background: "var(--brand-dim)" }}>
          <CardPattern mouseX={mouseX} mouseY={mouseY} randomString={randomString} />
        </div>
      </div>
    </div>
  );
};

export function CardPattern({ mouseX, mouseY, randomString }: any) {
  let maskImage = useMotionTemplate`radial-gradient(120px at ${mouseX}px ${mouseY}px, white, transparent)`;
  let style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <div className="pointer-events-none absolute inset-0">
      <motion.div
        className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition duration-500"
        style={{ ...style, background: "var(--brand)" }}
      />
      <motion.div
        className="absolute inset-0 opacity-0 mix-blend-overlay group-hover/card:opacity-100"
        style={style}
      >
        <p className="absolute inset-x-0 text-[10px] h-full break-words whitespace-pre-wrap text-white font-mono font-bold leading-tight transition duration-500">
          {randomString}
        </p>
      </motion.div>
    </div>
  );
}

const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
export const generateRandomString = (length: number) => {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

export const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
