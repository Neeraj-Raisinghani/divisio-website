"use client";
import dynamic from "next/dynamic";

// `next/dynamic(..., { ssr: false })` is not allowed directly inside a
// Server Component in this Next.js version — it must live in a Client
// Component. src/app/page.tsx (a Server Component) imports these instead
// of calling dynamic() itself.
export const HeroParticles = dynamic(() => import("./HeroParticles"), { ssr: false });
export const TiltAppMock = dynamic(() => import("./TiltAppMock"), { ssr: false });
export const DebtGraph3D = dynamic(() => import("@/components/DebtGraph3D"), { ssr: false });
