---
name: Electric Watermelon
colors:
  surface: '#0d1515'
  surface-dim: '#0d1515'
  surface-bright: '#333b3b'
  surface-container-lowest: '#080f10'
  surface-container-low: '#151d1e'
  surface-container: '#192122'
  surface-container-high: '#232b2c'
  surface-container-highest: '#2e3637'
  on-surface: '#dce4e4'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#dce4e4'
  inverse-on-surface: '#2a3232'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dbe7'
  primary: '#e1fdff'
  on-primary: '#00363a'
  primary-container: '#00f2ff'
  on-primary-container: '#006a71'
  inverse-primary: '#00696f'
  secondary: '#ffabf3'
  on-secondary: '#5b005b'
  secondary-container: '#fe00fe'
  on-secondary-container: '#500050'
  tertiary: '#e4ffd6'
  on-tertiary: '#053900'
  tertiary-container: '#34fc0d'
  on-tertiary-container: '#106f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#74f5ff'
  primary-fixed-dim: '#00dbe7'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#ffd7f5'
  secondary-fixed-dim: '#ffabf3'
  on-secondary-fixed: '#380038'
  on-secondary-fixed-variant: '#810081'
  tertiary-fixed: '#79ff5b'
  tertiary-fixed-dim: '#2ae500'
  on-tertiary-fixed: '#022100'
  on-tertiary-fixed-variant: '#095300'
  background: '#0d1515'
  on-background: '#dce4e4'
  surface-variant: '#2e3637'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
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
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
This design system centers on a high-energy, digital-first aesthetic tailored for a contemporary female artist. The brand personality is electric, unapologetic, and creative, blending the raw edge of Cyberpunk with a playful "Watermelon" twist. 

The style is a hybrid of **Neon-Retro** and **Glassmorphism**. It utilizes a "Deep Dark" foundation to maximize the perceived luminance of the neon accents. Visual interest is generated through light-emissive properties, where components appear to be forged from colored gas and glass. The atmosphere should feel like a late-night digital studio—vibrant, focused, and immersive.

## Colors
The palette is a high-octane spectrum of neon primaries set against a near-black background (`#050505`). 

- **Neon Blue (#00f2ff):** The primary interaction color, used for links and primary actions.
- **Neon Pink (#ff00ff) & Neon Green (#39ff14):** These form the "Watermelon" signature. Pink serves as the "flesh" of the brand (secondary actions), while Green serves as the "rind" (success states and borders).
- **Neon Yellow (#fefe33):** Used sparingly for highlights and warnings.
- **Neon Red (#ff073a):** Reserved for errors or high-heat editorial moments.

To maintain accessibility, all neon colors must be accompanied by an outer glow (bloom) of the same hue to increase their visual footprint against the dark void.

## Typography
Typography is bold and structural. **Sora** provides a futuristic, geometric feel for headlines, while **Hanken Grotesk** ensures readability for long-form blog content. **JetBrains Mono** is introduced for labels and metadata to lean into the digital/tech aesthetic.

**Neon Glow Effect:** 
Headlines (Display and Headline levels) should implement a text-shadow stack:
1. `0 0 5px [color]`
2. `0 0 10px [color]`
3. `0 0 20px [color]`
This creates the "lit" appearance essential to the design system. Use Neon Pink for artist-focused headlines and Neon Blue for navigational headlines.

## Layout & Spacing
The layout follows a **fluid grid** model with generous margins to allow the neon elements "room to breathe." 

- **Desktop:** 12-column grid with a 1280px max-width container.
- **Mobile:** Single column with 16px side margins.
- **Rhythm:** An 8px base unit governs all padding and margins. 

Large-scale digital art pieces should often break the grid, using "bleed" layouts that extend to the edge of the viewport to emphasize the immersive nature of the portfolio. Spacing between sections should be significant (80px+) to prevent "light pollution" between different neon-colored components.

## Elevation & Depth
Depth is achieved through **luminosity and blur** rather than traditional shadows.

1.  **Base Layer:** The `#050505` background.
2.  **Mid Layer (Surfaces):** Cards and containers use `#121212` with a 1px border in a low-opacity version of the primary or secondary color (e.g., Pink at 20% opacity).
3.  **Top Layer (Interactive):** Elements that are hovered or active gain a "Bloom" effect—a heavy back-glow that bleeds onto the surface beneath it.
4.  **Watermelon Patterns:** Subtle, dark-on-dark textures resembling watermelon seeds or rind stripes can be used as fixed background elements with a 3% opacity to add tactile grit to the digital space.

## Shapes
The system uses **Soft (1)** roundedness. While the overall vibe is "sharp" and digital, a subtle 0.25rem (4px) radius on buttons and 0.75rem (12px) on cards prevents the UI from feeling overly aggressive or dated. 

For a "Watermelon" reference, specific decorative elements (like category chips or image masks) can utilize an asymmetrical "Seed" shape—rounded on one end and pointed on the other.

## Components
- **Buttons:** 
  - *Primary:* Solid Neon Blue background with Black text. No shadow, but a heavy 10px blue outer glow on hover.
  - *Secondary (Watermelon):* Neon Pink border, transparent background, Pink text. Transitions to solid Pink on hover.
- **Input Fields:** Dark background with a 1px Neon Green "Rind" border. On focus, the border glows intensely.
- **Cards:** Glassmorphic effect. Background: `rgba(18, 18, 18, 0.8)` with a `backdrop-filter: blur(10px)`.
- **Chips:** Small, pill-shaped labels using **JetBrains Mono**. Use Neon Green for "New" tags and Neon Yellow for "Featured."
- **Navigation:** Top-aligned, fixed position. Use a "Watermelon Slice" separator (a small pink-to-green gradient line) underneath the active menu item.
- **Art Feed:** Use masonry layouts for portfolio items, with each image frame emitting a subtle white or colored glow based on the dominant color of the artwork.