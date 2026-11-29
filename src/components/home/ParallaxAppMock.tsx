"use client";
import AppMock from "@/components/AppMock";

/**
 * Scroll depth is now applied by the shared HeroDepth wrapper (independent
 * depth planes for hero text vs. mock); this component just renders the mock.
 */
export default function ParallaxAppMock() {
  return <AppMock />;
}
