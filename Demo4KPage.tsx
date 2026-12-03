'use client';

import React, { useEffect, useMemo, useState } from 'react';

type ThemeKey = 'amber' | 'cobalt' | 'emerald';
type PreviewLayer = 'composite' | 'wireframe' | 'luminance';
type ShowcaseCategory = 'All' | 'Spatial UI' | 'Editorial 4K' | 'Fintech OS' | 'Automotive HMI';
type BillingCycle = 'monthly' | 'annual';

interface ThemePalette {
  id: ThemeKey;
  label: string;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  secondary: string;
}

interface ShowcaseItem {
  id: string;
  title: string;
  category: Exclude<ShowcaseCategory, 'All'>;
  resolution: string;
  fps: string;
  summary: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  accentTint: string;
}

interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  featured?: boolean;
  features: string[];
}

const THEMES: Record<ThemeKey, ThemePalette> = {
  amber: {
    id: 'amber',
    label: 'Titanium Amber',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    accentGlow: 'rgba(245, 158, 11, 0.32)',
    secondary: '#fde68a',
  },
  cobalt: {
    id: 'cobalt',
    label: 'Hyper Cobalt',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    accentGlow: 'rgba(56, 189, 248, 0.32)',
    secondary: '#bae6fd',
  },
  emerald: {
    id: 'emerald',
    label: 'Laser Emerald',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    accentGlow: 'rgba(52, 211, 153, 0.32)',
    secondary: '#a7f3d0',
  },
};

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'spatial-canvas',
    title: 'Aether Spatial OS',
    category: 'Spatial UI',
    resolution: '3840 × 2160',
    fps: '120 Hz',
    summary:
      'Ultra-wide workspace shell engineered for 32-inch 4K monitors with sub-pixel glass layers, adaptive depth cues, and zero frame drops.',
    tags: ['24-Col Grid', 'HDR Vectors', 'Keyboard First'],
    metrics: [
      { label: 'Pixel Density', value: '163 PPI' },
      { label: 'Frame Budget', value: '8.3 ms' },
      { label: 'Contrast Ratio', value: '14.8 : 1' },
    ],
    accentTint: '#38bdf8',
  },
  {
    id: 'chronos-editorial',
    title: 'Monolith Editorial 4K',
    category: 'Editorial 4K',
    resolution: '3840 × 2160',
    fps: '60 Hz',
    summary:
      'Swiss-inspired digital flagship featuring fluid optical typography scaling seamlessly from 375px mobile viewports up to 4K cinema walls.',
    tags: ['Fluid Clamp', 'Optical Scale', 'Zero CLS'],
    metrics: [
      { label: 'Display Scale', value: '18px – 112px' },
      { label: 'Grid Gutters', value: '32px @ 4K' },
      { label: 'Lighthouse', value: '100 / 100' },
    ],
    accentTint: '#f59e0b',
  },
  {
    id: 'helios-terminal',
    title: 'Helios Quant Terminal',
    category: 'Fintech OS',
    resolution: '3840 × 2160',
    fps: '120 Hz',
    summary:
      'High-density institutional orderbook and risk telemetry canvas built to hold 16 simultaneous live panels cleanly on a single 4K surface.',
    tags: ['Tabular Mono', 'Dense Telemetry', 'Low Glare'],
    metrics: [
      { label: 'Active Panels', value: '16 Tiles' },
      { label: 'Tick Latency', value: '< 1.2 ms' },
      { label: 'Hairlines', value: '0.5 px Retina' },
    ],
    accentTint: '#34d399',
  },
  {
    id: 'valkyrie-cockpit',
    title: 'Valkyrie Panoramic HMI',
    category: 'Automotive HMI',
    resolution: '5120 × 1440',
    fps: '120 Hz',
    summary:
      'Ultra-wide pillar-to-pillar electric vehicle cockpit interface with glanceable hierarchy, crisp vector gauges, and adaptive night contrast.',
    tags: ['Panoramic', 'Glanceable', 'Vector Core'],
    metrics: [
      { label: 'Aspect Ratio', value: '32 : 9' },
      { label: 'Read Time', value: '240 ms' },
      { label: 'Asset Weight', value: '42 KB' },
    ],
    accentTint: '#a78bfa',
  },
];

const ARCHITECTURE_STEPS = [
  {
    step: '01',
    title: 'Optical 4K Grid System',
    subtitle: 'Container fluidly expands from 1280px to 3120px without awkward whitespace.',
    detail:
      'Instead of locking layouts inside narrow 1200px wrappers, breakpoints at 1920px, 2560px, and 3440px unlock wider columns, balanced gutters, and multi-span bento proportions.',
    codeSnippet: 'max-width: clamp(340px, 90vw, 3120px);\ngrid-template-columns: repeat(24, minmax(0, 1fr));',
  },
  {
    step: '02',
    title: 'Sub-Pixel Vector Precision',
    subtitle: 'Zero blurry raster images—every surface renders mathematically crisp at 2dppx+.',
    detail:
      'Every wireframe, hardware diagram, radial mesh, and micro-icon uses pure geometric SVG paths and CSS gradients, scaling cleanly on Retina, 4K, and 8K displays.',
    codeSnippet: 'shape-rendering="geometricPrecision"\nborder: 1px solid rgba(255, 255, 255, 0.09);',
  },
  {
    step: '03',
    title: 'Single-File TSX Portability',
    subtitle: 'Zero external UI library lock-in. Drop directly into React, Vite, or Next.js.',
    detail:
      'All state, responsive 4K rules, interactive modals, theme tokens, and accessible controls live cleanly inside a single strictly typed TypeScript file.',
    codeSnippet: "export default function Demo4KPage(): React.ReactElement",
  },
];

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'core',
    name: 'Core Canvas',
    tagline: 'Single-screen demo foundation for product launches.',
    monthlyPrice: 49,
    annualPrice: 39,
    features: [
      'Responsive 1080p to 4K fluid scale',
      '3 built-in adaptive accent palettes',
      'Pure SVG vector graphics (0 external assets)',
      'Accessible keyboard & focus states',
    ],
  },
  {
    id: 'studio',
    name: 'Studio 4K',
    tagline: 'Complete ultra-wide flagship architecture for design teams.',
    monthlyPrice: 129,
    annualPrice: 99,
    featured: true,
    features: [
      'Full 3840 × 2160 24-column bento engine',
      'Interactive layer & typography inspector',
      'Retina 0.5px hairline border calibration',
      'Filterable case study drawer & live tokens',
      'Production-ready Next.js & Vite TSX export',
    ],
  },
  {
    id: 'enterprise',
    name: 'Cinema Wall',
    tagline: 'Bespoke multi-display systems for flagship showrooms.',
    monthlyPrice: 349,
    annualPrice: 279,
    features: [
      '5K / 8K & 32:9 ultra-wide calibration',
      '120 Hz GPU-composited motion primitives',
      'Custom design token & Figma parity',
      'Dedicated performance & accessibility audit',
    ],
  },
];

