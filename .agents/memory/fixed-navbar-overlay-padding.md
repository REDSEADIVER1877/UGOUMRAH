---
name: Fixed glass Navbar overlay padding
description: A fixed/transparent-over-hero Navbar needs page-level top padding on non-hero routes, or content underneath gets clipped.
---

When a Navbar is made `fixed` so it can render transparent over a full-screen hero image (crossfading to a glass bar on scroll), it stacks on top of page content on every other route since there's no hero there to visually "reserve" the space.

**Why:** the fixed positioning removes the Navbar from document flow. Only the hero-bearing route (typically the homepage) accounts for the Navbar's height inside its own hero padding — every other page needs it added back at the layout level, or the top of that page's content renders underneath the bar.

**How to apply:** in the shared page shell (e.g. `PageLayout`), conditionally add top padding to `main` equal to the Navbar's collapsed/glass height, skipped only on the route(s) that own a full-bleed hero designed to sit under the transparent Navbar state.
