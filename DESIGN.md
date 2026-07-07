---
name: Noclip
colors:
  surface: '#12140a'
  surface-dim: '#12140a'
  surface-bright: '#383a2e'
  surface-container-lowest: '#0d0f06'
  surface-container-low: '#1a1d12'
  surface-container: '#1e2116'
  surface-container-high: '#292b20'
  surface-container-highest: '#33362a'
  on-surface: '#e3e4d2'
  on-surface-variant: '#c5c9b0'
  inverse-surface: '#e3e4d2'
  inverse-on-surface: '#2f3226'
  outline: '#8f937c'
  outline-variant: '#444936'
  surface-tint: '#aed530'
  primary: '#feffec'
  on-primary: '#283500'
  primary-container: '#c8f04b'
  on-primary-container: '#556b00'
  inverse-primary: '#506600'
  secondary: '#c7bfff'
  on-secondary: '#2c009e'
  secondary-container: '#410bd7'
  on-secondary-container: '#b5abff'
  tertiary: '#fffdff'
  on-tertiary: '#273047'
  tertiary-container: '#d8e0ff'
  on-tertiary-container: '#5a637d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#caf24c'
  primary-fixed-dim: '#aed530'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#e5deff'
  secondary-fixed-dim: '#c7bfff'
  on-secondary-fixed: '#180064'
  on-secondary-fixed-variant: '#410bd7'
  tertiary-fixed: '#dae2ff'
  tertiary-fixed-dim: '#bec6e4'
  on-tertiary-fixed: '#121b31'
  on-tertiary-fixed-variant: '#3e465f'
  background: '#12140a'
  on-background: '#e3e4d2'
  surface-variant: '#33362a'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-sm:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  technical-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
  technical-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1440px
  gutter: 24px
---

## Brand & Style
The brand personality is raw, industrial, and high-performance, reflecting an indie-game studio aesthetic that prioritizes speed and technical transparency. It avoids the polished, safe corporate "slickness" of mainstream cloud services in favor of a technical, hardware-inspired interface. 

The design style is **Brutalist-Modern**. It utilizes flat, opaque surfaces, crisp 1px borders, and high-contrast color pairings. The UI should feel like a developer tool repurposed for gamers—utilitarian, efficient, and unapologetically digital. All depth is communicated through distinct surface colors and sharp strokes rather than shadows or blurs.

## Colors
The palette is built on a "Void and Acid" concept. The background is a near-black warm charcoal, providing a high-contrast foundation for the **Acid Lime** primary accent. This primary color is reserved strictly for high-priority actions and active system states. 

The **Deep Violet** serves as a secondary accent to differentiate passive information like queue status or category tags from interactive elements. Surface containers use a slightly elevated charcoal to create subtle separation from the background.

## Typography
The typographic hierarchy is built on three pillars: **Space Grotesk** for wide, technical headings that command attention; **Inter** for legible, neutral communication in the body and descriptions; and **JetBrains Mono** for all machine-readable data, timers, and telemetry.

Headings should use tight tracking and bold weights to reinforce the industrial look. Technical data (FPS, Latency, Timers) should always use the monospaced font to prevent horizontal shifting during value updates.

## Layout & Spacing
The layout uses a **fixed-column grid** on desktop (12 columns) and a **fluid grid** on mobile (4 columns). Spacing is strictly based on a 4px baseline to maintain a tight, mathematical feel. 

Margins and gutters should remain consistent at 24px on desktop to ensure structural rigidity. On mobile, margins reduce to 16px. Content blocks should be separated by clear 40px or 64px vertical gaps to allow the dark background to provide breathing room between dense technical components.

## Elevation & Depth
Depth is created through **Tonal Layering** rather than shadows. 
1. **Level 0 (Background):** #0D0D0F - The base canvas.
2. **Level 1 (Cards/Surfaces):** #141416 - Used for content containers. These must feature the **1px diagonal grain texture** overlay to give them a tactile, physical presence.
3. **Level 2 (In-lay/Inputs):** #08080A - A darker shade used for recessed elements like text inputs or search bars.

All borders are 1px solid #2A2A2E. Do not use blurs, gradients, or soft shadows. The interface must feel flat and assembled from hardware-like parts.

## Shapes
The design system uses a "Restrained Rounding" logic. While the primary roundedness is set to 1 (Soft), specific component types have hard-coded radii to maintain visual hierarchy:
- **Large containers and cards** use an 8px radius for a solid, framed look.
- **Buttons** use a 6px radius, creating a tighter, more interactive feel.
- **Badges and technical tags** use a 4px radius, nearly sharp, to denote their status as small, precise data points.

## Components

### Buttons
- **Primary:** Filled #C8F04B with black (#000000) text. No shadow. On hover, the color shifts to a slightly brighter lime.
- **Ghost:** 1px #2A2A2E border with White text. On hover, the background fills with #141416 and the border brightens to #6B6B72.
- **Size:** Buttons should have a height of 44px for primary actions, using `label-caps` for text.

### Cards
All cards must include the diagonal grain texture. They are defined by a #2A2A2E border and #141416 background. Title text within cards should be Space Grotesk.

### Technical Badges
Small, 24px height tags. Background: #6B4FFF (Deep Violet) or #2A2A2E (Muted). Text: JetBrains Mono. These are used for "Ping," "Resolution," or "Queue Position."

### Input Fields
Recessed #08080A background with a 1px #2A2A2E border. Text color is White (#F0F0F5), and labels use the `technical-sm` style above the field. Focus state replaces the gray border with a 1px #C8F04B border.

### Progress Bars & Sliders
Track: #2A2A2E. Fill: #C8F04B. High-contrast, no rounding on the fill itself to keep it looking like a digital gauge.

### Session Timers
Always displayed in JetBrains Mono. If a session is ending, the text color should switch to #C8F04B.