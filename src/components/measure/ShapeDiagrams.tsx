"use client";

import type { SofaShape } from "@/types";

interface ShapeDiagramsProps {
  shape: SofaShape;
  length?: number | string;
  sideLength?: number | string;
  depth?: number | string;
}

export default function ShapeDiagrams({
  shape,
  length,
  sideLength,
  depth,
}: ShapeDiagramsProps) {
  const mainLabel = length ? `${length}"` : 'Length (")';
  const sideLabel = sideLength ? `${sideLength}"` : 'Side (")';
  const depthLabel = depth ? `${depth}"` : 'Depth (")';

  if (shape === "straight") {
    return (
      <div className="rounded-2xl border border-border-warm bg-cream-soft/70 p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark text-center">
          Straight Sofa Guide (Top View)
        </p>
        <svg
          viewBox="0 0 360 150"
          className="mx-auto w-full max-w-sm"
          role="img"
          aria-label="Straight sofa measurement diagram"
        >
          {/* Main Length Arrow */}
          <line x1="40" y1="24" x2="320" y2="24" stroke="#C69A45" strokeWidth="2" />
          <line x1="40" y1="18" x2="40" y2="30" stroke="#C69A45" strokeWidth="2" />
          <line x1="320" y1="18" x2="320" y2="30" stroke="#C69A45" strokeWidth="2" />
          <text x="180" y="16" textAnchor="middle" fill="#2B1A12" fontSize="13" fontWeight="600">
            {mainLabel}
          </text>

          {/* Sofa Backrest */}
          <rect x="40" y="42" width="280" height="22" rx="6" fill="#2B1A12" />
          {/* Left Arm */}
          <rect x="40" y="42" width="24" height="82" rx="6" fill="#4A3527" />
          {/* Right Arm */}
          <rect x="296" y="42" width="24" height="82" rx="6" fill="#4A3527" />
          {/* Seat Cushions */}
          <rect x="68" y="68" width="73" height="54" rx="6" fill="#E3C77F" fillOpacity="0.45" stroke="#C69A45" />
          <rect x="144" y="68" width="72" height="54" rx="6" fill="#E3C77F" fillOpacity="0.45" stroke="#C69A45" />
          <rect x="219" y="68" width="73" height="54" rx="6" fill="#E3C77F" fillOpacity="0.45" stroke="#C69A45" />

          {/* Depth Arrow */}
          <line x1="336" y1="42" x2="336" y2="124" stroke="#C69A45" strokeWidth="2" />
          <line x1="330" y1="42" x2="342" y2="42" stroke="#C69A45" strokeWidth="2" />
          <line x1="330" y1="124" x2="342" y2="124" stroke="#C69A45" strokeWidth="2" />
          <text
            x="346"
            y="88"
            fill="#2B1A12"
            fontSize="11"
            fontWeight="600"
            transform="rotate(90 346 88)"
            textAnchor="middle"
          >
            {depthLabel}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border-warm bg-cream-soft/70 p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark text-center">
        L-Shape Sofa Guide (Top View)
      </p>
      <svg
        viewBox="0 0 360 215"
        className="mx-auto w-full max-w-sm"
        role="img"
        aria-label="L-shape sofa measurement diagram"
      >
        {/* Main Length Arrow */}
        <line x1="40" y1="22" x2="310" y2="22" stroke="#C69A45" strokeWidth="2" />
        <line x1="40" y1="16" x2="40" y2="28" stroke="#C69A45" strokeWidth="2" />
        <line x1="310" y1="16" x2="310" y2="28" stroke="#C69A45" strokeWidth="2" />
        <text x="175" y="14" textAnchor="middle" fill="#2B1A12" fontSize="13" fontWeight="600">
          {mainLabel}
        </text>

        {/* Horizontal Backrest */}
        <rect x="40" y="38" width="270" height="22" rx="6" fill="#2B1A12" />
        {/* Left Arm */}
        <rect x="40" y="38" width="24" height="80" rx="6" fill="#4A3527" />
        {/* Right Backrest (Vertical L part) */}
        <rect x="288" y="38" width="22" height="156" rx="6" fill="#2B1A12" />
        {/* Bottom Arm */}
        <rect x="218" y="172" width="92" height="22" rx="6" fill="#4A3527" />

        {/* Cushions */}
        <rect x="68" y="64" width="70" height="52" rx="6" fill="#E3C77F" fillOpacity="0.45" stroke="#C69A45" />
        <rect x="142" y="64" width="70" height="52" rx="6" fill="#E3C77F" fillOpacity="0.45" stroke="#C69A45" />
        <rect x="216" y="64" width="68" height="52" rx="6" fill="#E3C77F" fillOpacity="0.45" stroke="#C69A45" />
        <rect x="216" y="120" width="68" height="48" rx="6" fill="#E3C77F" fillOpacity="0.45" stroke="#C69A45" />

        {/* Side Length Arrow */}
        <line x1="328" y1="38" x2="328" y2="194" stroke="#C69A45" strokeWidth="2" />
        <line x1="322" y1="38" x2="334" y2="38" stroke="#C69A45" strokeWidth="2" />
        <line x1="322" y1="194" x2="334" y2="194" stroke="#C69A45" strokeWidth="2" />
        <text
          x="342"
          y="116"
          fill="#2B1A12"
          fontSize="12"
          fontWeight="600"
          transform="rotate(90 342 116)"
          textAnchor="middle"
        >
          {sideLabel}
        </text>

        {/* Depth Arrow */}
        <line x1="22" y1="38" x2="22" y2="118" stroke="#C69A45" strokeWidth="2" />
        <line x1="16" y1="38" x2="28" y2="38" stroke="#C69A45" strokeWidth="2" />
        <line x1="16" y1="118" x2="28" y2="118" stroke="#C69A45" strokeWidth="2" />
        <text
          x="12"
          y="78"
          fill="#2B1A12"
          fontSize="10"
          fontWeight="600"
          transform="rotate(-90 12 78)"
          textAnchor="middle"
        >
          {depthLabel}
        </text>
      </svg>
    </div>
  );
}