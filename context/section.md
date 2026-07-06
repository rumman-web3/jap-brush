# Kumano Brush — Website Layout & Animation PRD

**Theme:** Japanese Luxury • Cinematic Storytelling • Scroll-Driven Experience

The site should not feel like scrolling through sections. It should feel like watching a slow, beautifully directed film where every scroll advances the story.

---

# Overall Scroll Journey

```
Hero
↓
Introduction
↓
The Story of Kumano
↓
The Artisans
↓
Crafting Process
↓
Brush Collection
↓
Materials
↓
Why Kumano
↓
Gallery
↓
CTA
↓
Footer
```

Each section occupies **100–150vh**. Major storytelling sections are pinned while the narrative unfolds.

---

# 1. Hero (100vh)

## Layout

```
-----------------------------------------------
Navbar

                Human Image

Large Heading

Description

CTA

Scroll Indicator
-----------------------------------------------
```

## Entry Animation

* Screen starts completely black.
* Ambient paper texture fades in.
* Human portrait is revealed by a moving light instead of opacity.
* Brush appears last.
* Powder particles begin drifting.
* Background ink strokes slowly emerge.
* Heading reveals line-by-line.
* CTA slides upward with a subtle fade.

Duration: **2.5–3 seconds**

## Continuous Animation

* 5-layer parallax (background, ink, human, brush, particles).
* Slow floating camera drift.
* Powder particles react slightly to cursor movement.
* Brush catches a faint highlight every 12–15 seconds.
* Hair moves almost imperceptibly.

## Scroll Exit

* Hero pins.
* Camera slowly zooms toward the brush.
* Text fades away.
* Brush fills more of the screen.
* Powder expands and becomes the transition into the next section.

---

# 2. Introduction — "Every Stroke Has a Soul"

## Layout

```
Large Quote

Small Description

Large Portrait
```

## Animation

* Quote reveals word by word.
* Portrait scales from 105% to 100%.
* Paper texture fades in.
* Background slowly brightens.

---

# 3. The Story of Kumano (Pinned)

## Layout

```
Text             Timeline

Image
```

## Animation

Pinned for approximately **250vh**.

As the user scrolls:

* Timeline progresses.
* Images crossfade.
* Japanese map slowly appears.
* Years animate upward.
* Camera gently pans across archival images.
* Background transitions from dark ink to textured paper.

---

# 4. The Artisans

## Layout

```
Portrait

Story

Portrait

Story
```

Alternating left/right.

## Animation

* Portraits slide upward.
* Brush particles drift around the edges.
* Names reveal with a masking effect.
* Background subtly shifts between warm charcoal tones.

---

# 5. Crafting Process (Pinned)

## Layout

```
Large Center Brush

Steps around it
```

## Scroll Story

1. Wood selection
2. Hair preparation
3. Bundle formation
4. Handle carving
5. Assembly
6. Finishing
7. Inspection

## Animation

Each scroll step:

* Brush rotates 15–20°.
* Relevant part glows subtly.
* Step number morphs.
* Supporting images slide in from the side.
* Powder transforms into wood dust, then disappears.

---

# 6. Brush Collection

## Layout

Horizontal gallery.

```
Brush
Brush
Brush
Brush
Brush
```

## Animation

Pinned horizontal scrolling.

* Brushes move left as the user scrolls.
* Hover lifts the brush slightly.
* Handle catches a soft highlight.
* Name fades upward.
* Background darkens between products.

---

# 7. Materials

## Layout

```
Wood

Hair

Craft

Metal Ferrule
```

Large editorial cards.

## Animation

Cards stack vertically.

Each card:

* Slides upward.
* Macro texture zooms in.
* Text fades after the image settles.
* Divider lines grow from left to right.

---

# 8. Why Kumano

## Layout

Three premium cards.

```
Handmade

Precision

Tradition
```

## Animation

* Cards rotate gently into place (≈3°).
* Borders draw themselves.
* Icons appear with an ink-reveal effect.
* Hover slightly raises the card.

---

# 9. Gallery (Pinned)

## Layout

Large masonry composition.

```
Large

Small Small

Large

Wide
```

## Animation

* Images move at different speeds (parallax).
* Slow Ken Burns zoom.
* Ink overlays drift across transitions.
* Background subtly breathes.

---

# 10. CTA

## Layout

Minimal.

```
Large Heading

Button
```

## Animation

* Background gradually brightens.
* Heading rises from below.
* Button border draws itself.
* Small floating particles continue.

---

# 11. Footer

## Layout

Large logo.

Navigation.

Social links.

Japanese seal.

## Animation

* Fade upward.
* Thin divider line grows across the width.
* Logo settles with a gentle scale-in.
* Background becomes almost pure black.

---

# Navbar Behavior

## Initial

* Transparent.
* White logo.
* White links.

## After 80px

* Dark translucent background.
* 12px backdrop blur.
* Logo scales to 90%.
* Navigation compresses slightly.

---

# Scroll Transition Rules

Every section should transition using one of these techniques:

* Ink stroke wipe
* Powder dissolve
* Soft fade through darkness
* Camera push
* Brush stroke mask
* Paper texture reveal

Avoid hard cuts between sections.

---

# Motion Language

Everything should feel handcrafted:

* Slow easing (`power2.out`, `power3.inOut`)
* No elastic or bounce animations
* Gentle camera movement
* Long durations (0.8–2.5s)
* Animations overlap naturally rather than starting and stopping together

---

# Performance Guidelines

* Use `transform` and `opacity` only for animations.
* Synchronize **GSAP ScrollTrigger** with **Lenis** using a single `requestAnimationFrame`.
* Keep image assets in **AVIF** where possible.
* Disable complex particle effects and camera drift for `prefers-reduced-motion`.
* Lazy-load all sections below the hero.
* Maintain **60 FPS** on modern desktop hardware.

## Desired Emotional Journey

1. **Curiosity** — a dramatic first impression.
2. **Wonder** — craftsmanship revealed through motion.
3. **Respect** — understanding the heritage behind the brushes.
4. **Desire** — appreciating the product as an art object.
5. **Trust** — confidence in the brand's authenticity.
6. **Action** — a calm, elegant invitation to explore further rather than an aggressive sales pitch.
