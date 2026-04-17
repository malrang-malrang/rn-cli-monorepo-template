# Dependency Ownership Guide

## Principle

Each workspace package should declare the libraries it directly uses.
The root workspace should only own app-shell and tooling dependencies.

## Ownership rules

### Root `package.json`

Use the root package for:

- React Native app-shell libraries
- Navigation and native bootstrapping
- Build, lint, test, and workspace tooling

Current root-owned runtime libraries:

- `@react-navigation/native`
- `@react-navigation/native-stack`
- `react-native-safe-area-context`
- `react-native-screens`
- `react`
- `react-native`

### `packages/design-system`

Use this package for:

- UI primitives
- assets and generated resource maps
- implementation details owned by the design system

Current DesignSystem-owned runtime libraries:

- `react-native-haptic-feedback`

Host-provided peers:

- `react`
- `react-native`
- `react-native-safe-area-context`

### `packages/feature-template`

Use feature packages for:

- feature-specific runtime libraries
- validation, date, query, and business helpers used only by that feature

Current feature-template owned runtime libraries:

- `@workspace/design-system`

Host-provided peers:

- `react`
- `react-native`

## Decision checklist

Add a library to a package when:

- that package imports it directly
- the library represents implementation detail owned by that package
- removing the package should also remove the library

Keep a library in root when:

- it configures the app shell
- it requires app-wide native setup
- multiple packages should not independently own its version

Use `peerDependencies` when:

- the host app must provide a shared runtime
- the package should not install its own separate copy
- version alignment matters across the workspace

## Current examples

- `react-native-haptic-feedback` belongs to `DesignSystem` because toast haptics are a design-system behavior.
- `@react-navigation/native` belongs to the app shell because navigation is app composition, not feature logic.
- `@workspace/design-system` belongs to `feature-template` because the feature consumes shared UI primitives from that package.
