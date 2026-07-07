---
name: Reference image beats verbose spec
description: How to reconcile a user-provided mockup image against a conflicting text spec for the same component
---

When a UGOUmrah component request ships BOTH a reference mockup image and a long
text specification, and they disagree on layout/structure, follow the **image**.

**Why:** For Component 02 (Fullscreen Journey Navigation overlay) the text spec
described a 3-zone desktop layout (left 24% / center 52% / right 24% with a
dedicated right quick-actions panel). The reference image the user "created
together" instead used a 2-zone layout: left rail (logo + nav + quick actions +
photo quote card) and a main area (heading + Saudi map + a bottom row holding the
trust badges and the Quran quote card). The user explicitly said to follow the
visual we built together, so the image is the source of truth.

**How to apply:** Build to the image. A code reviewer may flag the deviation from
the text spec as an "objective miss" — that is expected and not a bug; note the
deliberate choice rather than reworking to the spec.
