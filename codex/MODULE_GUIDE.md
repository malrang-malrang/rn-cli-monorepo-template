# Module Guide

## Adding a new feature package

1. Create `packages/feature-<name>/package.json`
2. Add `src/presentation`, `src/domain`, and `src/data`
3. Export only the public API from `src/index.ts`
4. Register an alias in:
   - `tsconfig.json`
   - `metro.config.js`
   - `jest.config.js`
5. Compose the module from the app shell

## DesignSystem usage

The design system is intentionally consumed like a library.

```ts
import { Button, Image, colors, fonts } from 'DesignSystem';
```

This keeps app and feature code independent from the internal folder structure.
