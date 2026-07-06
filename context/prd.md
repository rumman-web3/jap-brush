# PRD — Hero Section (Kumano Brush)

## Cinematic Human × Brush Experience

---

# Goal

Create one of the most memorable luxury hero sections on the web.

The visitor should immediately understand:

> **This isn't a makeup website.**
>
> **This is a story about Japanese craftsmanship.**

The hero should feel like watching the opening scene of a luxury perfume commercial.

Inspired by:

- Rephr
- Apple
- Aesop
- Dior Beauty
- Issey Miyake
- Japanese Cinema
- Slow luxury advertisements

---

# Hero Layout

```
---------------------------------------------------

          Transparent Navbar

---------------------------------------------------

          Background Image (Full Screen)

              Human + Brush

          Left Content
          • Small Label
          • Huge Heading
          • Description
          • CTA

---------------------------------------------------

Scroll Indicator

---------------------------------------------------
```

Height

```
100vh
```

Background

```
cover
center
fixed illusion
```

---

# Background Composition

The background image fills the entire screen.

It is not a product photo.

It is a cinematic artwork.

Composition:

- Human occupies right 60%
- Left side intentionally empty for typography
- Brush enters from lower left toward the face
- Powder particles float across the screen
- Japanese ink strokes blend into the background
- Warm spotlight illuminates the face
- Background fades into textured black paper

The image should feel like a movie poster rather than a product advertisement.

---

# Human Direction

The model should wear a matte black kimono-inspired outfit.

Hair tied naturally.

Eyes closed.

Relaxed facial expression.

The brush gently touches the cheek.

No smile.

No makeup-heavy fashion look.

Minimal jewelry.

The emotion should communicate:

Serenity

Confidence

Craftsmanship

Elegance

---

# Brush Direction

Premium Kumano brush.

Dark walnut wooden handle.

Black ferrule.

Soft natural white bristles.

Brush angled diagonally.

The brush becomes the visual focus.

Lighting should create subtle highlights along the handle.

---

# Lighting

Single cinematic key light.

Soft rim light behind the model.

Warm golden highlights.

Very dark shadows.

Almost black environment.

Luxury beauty photography style.

---

# Color Mood

Mostly black.

Dark charcoal.

Warm brown.

Natural wood.

Ivory powder.

Very subtle gold reflections.

Nothing saturated.

---

# Texture

Background includes:

Japanese ink brush strokes

Washi paper grain

Floating powder particles

Tiny dust

Soft smoke

Everything layered.

---

# Hero Animations

## Page Load

Entire page fades from complete black.

Ambient sound optional.

Background slowly becomes visible.

No sudden animation.

Duration

```
2 seconds
```

---

## Human Reveal

The human fades in through lighting rather than opacity.

Face appears first.

Then shoulder.

Then hand.

Then brush.

Everything revealed through moving light.

---

## Powder Animation

Tiny powder particles continuously float.

Particles respond to cursor movement.

Movement is almost imperceptible.

Never distracting.

---

## Brush Glow

Tiny specular highlight slowly travels along the wooden handle.

Loops every 12–15 seconds.

Very subtle.

---

## Ink Background

Large Japanese ink stroke slowly shifts.

Movement less than 20px.

Creates breathing effect.

Almost impossible to notice consciously.

---

## Camera Movement

Entire hero has a cinematic floating camera.

Translate

```
X ±10px

Y ±8px

Rotation ±0.4°
```

Very slow.

Feels handheld.

---

## Mouse Interaction

Mouse moves

↓

Background shifts

↓

Human shifts

↓

Brush shifts

↓

Particles shift

↓

Typography barely moves

Five layers.

Depth created using parallax.

---

## Scroll Animation

At first scroll:

Camera pushes toward the face.

Scale

```
100%

↓

112%
```

Brush becomes larger.

Particles accelerate.

Typography fades.

The visitor feels pulled into the artwork.

---

## Transition

Brush crosses the viewport.

Its movement becomes the transition into the next section.

The powder transforms into the background texture of the next section.

Nothing cuts abruptly.

---

# Hero Copy Placement

Left aligned.

Maximum width

```
520px
```

Vertical center.

Large spacing.

No glass backgrounds.

No cards.

Only typography.

---

# Typography

Eyebrow

Small uppercase

Wide letter spacing.

Heading

Very large.

80–120px desktop.

Elegant serif.

Description

Simple sans-serif.

Maximum three lines.

CTA

Minimal underline animation.

---

# Navbar Behavior

Transparent initially.

Logo white.

Menu white.

After scrolling 80px:

Dark translucent background.

Blur

12px.

Logo shrinks slightly.

---

# Scroll Indicator

Bottom left.

Thin vertical line.

Small text

```
SCROLL
```

Animated slowly.

Never loops aggressively.

---

# Performance Targets

- 60 FPS animations
- GPU-accelerated transforms only
- No layout shifts
- AVIF hero image under 700 KB
- Lazy-load all below-the-fold assets
- GSAP + Lenis synchronized via `requestAnimationFrame`
- Respect `prefers-reduced-motion` by disabling camera drift, particle movement, and parallax

---

# Technical Stack

- **GSAP**: timelines, ScrollTrigger, staggered reveals
- **Lenis**: smooth scrolling synchronized with GSAP
- **Framer Motion**: CTA hover and micro-interactions only
- **CSS Variables**: color and spacing tokens
- **Intersection Observer**: trigger non-scroll-bound animations
- **React**: isolated Hero component with reusable animation hooks

---

# Visual Experience Summary

The visitor lands on a nearly black screen. As the page breathes to life, a serene model holding a handcrafted Kumano brush emerges from the shadows. Powder drifts gently across the frame while subtle ink textures move in the background. The camera floats almost imperceptibly, creating depth. As the user scrolls, the camera glides toward the brush, the typography dissolves, and the brush stroke seamlessly transitions into the next section—making the hero feel less like a webpage and more like the opening shot of a luxury film.
