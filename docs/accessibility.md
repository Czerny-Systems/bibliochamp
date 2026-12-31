# Bibliochamp Accessibility

The arena should be playable by as many people as possible, including
players using keyboards, screen readers, reduced motion, or no sound.

## Shipped

- **Semantic structure:** real buttons for choices and actions, labelled
  form fields in setup, profile, study, and settings, tables for
  leaderboard and history, headings in reading order.
- **Choice labelling:** each answer button announces its letter, text, and
  eliminated state (`aria-label`), so the steal board state is not
  colour-only.
- **Visible focus:** a gold `:focus-visible` outline on interactive
  elements, never removed.
- **No colour-only meaning:** correct and wrong states add check marks and
  text; attempt pips pair with "attempts left" text; demo rows carry a Demo
  badge, not just a tint.
- **Sound is optional:** every audio cue has a visible equivalent (steal
  banner, timer text, result banner). Mute loses atmosphere only.
- **Reduced motion:** capture tooling and the theme respect
  `prefers-reduced-motion`; animation is decorative, never informational.
- **Responsive, mobile first:** layout stacks from phone to desktop, tap
  targets are full-width choice plates, text scales with clamp-based type.
- **Contrast:** measured on the neumorphic surface `#0e1a4a`: ink 14.75:1,
  dim 10.51:1, faint 7.09:1, gold-300 12.35:1; text on gold buttons
  9.82:1. Depth shadows are decoration; readability never depends on them.

## Known gaps

- No formal WCAG audit or VPAT has been performed; do not claim compliance
  levels Bibliochamp has not been assessed against.
- Charts (accuracy donut, score bars) need text equivalents beyond their
  labels; profile stats tables partially cover this.
- The bracket is a visual grid; a list-based reading order exists in the
  DOM but has not been screen-reader tested end to end.
- Timer pressure can be disabled (timer off is the default), which is the
  correct accommodation, but per-player timer settings in pass-and-play do
  not exist.

## Standard for changes

New views ship with labelled controls, visible focus, non-colour state
indicators, and a phone-viewport check. Screenshot captures include phone
views so regressions are visible in review. Accessibility fixes are product
fixes, not polish, and belong in the changelog.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
