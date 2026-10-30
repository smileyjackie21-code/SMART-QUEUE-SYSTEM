---
name: SmartQueue System
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#d0bcff'
  on-secondary: '#3c0091'
  secondary-container: '#571bc1'
  on-secondary-container: '#c4abff'
  tertiary: '#d2bbff'
  on-tertiary: '#3f008e'
  tertiary-container: '#a476ff'
  on-tertiary-container: '#36007d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#eaddff'
  tertiary-fixed-dim: '#d2bbff'
  on-tertiary-fixed: '#25005a'
  on-tertiary-fixed-variant: '#5a00c6'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-hero:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-timer:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.02em
  label-timer-sm:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  label-lg:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 2rem
  margin-sm: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system embodies an intelligent, calm, and precision-engineered ecosystem for high-throughput virtual line management. The core brand voice balances operational authority with human relief—transforming the anxiety of waiting into a deterministic, ambient, and frictionless customer journey.

Visual style leans into refined **modern high-tech glassmorphism** set against deep architectural dark canvas tones. It features translucent surfaces, micro-glow volumetric accents, razor-sharp vector borders, and dynamic radiant states. The UI conveys instant responsiveness, real-time sync reliability, and effortless clarity through high-contrast legibility, predictive motion, and distinct visual milestones.

## Colors

The palette is engineered specifically for deep-contrast immersion, optical hierarchy, and ambient spatial glow.

### Brand & Accent Architecture
- **Primary Indigo (`#6366F1`)**: Functional anchor used for high-intent interactive controls, focused active strokes, and core branded telemetry.
- **Secondary Violet (`#8B5CF6`)**: Expressive bridging color utilized in linear gradients, secondary milestones, and active data visualization series.
- **Tertiary Electric Violet (`#7C3AED`)**: Concentrated luminescence for key state emphasis, progress bar highlights, and glowing atmospheric backdrops.
- **Slate Accent (`#38BDF8`) & Cool Slate (`#64748B`)**: Structural secondary drivers providing technical balance to warm violets.

### Dynamic Queue State Tokens
- **Waiting State**: Deep Amber Gold (`#F59E0B`) with an ultra-subtle tinted halo (`rgba(245, 158, 11, 0.14)`).
- **Almost Your Turn State**: Radiating Electric Violet / Cyan transition (`#A855F7` to `#38BDF8`) with an active ambient pulse (`rgba(168, 85, 247, 0.25)`).
- **Serving / Active State**: Emerald Spring (`#10B981`) paired with focused edge refraction (`rgba(16, 185, 129, 0.3)`).

### Dark Surface Hierarchy
- **Canvas Base**: `#090D16` — Deepest pitch backdrop.
- **Surface Elevation 1**: `rgba(15, 23, 42, 0.65)` with backdrop-filter blur.
- **Surface Elevation 2**: `rgba(30, 41, 59, 0.70)` with fine 1px slate-white edge strokes.
- **Text Tiers**: Primary text (`#F8FAFC`), Secondary text (`#94A3B8`), Muted text (`#64748B`).

## Typography

Typography establishes an intentional cadence between metric precision and human legibility:

- **Display & Headings (Space Grotesk)**: Chosen for its algorithmic, technical character, precise geometric proportions, and clear tabular-like numbers. Critical for numerical countdown clocks, queue status codes, and primary system titles.
- **Body & Continuous Copy (Plus Jakarta Sans)**: Delivers warmth, optimal legibility across mobile OLED panels, and soft geometric letterforms that offset the sharp architectural technicality of the headlines.
- **Monospace Realtime Digits**: When rendering live countdowns and position indices, numeric tabular figures (`font-variant-numeric: tabular-nums`) must always be enforced to eliminate layout shift during second-by-second updates.

## Layout & Spacing

The layout is grounded in a 12-column responsive fluid grid structured with strict mathematical modularity:

- **Breakpoints**: 
  - Mobile: `< 768px` (4 columns, `margin-sm: 1rem`, single-column vertical queue cards).
  - Tablet: `768px - 1024px` (8 columns, `margin: 1.5rem`, fluid dynamic splits).
  - Desktop: `> 1024px` (12 columns, max bounded container `1440px`, centered alignment).

- **Flow Dynamics**:
  Queue management dashboards follow a 3-tier visual division on desktop: Navigation & Queue Telemetry (3 columns), Live Serving & Predictive Board (6 columns), and Historical Flow Analytics (3 columns). On handheld devices, viewports isolate a dedicated single-focus card view featuring prominent timers and position chips anchored within thumb-reachable lower regions.

