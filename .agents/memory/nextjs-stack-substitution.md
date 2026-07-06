---
name: Next.js stack requests in this monorepo
description: What to do when a user's brief specifies Next.js/React Router/other unsupported frameworks
---

This monorepo's artifact scaffolds only support react-vite (client) or Express (API) artifacts — there is no Next.js scaffold, and routing uses `wouter`, not `react-router`/Next `App Router`.

**Why:** the `artifacts` skill and `react-vite` skill define the only supported web artifact stacks. Introducing Next.js would mean hand-rolling a scaffold outside the supported skill set, losing the standard dev/build/deploy wiring (PORT/BASE_PATH, artifact.toml services, proxy routing).

**How to apply:** when a brief requests Next.js, React Router, or similar, translate the architecture concepts (routing, layouts, data fetching patterns) into react-vite + wouter equivalents, build with the supported stack, and explicitly tell the user about the substitution in the final summary rather than silently deviating or trying to install Next.js into the monorepo.