const CATEGORIES: ShowcaseCategory[] = ['All', 'Spatial UI', 'Editorial 4K', 'Fintech OS', 'Automotive HMI'];

export default function Demo4KPage(): React.ReactElement {
  const [themeKey, setThemeKey] = useState<ThemeKey>('cobalt');
  const [previewLayer, setPreviewLayer] = useState<PreviewLayer>('composite');
  const [showGridOverlay, setShowGridOverlay] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>('All');
  const [selectedShowcase, setSelectedShowcase] = useState<ShowcaseItem | null>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [typeScalePx, setTypeScalePx] = useState<number>(52);
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [selectedTier, setSelectedTier] = useState<string>('studio');
  const [viewport, setViewport] = useState<{ w: number; h: number; dpr: number }>({
    w: 3840,
    h: 2160,
    dpr: 2,
  });

  // Contact / Demo Request state
  const [formName, setFormName] = useState<string>('');
  const [formEmail, setFormEmail] = useState<string>('');
  const [formResolution, setFormResolution] = useState<string>('3840 × 2160 (4K UHD)');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const theme = THEMES[themeKey];

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        w: window.innerWidth,
        h: window.innerHeight,
        dpr: Number((window.devicePixelRatio || 1).toFixed(2)),
      });
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedShowcase(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredShowcases = useMemo(() => {
    if (activeCategory === 'All') return SHOWCASE_ITEMS;
    return SHOWCASE_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleRequestSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim()) return;
    setFormSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="aether-root"
      style={
        {
          '--accent': theme.accent,
          '--accent-soft': theme.accentSoft,
          '--accent-glow': theme.accentGlow,
          '--accent-secondary': theme.secondary,
        } as React.CSSProperties
      }
    >
      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
        }

        .aether-root {
          --bg-base: #05070b;
          --bg-elevated: #0b0f17;
          --bg-card: rgba(14, 19, 29, 0.78);
          --bg-card-hover: rgba(20, 27, 41, 0.92);
          --border-subtle: rgba(255, 255, 255, 0.08);
          --border-strong: rgba(255, 255, 255, 0.16);
          --text-primary: #f8fafc;
          --text-secondary: #94a3b8;
          --text-muted: #64748b;
          --radius-lg: clamp(16px, 1.1vw, 28px);
          --radius-md: clamp(12px, 0.8vw, 20px);
          --container-max: clamp(340px, 91vw, 3120px);

          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: hidden;
          background-color: var(--bg-base);
          color: var(--text-primary);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.5;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
          color-scheme: dark;
        }

        .aether-ambient {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background:
            radial-gradient(60% 45% at 18% 8%, var(--accent-soft), transparent 70%),
            radial-gradient(50% 45% at 86% 18%, rgba(129, 140, 248, 0.09), transparent 70%),
            radial-gradient(55% 40% at 50% 95%, rgba(15, 23, 42, 0.9), transparent 75%);
        }

        .aether-grid-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.024) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.024) 1px, transparent 1px);
          background-size: clamp(48px, 4vw, 96px) clamp(48px, 4vw, 96px);
          mask-image: radial-gradient(ellipse 85% 75% at 50% 25%, #000 40%, transparent 100%);
        }

        .aether-4k-overlay {
          position: fixed;
          inset: 0;
          z-index: 60;
          pointer-events: none;
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: clamp(12px, 1vw, 28px);
          width: var(--container-max);
          margin: 0 auto;
          padding: 0 clamp(16px, 2vw, 48px);
        }

        .aether-4k-col {
          border-left: 1px dashed var(--accent-glow);
          border-right: 1px dashed var(--accent-glow);
          background: var(--accent-soft);
          opacity: 0.25;
          height: 100%;
        }

        @media (min-width: 2400px) {
          .aether-4k-overlay {
            grid-template-columns: repeat(24, minmax(0, 1fr));
          }
        }

        .aether-container {
          position: relative;
          z-index: 2;
          width: var(--container-max);
          margin: 0 auto;
          padding: 0 clamp(16px, 2.2vw, 56px);
        }

        /* Header */
        .aether-nav-wrap {
          position: sticky;
          top: clamp(10px, 1vw, 24px);
          z-index: 50;
          padding-top: clamp(10px, 1vw, 24px);
        }

        .aether-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: clamp(10px, 0.75vw, 18px) clamp(16px, 1.4vw, 32px);
          border-radius: 999px;
          background: rgba(9, 13, 21, 0.78);
          backdrop-filter: blur(22px) saturate(160%);
          border: 1px solid var(--border-subtle);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
        }

        .brand-mark {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          font-size: clamp(0.85rem, 0.78vw, 1.25rem);
          text-transform: uppercase;
          color: var(--text-primary);
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
        }

        .brand-dot {
          width: clamp(10px, 0.65vw, 14px);
          height: clamp(10px, 0.65vw, 14px);
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 18px var(--accent);
        }

        .nav-links {
          display: none;
          align-items: center;
          gap: clamp(18px, 1.6vw, 40px);
        }

        @media (min-width: 960px) {
          .nav-links {
            display: flex;
          }
        }

        .nav-link {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: clamp(0.85rem, 0.72vw, 1.15rem);
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s ease;
          padding: 4px 0;
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: clamp(8px, 0.7vw, 16px);
        }

        .hud-pill {
          display: none;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: clamp(0.72rem, 0.62vw, 0.96rem);
          color: var(--text-secondary);
        }

        @media (min-width: 1200px) {
          .hud-pill {
            display: inline-flex;
          }
        }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: clamp(8px, 0.55vw, 14px) clamp(14px, 1vw, 24px);
          border-radius: 999px;
          border: 1px solid var(--border-strong);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
          font-size: clamp(0.82rem, 0.7vw, 1.1rem);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-ghost:hover,
        .btn-ghost.active {
          border-color: var(--accent);
          background: var(--accent-soft);
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: clamp(10px, 0.7vw, 18px) clamp(18px, 1.4vw, 34px);
          border-radius: 999px;
          border: 1px solid var(--accent);
          background: var(--accent);
          color: #040609;
          font-size: clamp(0.86rem, 0.75vw, 1.18rem);
          font-weight: 700;
          letter-spacing: -0.01em;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
          box-shadow: 0 0 28px var(--accent-soft);
        }

        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 34px var(--accent-glow);
          filter: brightness(1.06);
        }

        /* Hero */
        .hero-section {
          padding: clamp(48px, 5.5vw, 140px) 0 clamp(40px, 4vw, 96px);
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 3.2vw, 84px);
          align-items: center;
        }

        @media (min-width: 1100px) {
          .hero-section {
            grid-template-columns: 1.08fr 1fr;
          }
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: clamp(6px, 0.45vw, 10px) clamp(12px, 0.9vw, 20px);
          border-radius: 999px;
          border: 1px solid var(--border-strong);
          background: rgba(255, 255, 255, 0.03);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: clamp(0.72rem, 0.65vw, 1rem);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-secondary);
          margin-bottom: clamp(18px, 1.5vw, 34px);
        }

        .hero-title {
          margin: 0 0 clamp(18px, 1.4vw, 32px);
          font-size: clamp(2.5rem, 4.4vw, 6.4rem);
          font-weight: 800;
          line-height: 0.98;
          letter-spacing: -0.04em;
          background: linear-gradient(180deg, #ffffff 30%, rgba(255, 255, 255, 0.62) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          margin: 0 0 clamp(26px, 2vw, 48px);
          max-width: 62ch;
          font-size: clamp(1rem, 1.05vw, 1.65rem);
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .hero-cta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: clamp(12px, 1vw, 22px);
        }

        /* Hero Interactive Canvas */
        .canvas-card {
          position: relative;
          border-radius: var(--radius-lg);
          background: linear-gradient(165deg, rgba(20, 26, 39, 0.9), rgba(8, 11, 17, 0.96));
          border: 1px solid var(--border-strong);
          padding: clamp(16px, 1.4vw, 36px);
          box-shadow: 0 36px 90px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }

        .canvas-toolbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: clamp(14px, 1.1vw, 24px);
          padding-bottom: clamp(12px, 0.9vw, 20px);
          border-bottom: 1px solid var(--border-subtle);
        }

        .segmented {
          display: inline-flex;
          padding: 4px;
          border-radius: 999px;
          background: rgba(0, 0, 0, 0.45);
          border: 1px solid var(--border-subtle);
          gap: 4px;
        }

        .seg-btn {
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-size: clamp(0.75rem, 0.64vw, 0.98rem);
          font-weight: 600;
          padding: clamp(6px, 0.4vw, 10px) clamp(12px, 0.85vw, 20px);
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .seg-btn.active {
          background: var(--accent);
          color: #05070b;
        }

        /* Telemetry Strip */
        .metrics-strip {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(12px, 1vw, 28px);
          margin-bottom: clamp(56px, 5vw, 130px);
        }

        @media (min-width: 900px) {
          .metrics-strip {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .metric-card {
          padding: clamp(18px, 1.4vw, 36px);
          border-radius: var(--radius-md);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .metric-value {
          font-size: clamp(1.5rem, 2vw, 3.2rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
        }

        .metric-label {
          font-size: clamp(0.8rem, 0.72vw, 1.15rem);
          color: var(--text-secondary);
        }

        /* Section Header */
        .section-block {
          padding: clamp(48px, 4.5vw, 110px) 0;
        }

        .section-header {
          display: flex;
          flex-direction: column;
          gap: clamp(10px, 0.8vw, 18px);
          margin-bottom: clamp(28px, 2.4vw, 56px);
          max-width: 78ch;
        }

        .section-kicker {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: clamp(0.75rem, 0.65vw, 1rem);
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: var(--accent);
        }

        .section-title {
          margin: 0;
          font-size: clamp(1.9rem, 2.8vw, 4.2rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.08;
        }

        .section-desc {
          margin: 0;
          font-size: clamp(0.95rem, 0.95vw, 1.45rem);
          color: var(--text-secondary);
        }

        /* Bento Grid (expands up to 4 columns on wide/4K) */
        .bento-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(16px, 1.25vw, 32px);
        }

        @media (min-width: 820px) {
          .bento-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1920px) {
          .bento-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .bento-card {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: clamp(22px, 1.8vw, 44px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(18px, 1.4vw, 32px);
          transition: border-color 0.25s ease, transform 0.25s ease, background 0.25s ease;
        }

        .bento-card:hover {
          border-color: var(--border-strong);
          background: var(--bg-card-hover);
          transform: translateY(-2px);
        }

        @media (min-width: 820px) {
          .bento-span-2 {
            grid-column: span 2;
          }
        }

        .card-title {
          margin: 0 0 8px;
          font-size: clamp(1.15rem, 1.15vw, 1.85rem);
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .card-copy {
          margin: 0;
          font-size: clamp(0.88rem, 0.8vw, 1.25rem);
          color: var(--text-secondary);
        }

        /* Theme Swatches */
        .swatch-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .swatch-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: clamp(10px, 0.7vw, 16px) clamp(14px, 1vw, 22px);
          border-radius: 14px;
          border: 1px solid var(--border-subtle);
          background: rgba(0, 0, 0, 0.35);
          color: var(--text-primary);
          font-size: clamp(0.84rem, 0.75vw, 1.15rem);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .swatch-btn.active {
          border-color: var(--accent);
          background: var(--accent-soft);
        }

        .swatch-circle {
          width: 14px;
          height: 14px;
          border-radius: 50%;
        }

        /* Showcase Grid */
        .filter-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: clamp(24px, 1.8vw, 40px);
        }

        .showcase-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(18px, 1.4vw, 36px);
        }

        @media (min-width: 900px) {
          .showcase-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 2400px) {
          .showcase-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .showcase-card {
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-subtle);
          background: var(--bg-card);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: border-color 0.25s ease, transform 0.25s ease;
          text-align: left;
          padding: 0;
          color: inherit;
        }

        .showcase-card:hover {
          border-color: var(--accent);
          transform: translateY(-3px);
        }

        .showcase-visual {
          height: clamp(180px, 13vw, 320px);
          background: radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.06), rgba(5, 7, 11, 0.95));
          border-bottom: 1px solid var(--border-subtle);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .showcase-body {
          padding: clamp(18px, 1.5vw, 34px);
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }

        .tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: auto;
          padding-top: 8px;
        }

        .tag-pill {
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          font-size: clamp(0.72rem, 0.62vw, 0.95rem);
          color: var(--text-secondary);
        }

        /* Architecture Pipeline */
        .pipeline-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(20px, 1.8vw, 48px);
          align-items: stretch;
        }

        @media (min-width: 1024px) {
          .pipeline-wrap {
            grid-template-columns: 1fr 1.15fr;
          }
        }

        .step-list {
          display: flex;
          flex-direction: column;
          gap: clamp(12px, 1vw, 22px);
        }

        .step-item {
          text-align: left;
          padding: clamp(18px, 1.4vw, 32px);
          border-radius: var(--radius-md);
          border: 1px solid var(--border-subtle);
          background: var(--bg-card);
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .step-item.active {
          border-color: var(--accent);
          background: linear-gradient(90deg, var(--accent-soft), rgba(14, 19, 29, 0.92));
        }

        .code-panel {
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-strong);
          background: #070a10;
          padding: clamp(22px, 2vw, 48px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
        }

        .code-pre {
          margin: 0;
          padding: clamp(16px, 1.3vw, 28px);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: clamp(0.8rem, 0.72vw, 1.12rem);
          color: var(--accent-secondary);
          overflow-x: auto;
          line-height: 1.65;
        }

        /* Pricing */
        .pricing-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(16px, 1.4vw, 36px);
        }

        @media (min-width: 960px) {
          .pricing-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .price-card {
          padding: clamp(24px, 2vw, 48px);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-subtle);
          background: var(--bg-card);
          display: flex;
          flex-direction: column;
          gap: 20px;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }

        .price-card.featured {
          border-color: var(--accent);
          background: linear-gradient(180deg, var(--accent-soft), rgba(11, 15, 23, 0.96) 38%);
          box-shadow: 0 24px 70px rgba(0, 0, 0, 0.5);
        }

        .price-amount {
          font-size: clamp(2.1rem, 2.8vw, 4.2rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          font-variant-numeric: tabular-nums;
        }

        .feature-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: clamp(0.86rem, 0.78vw, 1.2rem);
          color: var(--text-secondary);
        }

        /* Contact / Footer */
        .cta-panel {
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-strong);
          background: linear-gradient(145deg, rgba(16, 22, 34, 0.95), rgba(7, 10, 15, 0.98));
          padding: clamp(26px, 3vw, 72px);
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(24px, 2.5vw, 64px);
          align-items: center;
        }

        @media (min-width: 1024px) {
          .cta-panel {
            grid-template-columns: 1fr 1fr;
          }
        }

        .input-field {
          width: 100%;
          padding: clamp(12px, 0.85vw, 20px) clamp(14px, 1vw, 24px);
          border-radius: 14px;
          border: 1px solid var(--border-strong);
          background: rgba(5, 7, 11, 0.8);
          color: var(--text-primary);
          font-size: clamp(0.9rem, 0.82vw, 1.25rem);
          outline: none;
          transition: border-color 0.2s ease;
        }

        .input-field:focus {
          border-color: var(--accent);
        }

        .aether-footer {
          border-top: 1px solid var(--border-subtle);
          padding: clamp(28px, 2.5vw, 60px) 0 clamp(36px, 3vw, 72px);
          margin-top: clamp(48px, 4vw, 96px);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          color: var(--text-muted);
          font-size: clamp(0.82rem, 0.72vw, 1.1rem);
        }

        /* Modal */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: rgba(3, 5, 9, 0.8);
          backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .modal-card {
          width: min(92vw, 920px);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-strong);
          background: #0b0f17;
          padding: clamp(24px, 2.4vw, 48px);
          box-shadow: 0 40px 100px rgba(0, 0, 0, 0.75);
        }

        /* Retina / 4K Sub-pixel Hairlines */
        @media (min-resolution: 2dppx) {
          .metric-card,
          .bento-card,
          .showcase-card,
          .price-card,
          .aether-nav {
            border-width: 0.75px;
          }
        }
      `}</style>

      {/* Atmospheric Background & Optional 4K 24-Column Inspection Overlay */}
      <div className="aether-ambient" aria-hidden="true" />
      <div className="aether-grid-bg" aria-hidden="true" />
      {showGridOverlay && (
        <div className="aether-4k-overlay" aria-hidden="true">
          {Array.from({ length: viewport.w >= 2400 ? 24 : 12 }).map((_, idx) => (
            <div key={idx} className="aether-4k-col" />
          ))}
        </div>
      )}

      {/* Floating Glass Topbar */}
      <div className="aether-nav-wrap">
        <div className="aether-container">
          <header className="aether-nav">
            <button type="button" className="brand-mark" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="brand-dot" />
              <span>AETHER // 4K</span>
            </button>

            <nav className="nav-links" aria-label="Primary navigation">
              <button type="button" className="nav-link" onClick={() => scrollToSection('architecture')}>
                Architecture
              </button>
              <button type="button" className="nav-link" onClick={() => scrollToSection('showcase')}>
                Showcase
              </button>
              <button type="button" className="nav-link" onClick={() => scrollToSection('pipeline')}>
                Pipeline
              </button>
              <button type="button" className="nav-link" onClick={() => scrollToSection('pricing')}>
                Licensing
              </button>
            </nav>

            <div className="nav-actions">
              <div className="hud-pill" title="Live detected viewport & pixel ratio">
                <span style={{ color: 'var(--accent)' }}>●</span>
                <span>
                  {viewport.w}×{viewport.h} · {viewport.dpr}x
                </span>
              </div>
              <button
                type="button"
                className={`btn-ghost ${showGridOverlay ? 'active' : ''}`}
                onClick={() => setShowGridOverlay((prev) => !prev)}
              >
                {showGridOverlay ? 'Hide 4K Grid' : '4K Grid'}
              </button>
              <button type="button" className="btn-primary" onClick={() => scrollToSection('request')}>
                Launch Demo
              </button>
            </div>
          </header>
        </div>
      </div>

      <main className="aether-container">
        {/* Hero Section */}
        <section className="hero-section">
          <div>
            <div className="eyebrow">
              <span>UHD 3840 × 2160 NATIVE</span>
              <span>·</span>
              <span>SINGLE-FILE TSX</span>
            </div>
            <h1 className="hero-title">
              Engineered for 8.3 Million Pixels.
            </h1>
            <p className="hero-subtitle">
              A flagship single-page React TypeScript demonstration crafted for 4K UHD, Retina, and ultra-wide
              displays—combining optical typography scaling, sub-pixel vector precision, and live interactive inspection.
            </p>
            <div className="hero-cta-row">
              <button type="button" className="btn-primary" onClick={() => scrollToSection('showcase')}>
                Explore 4K Showcase
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button type="button" className="btn-ghost" onClick={() => scrollToSection('architecture')}>
                Inspect Token Engine
              </button>
            </div>
          </div>

          {/* Interactive 4K Spatial Preview Canvas */}
          <div className="canvas-card" aria-label="Interactive 4K Vector Canvas">
            <div className="canvas-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 'clamp(0.72rem, 0.65vw, 0.98rem)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  VIEWPORT // {previewLayer.toUpperCase()}
                </span>
              </div>
              <div className="segmented" role="tablist" aria-label="Canvas render mode">
                {(['composite', 'wireframe', 'luminance'] as PreviewLayer[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={previewLayer === mode}
                    className={`seg-btn ${previewLayer === mode ? 'active' : ''}`}
                    onClick={() => setPreviewLayer(mode)}
                  >
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <svg
              viewBox="0 0 960 560"
              width="100%"
              height="auto"
              shapeRendering="geometricPrecision"
              role="img"
              aria-label="4K precision architectural vector diagram"
            >
              <defs>
                <linearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={theme.accent} stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0.25" />
                </linearGradient>
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={theme.accent} stopOpacity="0.45" />
                  <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background Frame */}
              <rect
                x="16"
                y="16"
                width="928"
                height="528"
                rx="22"
                fill={previewLayer === 'luminance' ? '#0f172a' : '#06090f'}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.5"
              />

              {/* Subtle Coordinate Matrix */}
              {Array.from({ length: 11 }).map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={80 * (i + 1)}
                  y1="24"
                  x2={80 * (i + 1)}
                  y2="536"
                  stroke={previewLayer === 'wireframe' ? theme.accent : 'rgba(255,255,255,0.05)'}
                  strokeOpacity={previewLayer === 'wireframe' ? 0.25 : 1}
                  strokeDasharray={previewLayer === 'wireframe' ? '4 4' : undefined}
                />
              ))}
              {Array.from({ length: 6 }).map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1="24"
                  y1={80 * (i + 1)}
                  x2="936"
                  y2={80 * (i + 1)}
                  stroke={previewLayer === 'wireframe' ? theme.accent : 'rgba(255,255,255,0.05)'}
                  strokeOpacity={previewLayer === 'wireframe' ? 0.25 : 1}
                />
              ))}

              {/* Central Glow */}
              {previewLayer !== 'wireframe' && <circle cx="480" cy="280" r="210" fill="url(#coreGlow)" />}

              {/* Isometric Orbital Rings */}
              <ellipse
                cx="480"
                cy="280"
                rx="260"
                ry="110"
                transform="rotate(-14 480 280)"
                fill="none"
                stroke={previewLayer === 'luminance' ? '#ffffff' : theme.accent}
                strokeWidth={previewLayer === 'wireframe' ? '1.5' : '2'}
                strokeOpacity={previewLayer === 'wireframe' ? 0.7 : 0.45}
              />
              <ellipse
                cx="480"
                cy="280"
                rx="220"
                ry="88"
                transform="rotate(18 480 280)"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />

              {/* Layered Glass Cards Inside 4K Frame */}
              <rect
                x="110"
                y="110"
                width="310"
                height="200"
                rx="16"
                fill={previewLayer === 'wireframe' ? 'none' : 'rgba(15, 23, 42, 0.85)'}
                stroke={previewLayer === 'wireframe' ? theme.accent : 'rgba(255,255,255,0.18)'}
                strokeWidth="1.5"
              />
              <rect
                x="138"
                y="142"
                width="110"
                height="12"
                rx="6"
                fill={previewLayer === 'luminance' ? '#ffffff' : theme.accent}
                fillOpacity={previewLayer === 'wireframe' ? 0.25 : 0.9}
              />
              <rect x="138" y="172" width="230" height="10" rx="5" fill="rgba(255,255,255,0.22)" />
              <rect x="138" y="194" width="185" height="10" rx="5" fill="rgba(255,255,255,0.14)" />
              <path
                d="M138 272 C180 230, 220 280, 265 245 C310 210, 355 255, 392 222"
                fill="none"
                stroke={previewLayer === 'luminance' ? '#ffffff' : theme.accent}
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Right Telemetry Panel */}
              <rect
                x="530"
                y="140"
                width="320"
                height="265"
                rx="18"
                fill={previewLayer === 'wireframe' ? 'none' : 'rgba(11, 16, 28, 0.9)'}
                stroke={previewLayer === 'wireframe' ? '#38bdf8' : 'url(#heroGrad)'}
                strokeWidth="1.8"
              />
              <circle
                cx="690"
                cy="255"
                r="64"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="12"
              />
              <circle
                cx="690"
                cy="255"
                r="64"
                fill="none"
                stroke={previewLayer === 'luminance' ? '#ffffff' : theme.accent}
                strokeWidth="12"
                strokeDasharray="315 402"
                strokeLinecap="round"
                transform="rotate(-90 690 255)"
              />
              <text
                x="690"
                y="262"
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="24"
                fontWeight="700"
                fontFamily="ui-monospace, monospace"
              >
                2160p
              </text>
              <text
                x="690"
                y="368"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="14"
                fontFamily="ui-monospace, monospace"
              >
                SUB-PIXEL VECTOR LOCK
              </text>

              {/* Corner Calibration Ticks */}
              <text x="42" y="514" fill="rgba(255,255,255,0.45)" fontSize="13" fontFamily="ui-monospace, monospace">
                3840 × 2160 · 16:9 UHD · 120HZ COMPOSITOR
              </text>
              <circle cx="904" cy="508" r="6" fill={theme.accent} />
            </svg>
          </div>
        </section>

        {/* Live Telemetry Metrics Strip */}
        <section className="metrics-strip" aria-label="4K performance telemetry">
          <div className="metric-card">
            <span className="metric-value">3840 × 2160</span>
            <span className="metric-label">Native 4K UHD Layout Expansion</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">100% SVG</span>
            <span className="metric-label">Zero Raster Blur at 2× – 4× DPR</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">24 Cols</span>
            <span className="metric-label">Adaptive Ultra-Wide Grid System</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">0 Deps</span>
            <span className="metric-label">Self-Contained Single TSX File</span>
          </div>
        </section>

        {/* Interactive Bento Architecture */}
        <section id="architecture" className="section-block">
          <div className="section-header">
            <span className="section-kicker">01 // ARCHITECTURE</span>
            <h2 className="section-title">Designed to fill 4K screens with intention, not empty margins.</h2>
            <p className="section-desc">
              Test the live design tokens below. Switch the entire site’s accent spectrum or scrub the optical type scale
              in real time.
            </p>
          </div>

          <div className="bento-grid">
            {/* Card 1: Live Palette Matrix */}
            <div className="bento-card bento-span-2">
              <div>
                <h3 className="card-title">Live Accent Spectrum</h3>
                <p className="card-copy">
                  Switch CSS custom properties across every glow, SVG stroke, hairline, and interactive surface.
                </p>
              </div>
              <div className="swatch-row">
                {(Object.keys(THEMES) as ThemeKey[]).map((key) => {
                  const t = THEMES[key];
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={`swatch-btn ${themeKey === t.id ? 'active' : ''}`}
                      onClick={() => setThemeKey(t.id)}
                    >
                      <span className="swatch-circle" style={{ backgroundColor: t.accent }} />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card 2: Interactive Type Scale */}
            <div className="bento-card bento-span-2">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                <div>
                  <h3 className="card-title">Optical Type Scale Tester</h3>
                  <p className="card-copy">Drag to inspect sub-pixel anti-aliasing at large 4K display sizes.</p>
                </div>
                <span
                  style={{
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 'clamp(0.85rem, 0.8vw, 1.2rem)',
                    color: 'var(--accent)',
                    fontWeight: 700,
                  }}
                >
                  {typeScalePx}px
                </span>
              </div>
              <input
                type="range"
                min={24}
                max={88}
                value={typeScalePx}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTypeScalePx(Number(e.target.value))}
                aria-label="Preview font size in pixels"
                style={{ width: '100%', accentColor: theme.accent, cursor: 'pointer' }}
              />
              <div
                style={{
                  fontSize: `${typeScalePx}px`,
                  fontWeight: 800,
                  letterSpacing: '-0.035em',
                  lineHeight: 1.05,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                Precision 4K Display
              </div>
            </div>

            {/* Card 3 */}
            <div className="bento-card">
              <div>
                <h3 className="card-title">Retina Hairlines</h3>
                <p className="card-copy">
                  Automatically tightens card borders to 0.75px on 2dppx+ monitors for architectural crispness.
                </p>
              </div>
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 12,
                  border: '1px solid var(--border-strong)',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 'clamp(0.75rem, 0.68vw, 1rem)',
                  color: 'var(--accent-secondary)',
                }}
              >
                @media (min-resolution: 2dppx)
              </div>
            </div>

            {/* Card 4 */}
            <div className="bento-card">
              <div>
                <h3 className="card-title">Container Fluidity</h3>
                <p className="card-copy">
                  Expands smoothly up to 3120px wide on 4K desktops while keeping mobile margins crisp and legible.
                </p>
              </div>
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 12,
                  border: '1px solid var(--border-strong)',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 'clamp(0.75rem, 0.68vw, 1rem)',
                  color: 'var(--accent-secondary)',
                }}
              >
                clamp(340px, 91vw, 3120px)
              </div>
            </div>

            {/* Card 5 */}
            <div className="bento-card bento-span-2">
              <div>
                <h3 className="card-title">Zero-Latency Vector Assets</h3>
                <p className="card-copy">
                  Every visual module renders directly from inline React JSX &amp; SVG paths—eliminating network image
                  pop-in and compression artifacts on high-DPI panels.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <span className="tag-pill">Zero External PNG/JPG</span>
                <span className="tag-pill">geometricPrecision</span>
                <span className="tag-pill">GPU Backdrop Blur</span>
              </div>
            </div>
          </div>
        </section>

        {/* Filterable Showcase */}
        <section id="showcase" className="section-block">
          <div className="section-header">
            <span className="section-kicker">02 // SHOWCASE</span>
            <h2 className="section-title">Interactive 4K Interface Studies.</h2>
            <p className="section-desc">
              Filter by discipline and click any study to open its full resolution &amp; telemetry specification modal.
            </p>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter showcase studies">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`btn-ghost ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="showcase-grid">
            {filteredShowcases.map((item) => (
              <button
                key={item.id}
                type="button"
                className="showcase-card"
                onClick={() => setSelectedShowcase(item)}
              >
                <div className="showcase-visual">
                  <svg viewBox="0 0 360 180" width="100%" height="100%" shapeRendering="geometricPrecision">
                    <rect
                      x="10"
                      y="10"
                      width="340"
                      height="160"
                      rx="14"
                      fill="#070b12"
                      stroke={item.accentTint}
                      strokeOpacity="0.45"
                    />
                    <rect x="28" y="30" width="120" height="10" rx="5" fill={item.accentTint} />
                    <rect x="28" y="50" width="210" height="7" rx="3.5" fill="rgba(255,255,255,0.18)" />
                    <rect x="28" y="74" width="140" height="74" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
                    <rect x="182" y="74" width="148" height="74" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
                    <path
                      d="M42 128 L72 104 L102 116 L144 90"
                      fill="none"
                      stroke={item.accentTint}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="256" cy="111" r="22" fill="none" stroke={item.accentTint} strokeWidth="4" strokeDasharray="96 140" />
                  </svg>
                </div>
                <div className="showcase-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        fontFamily: 'ui-monospace, monospace',
                        fontSize: 'clamp(0.72rem, 0.62vw, 0.95rem)',
                        color: item.accentTint,
                      }}
                    >
                      {item.category}
                    </span>
                    <span
                      style={{
                        fontFamily: 'ui-monospace, monospace',
                        fontSize: 'clamp(0.72rem, 0.62vw, 0.95rem)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {item.resolution} · {item.fps}
                    </span>
                  </div>
                  <h3 className="card-title" style={{ margin: 0 }}>
                    {item.title}
                  </h3>
                  <p className="card-copy">{item.summary}</p>
                  <div className="tag-row">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Architecture Pipeline */}
        <section id="pipeline" className="section-block">
          <div className="section-header">
            <span className="section-kicker">03 // PIPELINE</span>
            <h2 className="section-title">Three pillars behind the 4K layout.</h2>
          </div>

          <div className="pipeline-wrap">
            <div className="step-list">
              {ARCHITECTURE_STEPS.map((item, index) => (
                <button
                  key={item.step}
                  type="button"
                  className={`step-item ${activeStep === index ? 'active' : ''}`}
                  onClick={() => setActiveStep(index)}
                >
                  <div
                    style={{
                      fontFamily: 'ui-monospace, monospace',
                      fontSize: 'clamp(0.74rem, 0.65vw, 1rem)',
                      color: 'var(--accent)',
                      marginBottom: 6,
                    }}
                  >
                    STEP {item.step}
                  </div>
                  <div className="card-title">{item.title}</div>
                  <div className="card-copy">{item.subtitle}</div>
                </button>
              ))}
            </div>

            <div className="code-panel">
              <div>
                <div
                  style={{
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 'clamp(0.75rem, 0.65vw, 1rem)',
                    color: 'var(--accent)',
                    marginBottom: 12,
                  }}
                >
                  SPECIFICATION // {ARCHITECTURE_STEPS[activeStep].step}
                </div>
                <h3 className="card-title" style={{ fontSize: 'clamp(1.35rem, 1.5vw, 2.3rem)' }}>
                  {ARCHITECTURE_STEPS[activeStep].title}
                </h3>
                <p className="card-copy" style={{ marginTop: 12 }}>
                  {ARCHITECTURE_STEPS[activeStep].detail}
                </p>
              </div>
              <pre className="code-pre">
                <code>{ARCHITECTURE_STEPS[activeStep].codeSnippet}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Pricing / Licensing */}
        <section id="pricing" className="section-block">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 20,
              marginBottom: 'clamp(28px, 2.4vw, 56px)',
            }}
          >
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-kicker">04 // LICENSING</span>
              <h2 className="section-title">Demo Tiers &amp; Production Kits.</h2>
            </div>

            <div className="segmented" role="group" aria-label="Billing cycle">
              <button
                type="button"
                className={`seg-btn ${billing === 'monthly' ? 'active' : ''}`}
                onClick={() => setBilling('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`seg-btn ${billing === 'annual' ? 'active' : ''}`}
                onClick={() => setBilling('annual')}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="pricing-grid">
            {PRICING_TIERS.map((tier) => {
              const price = billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;
              const isSelected = selectedTier === tier.id;
              return (
                <div key={tier.id} className={`price-card ${tier.featured ? 'featured' : ''}`}>
                  <div>
                    <h3 className="card-title">{tier.name}</h3>
                    <p className="card-copy">{tier.tagline}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <span className="price-amount">${price}</span>
                    <span style={{ color: 'var(--text-muted)' }}>/ month</span>
                  </div>
                  <ul className="feature-list">
                    {tier.features.map((feat) => (
                      <li key={feat} className="feature-item">
                        <span style={{ color: 'var(--accent)', fontWeight: 700 }}>✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={isSelected || tier.featured ? 'btn-primary' : 'btn-ghost'}
                    onClick={() => {
                      setSelectedTier(tier.id);
                      scrollToSection('request');
                    }}
                  >
                    {isSelected ? `Selected: ${tier.name}` : `Choose ${tier.name}`}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Demo Request */}
        <section id="request" className="section-block">
          <div className="cta-panel">
            <div>
              <span className="section-kicker">05 // DEPLOY</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Ready to preview on your 4K display?
              </h2>
              <p className="section-desc" style={{ marginTop: 14 }}>
                Submit a quick demo request to test this interactive workflow state, or switch themes and grids above.
              </p>
            </div>

            {formSubmitted ? (
              <div
                style={{
                  padding: 'clamp(22px, 2vw, 40px)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--accent)',
                  background: 'var(--accent-soft)',
                }}
              >
                <h3 className="card-title">Demo Preview Confirmed</h3>
                <p className="card-copy" style={{ color: 'var(--text-primary)' }}>
                  Prepared for <strong>{formName}</strong> ({formEmail}) targeting <strong>{formResolution}</strong> on
                  the <strong>{selectedTier.toUpperCase()}</strong> tier.
                </p>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ marginTop: 18 }}
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormName('');
                    setFormEmail('');
                  }}
                >
                  Reset Demo Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Your Name"
                  value={formName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormName(e.target.value)}
                  required
                />
                <input
                  className="input-field"
                  type="email"
                  placeholder="Work Email"
                  value={formEmail}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormEmail(e.target.value)}
                  required
                />
                <select
                  className="input-field"
                  value={formResolution}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormResolution(e.target.value)}
                  aria-label="Target display resolution"
                >
                  <option value="3840 × 2160 (4K UHD)">3840 × 2160 (4K UHD)</option>
                  <option value="5120 × 2880 (5K Studio)">5120 × 2880 (5K Studio)</option>
                  <option value="3440 × 1440 (Ultra-Wide)">3440 × 1440 (Ultra-Wide)</option>
                  <option value="Responsive Multi-Device">Responsive Multi-Device</option>
                </select>
                <button type="submit" className="btn-primary" style={{ marginTop: 6 }}>
                  Request Interactive 4K Build
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="aether-footer">
          <div>AETHER // 4K — Single-Page TypeScript Demo Architecture</div>
          <div>
            Active Palette: <span style={{ color: 'var(--text-primary)' }}>{theme.label}</span> · Viewport:{' '}
            <span style={{ color: 'var(--text-primary)' }}>
              {viewport.w}×{viewport.h}
            </span>
          </div>
        </footer>
      </main>

      {/* Showcase Specification Modal */}
      {selectedShowcase && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedShowcase(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
              <div>
                <div
                  style={{
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: '0.85rem',
                    color: selectedShowcase.accentTint,
                    marginBottom: 8,
                  }}
                >
                  {selectedShowcase.category} · {selectedShowcase.resolution} · {selectedShowcase.fps}
                </div>
                <h3 id="modal-title" className="section-title" style={{ fontSize: 'clamp(1.5rem, 2vw, 2.5rem)' }}>
                  {selectedShowcase.title}
                </h3>
              </div>
              <button type="button" className="btn-ghost" onClick={() => setSelectedShowcase(null)}>
                Close (ESC)
              </button>
            </div>

            <p className="section-desc" style={{ marginTop: 16 }}>
              {selectedShowcase.summary}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: 14,
                marginTop: 26,
              }}
            >
              {selectedShowcase.metrics.map((m) => (
                <div key={m.label} className="metric-card">
                  <span className="metric-value" style={{ fontSize: '1.5rem' }}>
                    {m.value}
                  </span>
                  <span className="metric-label">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
