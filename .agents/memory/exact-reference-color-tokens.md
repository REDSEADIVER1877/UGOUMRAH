---
name: Exact-reference color tokens vs shadcn theme
description: How to add pixel-exact hex/rgba design-spec colors without breaking the existing shadcn HSL theme system.
---

When a user supplies an exact design reference (image + hex/rgba spec) for one page or section, add a dedicated, separately-namespaced set of CSS custom properties (e.g. a `--home-*` prefix) rather than editing or reusing the existing shadcn theme tokens (`--background`, `--foreground`, etc., consumed as `hsl(var(--x))`).

**Why:** shadcn tokens are HSL-channel triples shared across the whole app (light/dark/brand themes, every other page and component). Overwriting them to hit one page's exact hex values would shift colors everywhere else and fight the existing theme-switching system. A separate raw-hex/rgba namespace lets the new page match the reference exactly while leaving the shared theme untouched.

**How to apply:** define the new tokens once (e.g. in the global stylesheet under a clearly-named block/comment), consume them directly as `var(--home-bg-primary)` etc. (not wrapped in `hsl()`, since they're already full color values), and keep new components on this namespace consistently instead of mixing it with the shadcn tokens. If the exact-reference design later gets adopted app-wide, that's a deliberate follow-up migration, not an incidental side effect of this change.
