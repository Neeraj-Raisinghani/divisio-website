"use client"

import { useLayoutEffect, useRef } from "react"
import type React from "react"
import { useInView } from "motion/react"
import { annotate } from "rough-notation"
import { type RoughAnnotation } from "rough-notation/lib/model"

type AnnotationAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket"

interface HighlighterProps {
  children: React.ReactNode
  action?: AnnotationAction
  color?: string
  strokeWidth?: number
  animationDuration?: number
  iterations?: number
  padding?: number
  multiline?: boolean
  isView?: boolean
  loop?: boolean
  loopInterval?: number
}

export function Highlighter({
  children,
  action = "highlight",
  color = "#ffd1dc",
  strokeWidth = 1.5,
  animationDuration = 600,
  iterations = 2,
  padding = 2,
  multiline = true,
  isView = false,
  loop = false,
  loopInterval = 10000,
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null)

  const isInView = useInView(elementRef, {
    once: true,
    margin: "-10%",
  })

  // If isView is false, always show. If isView is true, wait for inView
  const shouldShow = !isView || isInView

  useLayoutEffect(() => {
    const element = elementRef.current
    let annotation: RoughAnnotation | null = null

    if (shouldShow && element) {
      const annotationConfig = {
        type: action,
        color,
        strokeWidth,
        animationDuration,
        iterations,
        padding,
        multiline,
      }

      const currentAnnotation = annotate(element, annotationConfig)
      annotation = currentAnnotation
      currentAnnotation.show()
    }

    // Draw once, hold still, then "redraw" every `loopInterval` ms —
    // as a quick fade out/in on the SAME fixed shape, not an actual
    // hide()+show() cycle. rough-notation re-randomizes its hand-drawn
    // geometry every time show() runs, which made the highlight visibly
    // shift position on every loop tick. Fading the existing, already
    // correctly-positioned SVG looks like a redraw without ever moving.
    const svg = element?.parentElement?.querySelector<SVGSVGElement>(":scope > svg.rough-annotation")
    if (svg) {
      svg.style.transition = "opacity 280ms ease"
    }
    const loopTimer = loop && svg
      ? setInterval(() => {
          svg.style.opacity = "0"
          setTimeout(() => {
            svg.style.opacity = "1"
          }, 280)
        }, loopInterval)
      : undefined

    return () => {
      annotation?.remove()
      if (loopTimer) {
        clearInterval(loopTimer)
      }
    }
  }, [
    shouldShow,
    action,
    color,
    strokeWidth,
    animationDuration,
    iterations,
    padding,
    multiline,
    loop,
    loopInterval,
  ])

  return (
    <span ref={elementRef} className="relative inline-block bg-transparent">
      {children}
    </span>
  )
}
