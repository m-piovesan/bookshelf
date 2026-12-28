"use client";

import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, useState } from "react";
import type { BookConfig } from "@/data/books";

export interface BookProps {
  book: BookConfig;
  title: string;
  accessibleLabel: string;
  isTaken?: boolean;
  isInteractionLocked?: boolean;
  slotRef?: (el: HTMLDivElement | null) => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
  onSelect?: (book: BookConfig) => void;
}

const PULL_OUT_SPRING = {
  type: "spring" as const,
  stiffness: 160,
  damping: 24,
  mass: 1,
};

const REDUCED_MOTION_TRANSITION = {
  duration: 0.32,
  ease: "easeOut" as const,
};

function SpineDecoration({
  style,
  foilColor,
}: {
  style: BookConfig["spineStyle"];
  foilColor: string;
}) {
  if (style === "ribbed-leather") {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-5 flex flex-col gap-1.5"
        >
          <span className="h-1 w-full bg-black/30 shadow-[0_1px_0_rgba(255,255,255,0.14)]" />
          
          <span
            className="mx-2 h-px opacity-75"
            style={{ backgroundColor: foilColor }}
          />
        </div>
        
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col gap-1.5"
        >
          <span
            className="mx-2 h-px opacity-75"
            style={{ backgroundColor: foilColor }}
          />
        
          <span className="h-1 w-full bg-black/30 shadow-[0_1px_0_rgba(255,255,255,0.14)]" />
        </div>
      </>
    );
  }

  if (style === "gilded-tome") {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1.5 inset-y-2.5 rounded-xs border opacity-55"
          style={{ borderColor: foilColor }}
        />
        
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-7 h-1.5 bg-black/30 shadow-[0_1px_0_rgba(255,255,255,0.15)]"
        />
        
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-7 h-1.5 bg-black/30 shadow-[0_1px_0_rgba(255,255,255,0.15)]"
        />
      </>
    );
  }

  if (style === "classic-cloth") {
    return (
      <>
        <div
          aria-hidden="true"
          className="book-cloth-weave pointer-events-none absolute inset-0"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-5 flex flex-col gap-1 opacity-75"
        >
          <span className="h-[1.5px]" style={{ backgroundColor: foilColor }} />
          <span className="h-px opacity-60" style={{ backgroundColor: foilColor }} />
        </div>
        
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-5 flex flex-col gap-1 opacity-75"
        >
          <span className="h-px opacity-60" style={{ backgroundColor: foilColor }} />
          <span className="h-[1.5px]" style={{ backgroundColor: foilColor }} />
        </div>
      </>
    );
  }

  if (style === "linen-bound") {
    return (
      <>
        <div
          aria-hidden="true"
          className="book-cloth-weave pointer-events-none absolute inset-0 opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-4 h-0.5 opacity-60"
          style={{ backgroundColor: foilColor }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-4 h-0.5 opacity-60"
          style={{ backgroundColor: foilColor }}
        />
      </>
    );
  }

  // pocket-edition
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2.5 top-4 h-px opacity-70"
        style={{ backgroundColor: foilColor }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2.5 bottom-4 h-px opacity-70"
        style={{ backgroundColor: foilColor }}
      />
    </>
  );
}

