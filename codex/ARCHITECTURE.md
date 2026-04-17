# Modular React Native Workspace

## Workspace shape

- `src`: app shell and composition only
- `packages/design-system`: shared UI primitives, assets, and design tokens
- `packages/feature-template`: example feature module with Feature Layer + Clean Architecture
- `codex`: Codex-authored docs and project notes

## Architectural rules

1. The app shell composes modules and owns cross-cutting setup.
2. Each feature package manages its own `presentation`, `domain`, and `data` layers.
3. Shared visual assets and UI primitives live in `DesignSystem`.
4. Modules can declare different dependencies in their own `package.json`.
5. Native libraries should still be version-aligned at the app level when possible.

## Import style

Use package-like aliases instead of long relative paths.

```ts
import { Button, Image } from 'DesignSystem';
import {
  FeatureTemplateOverviewSection,
  GetFeatureTemplateOverviewUseCase,
} from 'FeatureTemplate';
```
