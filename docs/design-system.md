# Bibliochamp Design System: Sapphire Neumorphism and Gold

Jerathel's direction (2026-12-31): "I want some neumorphism. Input fields
need to look pressed in and buttons pressed out. Also, I see other isolated
colors, please keep the sapphire and gold all throughout."

## The rule

Two families only, everywhere: **sapphire** and **gold**, plus cream/ink
neutrals derived from them. No green correct states, no red wrong states,
no pink danger buttons, no multicolor emoji icons. Meaning that used to ride
on hue now rides on depth, glow, and labels:

- **Correct answer:** pressed-out plate, gold border and glow, "✓ Correct".
- **Wrong / eliminated answer:** pressed-in dim sapphire plate, strikethrough, "✕".
- **Win / completed / unlocked badge:** gold-filled chip with its label.
- **Loss badge:** dim sunken sapphire chip with its label.
- **Destructive action (Clear, Restart):** sunken sapphire, gold label.
  The words carry the warning, not a red fill.
- **Low timer:** bright gold pulse, never red.
- **Icons:** text glyphs (♛ ♕ ⚔ ★ ✦ ☰) colored gold by CSS, so they inherit
  the palette instead of importing emoji colors.

## Neumorphism

Surfaces are same-family sapphire (`--surface #0e1a4a`,
`--surface-raised #16286b`, `--surface-sunken #0a143d`) so the dual shadows
read as one material being pressed, not as drop shadows on glass.

- **Pressed out (raised):** buttons, cards, answer choices, chips/badges,
  player plates, book cells, nav pills, gold letter medallions.
  `--neu-raised`: light sapphire highlight top-left
  (`rgba(96,138,255,0.20)`), deep sapphire shadow bottom-right
  (`rgba(1,3,18,0.68)`), inset top edge light.
- **Pressed in (sunken):** every input, select, textarea, and search field,
  plus progress tracks, explanation panels, spent attempt pips, and the
  active nav pill. `--neu-inset` is the same light inverted.
- **Active press:** raised buttons and choices invert to inset while pressed
  (`:active`), gold buttons to `--neu-gold-inset`. The control visibly sinks.
- **Focus:** gold outline (`:focus-visible`, and inset fields add a gold
  border plus soft gold glow). Neumorphism never hides focus.

## Palette

| Token | Value | Role |
|---|---|---|
| `--sapphire-950` | `#04061c` | page floor |
| `--sapphire-900` | `#060b26` | page backdrop |
| `--sapphire-850` | `#0a1238` | deep panels, select options |
| `--surface-sunken` | `#0a143d` | pressed-in fields |
| `--surface` | `#0e1a4a` | card material |
| `--sapphire-700` | `#12205c` | mid sapphire |
| `--surface-raised` | `#16286b` | raised gradient top |
| `--sapphire-500` | `#2450c8` | sapphire accent |
| `--sapphire-glow` | `#4a76ff` | backdrop glow |
| `--sapphire-light` | `#8fb0ff` | borders, highlights |
| `--sapphire-pale` | `#bcd0ff` | sapphire badge text |
| `--gold-150` | `#ffe9b0` | gold gradient top |
| `--gold-200` | `#fff3cf` | brightest gold text |
| `--gold-300` | `#f6dc9a` | gold headings/values |
| `--gold-400` | `#eec25e` | primary gold |
| `--gold-500` | `#d9a832` | deep gold |
| `--gold-700` | `#9a7414` | gold shadow/border |
| `--gold-ink` | `#2a1d00` | text on gold |
| `--ink` | `#eef1ff` | primary text (cream-sapphire neutral) |
| `--ink-dim` | `#c3cdef` | secondary text |
| `--ink-faint` | `#9aa8d8` | metadata text |

## Contrast (measured, WCAG ratios)

On `--surface #0e1a4a`: `--ink` 14.75:1, `--ink-dim` 10.51:1,
`--ink-faint` 7.09:1, `--gold-300` 12.35:1, `--gold-400` 9.89:1.
`--gold-ink` on `--gold-400`: 9.82:1. All body text clears 4.5:1 with room;
neumorphic depth is decoration on top of readable text, never a substitute
for it.

## Enforcement

`python3 scripts/color-audit.py` scans the frontend, demo/hero assets, and
asset scripts, classifies every hex/rgba color by hue family, and fails on
anything outside sapphire (205–270°), gold (30–60°), or low-saturation
cream/ink neutrals. Run it before any release; a new isolated color fails
the audit instead of reaching Jerathel's eye.

Builder: Czerny Systems, https://www.czernysystems.com. Proprietary, all
rights reserved; see [LICENSE](../LICENSE).

## Long README principle

Every long Czerny Systems README carries a center-aligned, transparent,
subtly bouncing "Back to top" link at major part boundaries only, not
after every section: one where a reader finishing a big block (features,
game rules, question bank, architecture, API, deployment, packages) would
want a way home. Jerathel's principle and refinement (2026-12-31): a
button after every section is too redundant. GitHub strips CSS animation
in READMEs, so the bounce lives in an animated SVG asset
(`docs/assets/back-to-top.svg`, transparent background, gold arrow gently
bobbing over sapphire/gold text), linked to `#top` and centered.
Bibliochamp carries 10 across its 125 sections.