export function Book({
  book,
  title,
  accessibleLabel,
  isTaken = false,
  isInteractionLocked = false,
  slotRef,
  buttonRef,
  onSelect,
}: BookProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPulledOut = !isTaken && !isInteractionLocked && (isHovered || isFocused);

  const slotStyle = {
    "--book-width-desktop": `${book.widthPx}px`,
    "--book-width-mobile": `${book.mobileWidthPx}px`,
    height: `${book.heightPercent}%`,
  } as CSSProperties;

  const spineStyle: CSSProperties = {
    backgroundColor: book.color,
    backgroundImage: `linear-gradient(90deg, ${book.shadeColor} 0%, ${book.color} 16%, rgba(255,245,225,0.12) 28%, ${book.color} 44%, ${book.shadeColor} 100%)`,
    color: book.foilColor,
    transformOrigin: "50% 92%",
    transformStyle: "preserve-3d",
  };

  return (
    <div
      ref={slotRef}
      style={slotStyle}
      className={`book-spine-width relative min-w-11 shrink-0 ${
        isPulledOut ? "z-30" : "z-10"
      }`}
    >
      <motion.button
        ref={buttonRef}
        type="button"
        aria-label={accessibleLabel}
        aria-hidden={isTaken || undefined}
        tabIndex={isTaken ? -1 : 0}
        style={spineStyle}
        onClick={() => {
          if (isTaken || isInteractionLocked) return;
          setIsHovered(false);
          onSelect?.(book);
        }}
        onPointerEnter={(event) => {
          // Avoid sticky hover on touch devices (Section 7)
          if (event.pointerType === "mouse" && !isTaken && !isInteractionLocked) {
            setIsHovered(true);
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            setIsHovered(false);
          }
        }}
        onFocus={(event) => {
          if (
            !isTaken &&
            !isInteractionLocked &&
            event.currentTarget.matches(":focus-visible")
          ) {
            setIsFocused(true);
          }
        }}
        onBlur={() => setIsFocused(false)}
        animate={
          prefersReducedMotion
            ? {
                opacity: isTaken ? 0 : isPulledOut ? 1 : 0.96,
              }
            : {
                opacity: isTaken ? 0 : 1,
                y: isPulledOut ? -10 : 0,
                z: isPulledOut ? 34 : 0,
                rotateX: isPulledOut ? -10 : 0,
                scale: isPulledOut ? 1.03 : 1,
              }
        }
        transition={
          isTaken
            ? { duration: 0 }
            : prefersReducedMotion
              ? REDUCED_MOTION_TRANSITION
              : PULL_OUT_SPRING
        }
        className={`group relative flex h-full w-full flex-col items-center justify-between overflow-visible rounded-t-sm rounded-b-xs border-x border-t border-black/35 px-1.5 py-6 text-center shadow-[inset_0_2px_3px_rgba(255,236,204,0.18),4px_0_12px_rgba(0,0,0,0.48),-2px_0_6px_rgba(0,0,0,0.3)] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-lamp-amber ${
          isTaken || isInteractionLocked
            ? "pointer-events-none"
            : "cursor-pointer"
        }`}
      >
        {/* Deeper pull-out shadow (animates opacity only for 60 fps) */}
        <motion.span
          aria-hidden="true"
          animate={{ opacity: isPulledOut ? 1 : 0 }}
          transition={
            prefersReducedMotion ? REDUCED_MOTION_TRANSITION : PULL_OUT_SPRING
          }
          className="pointer-events-none absolute -inset-x-2 inset-y-0 -z-10 rounded-sm shadow-[0_22px_34px_rgba(0,0,0,0.78),0_10px_18px_rgba(0,0,0,0.55)]"
        />

        {/* Subtle warm top-light sheen on hover/focus (also gives feedback for reduced motion) */}
        <motion.span
          aria-hidden="true"
          animate={{ opacity: isPulledOut ? 1 : 0 }}
          transition={
            prefersReducedMotion ? REDUCED_MOTION_TRANSITION : PULL_OUT_SPRING
          }
          className="pointer-events-none absolute inset-0 rounded-t-sm bg-linear-to-b from-lamp-amber/18 via-transparent to-transparent"
        />

        {/* Top page-block thickness hint */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-0.75 inset-x-1 h-0.75 rounded-t-xs bg-paper/80 opacity-85 shadow-[inset_0_1px_1px_rgba(0,0,0,0.3)]"
        />

        {/* Tucked kraft envelope edge peeking out the top of the closed book */}
        {book.hasTuckedEnvelope ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 left-[58%] -z-10 h-7 w-3 -translate-x-1/2 rotate-[2deg] rounded-t-[2px] border border-b-0 border-[#8a6838]/70 bg-gradient-to-r from-[#c4a46f] via-[#e8d4ad] to-[#b8955c] shadow-[0_-2px_6px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,245,220,0.65)] sm:-top-8 sm:h-8 sm:w-3.5"
          />
        ) : null}

        {/* Optional bookmark ribbon peeking out */}
        {book.ribbonColor ? (
          <span
            aria-hidden="true"
            style={{ backgroundColor: book.ribbonColor }}
            className="pointer-events-none absolute -top-2.5 right-2.5 h-3.5 w-2 rounded-t-[1px] shadow-sm"
          />
        ) : null}

        <SpineDecoration style={book.spineStyle} foilColor={book.foilColor} />

        {/* Top volume numeral */}
        <span
          aria-hidden="true"
          className="relative z-10 font-display text-xs font-semibold tracking-[0.22em] opacity-85 sm:text-sm"
        >
          {book.romanNumeral}
        </span>

        {/* Vertical gilded title (single line, facing left) */}
        <span className="spine-title relative z-10 my-1 block max-h-[82%] overflow-hidden whitespace-nowrap font-display text-xs leading-none font-semibold tracking-[0.04em] text-ellipsis drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)] sm:text-base md:text-[18px]">
          {title}
        </span>

        {/* Bottom decorative diamond ornament */}
        <span
          aria-hidden="true"
          style={{ backgroundColor: book.foilColor }}
          className="relative z-10 h-1.5 w-1.5 rotate-45 opacity-75"
        />
      </motion.button>
    </div>
  );
}
