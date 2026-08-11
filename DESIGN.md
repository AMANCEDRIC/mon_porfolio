---
name: Kinetic Precision
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#0a0a0a'
  on-primary-container: '#7b7979'
  inverse-primary: '#5f5e5e'
  secondary: '#ecffe3'
  on-secondary: '#003907'
  secondary-container: '#13ff43'
  on-secondary-container: '#007117'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#0a0a0a'
  on-tertiary-container: '#7a7979'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#72ff70'
  secondary-fixed-dim: '#00e639'
  on-secondary-fixed: '#002203'
  on-secondary-fixed-variant: '#00530e'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-lg: 48px
  stack-md: 24px
  stack-sm: 12px
---

## Brand & Style

The design system is rooted in **Developer-Centric Minimalism**, blending high-end editorial aesthetics with the raw precision of modern software engineering. It targets a professional, tech-literate audience that values performance, clarity, and structural integrity over superficial ornamentation.

The visual narrative is "Technical Luxury." It utilizes a dark-mode first approach to reduce eye strain and emphasize deep contrast. The style leans heavily on **Minimalism** with subtle **Geist-inspired** technical accents—using fine lines, generous negative space, and precise alignment to evoke a sense of controlled power and meticulous craftsmanship. The emotional response should be one of immediate trust, perceiving the developer as both an architect and a precision engineer.

## Colors

The palette is strictly functional, utilizing a high-contrast dark foundation to make the content "pop" with cinematic clarity.

- **Primary (#0A0A0A):** The void. Used for the main background to create an infinite depth effect.
- **Secondary (#00FF41):** Electric Green. A high-energy, terminal-inspired accent used exclusively for interaction cues, status indicators, and primary calls to action.
- **Tertiary (#111111):** Elevated surface color. Used for cards and containers to create subtle tonal separation from the background.
- **Neutral (#EDEDED):** Off-white typography. Reduces the harshness of pure white while maintaining maximum readability against dark backgrounds.
- **Stroke (#262626):** A muted grey for fine borders, ensuring structural elements are felt rather than seen.

## Typography

Typography follows a rigid hierarchical structure. **Geist** provides a technical, geometric feel for headlines, while **Inter** ensures long-form content remains effortless to consume. **JetBrains Mono** is introduced for labels and technical metadata to reinforce the full-stack developer persona.

- **Display & Headlines:** Use tight letter-spacing and heavy weights to create a "blocky," authoritative look.
- **Body:** Standardized on Inter for its neutral, highly legible character at small sizes.
- **Labels:** Always in Monospace. Use for categories, tech stacks, and timestamps.
- **Scale:** Maintain a clear 1.5x scaling ratio for headers to ensure scanability.

## Layout & Spacing

The layout utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. The philosophy is "Massive Margins"—content should never feel cramped. 

- **Breathing Room:** Use `stack-lg` (48px) between major sections to emphasize the minimalist aesthetic.
- **Alignment:** All elements must snap to an 8px baseline grid. 
- **Containers:** Content is centered within a 1280px max-width container, but background colors or subtle grid lines should bleed to the edges of the viewport to maintain a sense of scale.

## Elevation & Depth

This design system avoids traditional shadows in favor of **Tonal Layering** and **Fine Outlines**. 

- **Level 0 (Background):** #0A0A0A. The base layer.
- **Level 1 (Cards/Containers):** #111111 with a 1px border of #262626.
- **Level 2 (Overlays/Modals):** #1A1A1A with a more prominent 1px border of #333333.
- **Interaction:** On hover, cards do not lift via shadows; instead, their border color transitions to the Secondary (Electric Green) color or the background color shifts slightly lighter. This maintains a "flat but deep" feel.

## Shapes

The shape language is "Soft-Industrial." Elements use a **small corner radius (4px)** to appear modern without feeling overly playful or organic. 

- **Buttons:** Small radius (4px) for a sharp, professional look.
- **Cards:** Consistent 8px radius to provide a subtle distinction from the sharp-edged background sections.
- **Inputs:** 4px radius, consistent with buttons.
- **Pills:** Only used for tags/skills where a full round (999px) is appropriate to contrast against the rectangular grid.

## Components

### Buttons
- **Primary:** Background #00FF41, Text #0A0A0A, Bold weight. No border.
- **Secondary:** Transparent background, 1px Border #262626, Text #EDEDED. On hover, border becomes #00FF41.
- **Ghost:** Text #EDEDED, no border. On hover, background becomes #111111.

### Minimalist Cards
- Used for project showcases. Feature a 1px #262626 border. 
- Content should have padding of at least 32px. 
- Imagery inside cards should use a `multiply` or `luminosity` blend mode to integrate with the dark theme.

### Technical Chips (Tags)
- Small, uppercase, monospaced text. 
- Background #111111, subtle green dot icon for "active" or "primary" skills.

### Input Fields
- Underline-only or subtle 1px box. 
- Active state must trigger a 1px #00FF41 border glow (0px 0px 8px rgba(0, 255, 65, 0.3)).

### Code Snippets
- In-line code or blocks using a slightly darker #050505 background to distinguish from standard UI cards. Syntax highlighting should strictly use shades of green and grey.