# Kumano Brush — Color Palette PRD

## Theme: Japanese Luxury • Handmade • Timeless

The palette should evoke traditional Japanese craftsmanship rather than cosmetics. Think of charred wood, washi paper, sumi ink, aged bronze, and natural brush fibers. Every color should feel tactile and understated.

---

# Primary Colors

| Token       | Hex       | Usage                  |
| ----------- | --------- | ---------------------- |
| Ink Black   | `#0D0C0B` | Main background        |
| Charcoal    | `#171514` | Secondary backgrounds  |
| Deep Brown  | `#231D1A` | Section transitions    |
| Burnt Umber | `#3A2D26` | Cards, subtle surfaces |
| Walnut Wood | `#5C4637` | Brush handles, accents |

---

# Neutral Colors

| Token       | Hex       | Usage              |
| ----------- | --------- | ------------------ |
| Washi White | `#F6F2EB` | Main text on dark  |
| Soft Ivory  | `#E8DFCF` | Secondary headings |
| Warm Linen  | `#D8CCBA` | Body text          |
| Stone Grey  | `#A69A8A` | Captions           |
| Ash Grey    | `#746B63` | Muted elements     |

---

# Accent Colors

These should be used very sparingly (under 5% of the interface).

| Token           | Hex       | Usage                           |
| --------------- | --------- | ------------------------------- |
| Antique Gold    | `#B38A4A` | Hover states, premium accents   |
| Bronze          | `#8C6745` | Icons, separators               |
| Vermillion Seal | `#9F2F22` | Japanese stamp, tiny highlights |

---

# Background Hierarchy

```text
Hero
#0D0C0B

↓

Section 2
#171514

↓

Section 3
#231D1A

↓

Section 4
#171514

↓

Footer
#090909
```

This subtle variation prevents the page from feeling flat while maintaining a cohesive dark aesthetic.

---

# Text Hierarchy

| Element         | Color     |
| --------------- | --------- |
| Hero Heading    | `#F6F2EB` |
| Section Heading | `#F6F2EB` |
| Body Text       | `#D8CCBA` |
| Captions        | `#A69A8A` |
| Disabled        | `#746B63` |

---

# Button Style

### Primary

Background

```text
Transparent
```

Border

```text
1px solid #F6F2EB
```

Text

```text
#F6F2EB
```

Hover

```text
Background → #F6F2EB
Text → #0D0C0B
```

---

### Secondary

Background

```text
#231D1A
```

Hover

```text
#3A2D26
```

---

# Divider Colors

```text
#2A2421
```

Opacity

```text
40%
```

Thin 1px lines only.

---

# Shadows

Avoid large blurred shadows.

Instead use subtle ambient shadows:

```css
0 20px 60px rgba(0,0,0,.18)
```

No glowing effects.

---

# Image Treatment

All photography should be color graded with:

- Warm brown highlights
- Slightly desaturated colors
- Deep black shadows
- Soft contrast
- Natural skin tones
- No cool blue tint

---

# Hover Effects

Buttons

```
White → Black inversion
```

Images

```
Scale 1.03

Brightness +4%

Contrast +3%
```

Cards

```
TranslateY(-6px)

Border becomes Antique Gold

Duration
400ms
```

---

# Glass Effects

None.

No glassmorphism.

No frosted backgrounds.

No neon glow.

---

# Gradient Usage

Gradients should be almost invisible and only used for atmosphere.

Example radial gradient for the hero:

```css
radial-gradient(
  circle at 70% 35%,
  rgba(179,138,74,0.08) 0%,
  rgba(13,12,11,0) 55%
)
```

This creates a warm spotlight behind the model without looking artificial.

---

# Japanese Design Details

Use these colors as tiny visual accents:

- **Hanko stamp:** `#9F2F22`
- **Brush stroke overlays:** `#2A2421`
- **Gold foil line:** `#B38A4A`
- **Paper texture tint:** `#E8DFCF` at 3–5% opacity

---

# Tailwind Theme Tokens

```ts
colors: {
  ink: "#0D0C0B",
  charcoal: "#171514",
  brown: "#231D1A",
  walnut: "#5C4637",

  ivory: "#F6F2EB",
  linen: "#D8CCBA",
  stone: "#A69A8A",

  gold: "#B38A4A",
  bronze: "#8C6745",
  vermillion: "#9F2F22",
}
```

## Overall Mood

The finished website should feel like a handcrafted Japanese object: restrained, elegant, and premium. Black and warm neutrals should dominate, while gold and vermillion appear only as quiet moments of emphasis, allowing the imagery and motion to remain the primary storytelling elements.