## Elevation & Depth

Depth is constructed using glassmorphism, multi-stop directional gradients, and atmospheric lighting instead of traditional heavy dark drop shadows:

1. **Level 0 (Atmosphere / Underlay)**: 
   Dark obsidian field `#090D16` interspersed with slow, soft radial blurs of tertiary violet (`rgba(124, 58, 237, 0.08)`) and indigo (`rgba(99, 102, 241, 0.06)`).

2. **Level 1 (Structural Panels & Rail Surfaces)**: 
   Background `rgba(15, 23, 42, 0.65)`, backdrop filter blur `16px`, surface border of `1px solid rgba(255, 255, 255, 0.07)`.

3. **Level 2 (Interactive Floating Cards & Dynamic Counters)**: 
   Background `rgba(30, 41, 59, 0.55)`, backdrop filter blur `24px`, top edge stroke `1px solid rgba(255, 255, 255, 0.16)`, bottom stroke `1px solid rgba(255, 255, 255, 0.04)`. Box shadow: `0 8px 32px -4px rgba(0, 0, 0, 0.45)`.

4. **Level 3 (Focused Overlays & Active Turn Glows)**: 
   Background `rgba(30, 41, 59, 0.85)`, backdrop filter blur `32px`. Card perimeter receives an electric violet gradient stroke accompanied by a dual-stage glow: `0 0 0 1px rgba(139, 92, 246, 0.4), 0 12px 40px -10px rgba(99, 102, 241, 0.35)`.

## Shapes

The design uses balanced geometry with curvature index `2`:
- Standard component containers utilize `0.5rem` (`rounded`) for input fields, compact buttons, and metric items.
- Queue milestone cards, modal structures, and dashboard widgets scale to `1rem` (`rounded-lg`).
- High-level containers, live spotlight modules, and state indicator panels reach `1.5rem` (`rounded-xl`).
- Status pills, avatars, live pulse trackers, and action triggers adopt full circular or continuous pill form (`rounded-full`) to contrast against rectangular card layouts.

## Components

### Buttons
- **Primary Action**: Gradient fill from Indigo (`#6366F1`) to Electric Violet (`#7C3AED`) with a `1px` inner top border highlight (`rgba(255, 255, 255, 0.3)`). Hover invokes an intense luminescent bloom (`box-shadow: 0 0 24px rgba(99, 102, 241, 0.45)`).
- **Secondary / Ghost**: Frosted slate background `rgba(255, 255, 255, 0.05)`, border `1px solid rgba(255, 255, 255, 0.1)`. On hover: `rgba(255, 255, 255, 0.1)`.

### Status Badges & Glow Pills
- **Waiting Pill**: Micro-badge with deep amber core text (`#FBBF24`), border `rgba(245, 158, 11, 0.25)`, background `rgba(245, 158, 11, 0.08)`. Features a static soft halo.
- **Almost Your Turn Pill**: High-energy badge with violet text (`#C084FC`), gradient border `rgba(168, 85, 247, 0.5)`, background `rgba(168, 85, 247, 0.15)`. Pairs with a breathing pulse dot (`animation: pulse 2s infinite`).
- **Serving Pill**: Emerald neon badge (`#34D399`), border `rgba(16, 185, 129, 0.4)`, background `rgba(16, 185, 129, 0.15)`, inner glow `0 0 12px rgba(16, 185, 129, 0.3)`.

### Cards & Counters
- **Live Counter Units**: Large tabular numeric displays rendered in Space Grotesk. Enclosed in frosted glass modules with a subtle upper gradient rim. Includes relative position metadata ("3 groups ahead") positioned underneath in muted secondary text.
- **Countdown Timers**: Circular or segmented bar indicators utilizing dynamic linear stroke gradients (Slate Blue `#38BDF8` to Electric Violet `#8B5CF6`).

### Input Fields & Controls
- **Form Inputs**: Translucent background `rgba(15, 23, 42, 0.7)` with `1px solid rgba(255, 255, 255, 0.1)`. Focus state transitions borders to `#6366F1` with an outer micro-glow (`0 0 0 3px rgba(99, 102, 241, 0.2)`).
- **Checkboxes & Radios**: Custom square/pill selectors filled with deep violet accents when active, featuring inset micro-contrast ticks.

### Lists & Queue Boards
- **Dynamic List Rows**: Separated by transparent gaps (`0.5rem`) rather than hard divider lines. Hovering over row items applies an ambient backdrop slide transition (`rgba(255, 255, 255, 0.03)` to `rgba(99, 102, 241, 0.08)`).