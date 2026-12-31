# Bibliochamp Publishing Checklist

Jerathel intends to publish Bibliochamp in the near future (2026-12-31).
This is the honest distance between the current v1.0.0 build and a public
launch. Nothing here is claimed done until it is verified done.

## Already in place

- [x] Playable web arena: pass-and-play, vs CPU, championship bracket,
      daily verse/topic/reflection/challenge, study library, 66-book map.
- [x] 330 authored questions, 5 per book across all 66 books, each with a
      nine-part explanation.
- [x] Sapphire neumorphism + gold design system, color audit script
      (`scripts/color-audit.py`), measured contrast, gold focus rings,
      44px+ touch targets, phone and desktop layouts.
- [x] Synthesized soundtrack and win/lose tones, mute and volume.
- [x] ASP.NET Core API (157 routes), server-authoritative scoring/steal,
      hidden answers, idempotency, demo auth labelled as demo.
- [x] Proprietary All Rights Reserved license; name search-checked clear
      (not trademark clearance).
- [x] GitHub release v1.0.0 and public npm/NuGet packages.

## Required before public launch

- [ ] **Trademark clearance** for "Bibliochamp" (attorney search, USPTO),
      plus domain and app-store name availability.
- [ ] **Deployment:** production hosting for web + API, TLS, custom domain,
      environment secrets in a secret manager, backups, monitoring, and a
      rollback plan. Nothing is deployed today.
- [ ] **Real accounts:** replace demo auth with production identity
      (OIDC/JWT), password reset, account deletion, privacy policy, terms.
- [ ] **PostgreSQL persistence** behind the store interface, with
      migrations; today the API seeds demo data in memory and the web app
      persists locally.
- [ ] **Realtime online play:** SignalR (or equivalent) matchmaking,
      reconnection, anti-cheat review. Today online play is modelled, not
      live; pass-and-play and CPU are the shipped modes.
- [ ] **Question-bank review:** theological/editorial pass over all 330
      explanations, verse-text licensing check for any translation quoted
      beyond public-domain text, and a content-update pipeline.
- [ ] **Accessibility audit:** formal WCAG check (screen reader pass on
      bracket and charts), VPAT only if assessed. No compliance claim
      until then.
- [ ] **Store packaging if mobile:** PWA manifest/icons/splash or native
      wrappers, Apple/Google developer accounts, store listings,
      screenshots per store spec, age rating, privacy labels.
- [ ] **Payments only if monetized:** Stripe with webhook-validated
      entitlements; no fake checkout, ever.
- [ ] **Legal pages:** privacy, terms, content/licensing statement,
      support contact, all in the sapphire/gold theme.
- [ ] **Release discipline:** version bump beyond 1.0.0, changelog entry,
      color audit + tests + build green in CI, fresh screenshots/demo,
      Jerathel's own click-through verdict before anything goes live.

## Nice to have after launch

- [ ] Seasons with real leaderboards, church/group leagues, tournaments.
- [ ] More questions per book (target 10+), difficulty calibration from
      real answer data.
- [ ] Additional translations under license, audio narration, languages.

Builder: Czerny Systems, https://www.czernysystems.com. Proprietary, all
rights reserved; see [LICENSE](../LICENSE).
