# Engineering Guidelines & Architecture

## Philosophy

This project follows a **Token-First, Atomic Architecture**. The goal is to generate framework-agnostic UI components where design decisions (tokens) are decoupled from structural logic (components).

### Core Principles

1. **Deterministic Generation**: Code output is predictable based on input configuration. We do not use LLMs for structural code generation to ensure compilation safety.
2. **Runtime Theming**: Components must rely on CSS Variables (Custom Properties) for styling, never hardcoded values. This allows for instant theme switching and sub-theming (light/dark/high-contrast).
3. **Atomic Composition**: Complex components (Organisms) must be composed of smaller components (Atoms/Molecules).
   - *Example*: `CheckboxGroup` (Molecule) imports and orchestrates `Checkbox` (Atom).
4. **Framework Agnostic**: The core logic is pure TypeScript/Node.js, capable of outputting code for any target framework.
5. **Accessibility First**: All components must meet WCAG 2.1 AA standards with proper ARIA attributes, keyboard navigation, and screen reader support.

---

## Documentation Standards

### JSDoc/TSDoc Requirements

**All functions, classes, interfaces, and types MUST have comprehensive JSDoc comments.**

#### Function Documentation Template

```typescript
/**
 * Brief one-line description of what the function does
 * 
 * Detailed description explaining:
 * - Purpose and use case
 * - Important behavior or side effects
 * - Any assumptions or prerequisites
 * 
 * @param paramName - Description of parameter, including type constraints
 * @param optionalParam - Description (optional parameter)
 * @returns Description of return value and its structure
 * @throws {ErrorType} Description of when this error is thrown
 * 
 * @example
 * ```typescript
 * const result = functionName(arg1, arg2);
 * console.log(result); // Expected output
 * ```
 * 
 * @see {@link RelatedFunction} for related functionality
 * @since 1.0.0
 */
function functionName(paramName: string, optionalParam?: number): ReturnType {
  // Implementation
}
```

#### Class Documentation Template

```typescript
/**
 * Brief description of the class purpose
 * 
 * Detailed description of:
 * - What the class represents
 * - Main responsibilities
 * - Usage patterns
 * 
 * @example
 * ```typescript
 * const instance = new ClassName(config);
 * instance.method();
 * ```
 * 
 * @since 1.0.0
 */
class ClassName {
  /**
   * Description of the property
   * @private
   */
  private propertyName: string;

  /**
   * Constructor description
   * 
   * @param config - Configuration object
   * @throws {ValidationError} If configuration is invalid
   */
  constructor(config: Config) {
    // Implementation
  }

  /**
   * Method description
   * 
   * @param param - Parameter description
   * @returns Return value description
   */
  public method(param: string): void {
    // Implementation
  }
}
```

#### Interface/Type Documentation Template

```typescript
/**
 * Description of what this interface represents
 * 
 * @example
 * ```typescript
 * const obj: InterfaceName = {
 *   property: 'value'
 * };
 * ```
 */
interface InterfaceName {
  /** Description of property */
  property: string;
  
  /** Description of optional property */
  optionalProperty?: number;
  
  /**
   * Description of method
   * @param arg - Argument description
   * @returns Return description
   */
  method(arg: string): boolean;
}
```

### Documentation Tags Reference

| Tag | Purpose | Example |
|-----|---------|---------|
| `@param` | Document function parameters | `@param userId - The unique user identifier` |
| `@returns` | Document return value | `@returns The user object or null if not found` |
| `@throws` | Document exceptions | `@throws {ValidationError} If input is invalid` |
| `@example` | Provide usage examples | `@example const result = fn(arg);` |
| `@see` | Reference related items | `@see {@link OtherFunction}` |
| `@since` | Version when added | `@since 1.2.0` |
| `@deprecated` | Mark as deprecated | `@deprecated Use newFunction instead` |
| `@internal` | Mark as internal API | `@internal` |
| `@public` | Mark as public API | `@public` |
| `@private` | Mark as private | `@private` |
| `@readonly` | Mark as read-only | `@readonly` |
| `@async` | Mark as async function | `@async` |

### Code Comments Best Practices

1. **Why over What**: Explain *why* code exists, not *what* it does (code should be self-explanatory)
2. **Complex Logic**: Add inline comments for non-obvious algorithms or business logic
3. **TODOs**: Use `// TODO:` for future improvements, include ticket number if applicable
4. **FIXME**: Use `// FIXME:` for known issues that need addressing
5. **HACK**: Use `// HACK:` for temporary workarounds, explain why it's needed

```typescript
// ✅ GOOD: Explains WHY
// Using setTimeout to defer execution until after React's commit phase
// This prevents state updates during render which would cause warnings
setTimeout(() => updateState(newValue), 0);

// ❌ BAD: Explains WHAT (obvious from code)
// Set timeout to 0 and update state
setTimeout(() => updateState(newValue), 0);
```

---

## System Architecture

### Monorepo Structure

```
atomic-ds-generator/
├── packages/
│   ├── core/                    # Core generator logic and templates
│   │   ├── src/
│   │   │   ├── generator.ts     # Main generation logic
│   │   │   ├── types.ts         # Type definitions
│   │   │   ├── registry/        # Component registry
│   │   │   ├── templates/       # Component templates
│   │   │   │   ├── atoms/       # Atomic components
│   │   │   │   ├── molecules/   # Molecular components
│   │   │   │   └── organisms/   # Organism components
│   │   │   └── utils/           # Shared utilities
│   │   └── __tests__/           # Unit tests
│   └── tokens/                  # Design token schema and validation
│       ├── src/
│       │   ├── TokenService.ts  # Token management
│       │   ├── types.ts         # Token type definitions
│       │   ├── defaults.ts      # Default token values
│       │   ├── colorUtils.ts    # Color palette generation
│       │   ├── brandGenerator.ts # Brand token generation
│       │   ├── dtcg.ts          # DTCG export/import
│       │   └── validation.ts    # Token validation logic
│       └── __tests__/           # Unit tests
├── apps/
│   ├── generator-ui/            # Web-based UI for design system generation
│   │   ├── src/
│   │   │   ├── components/      # UI components
│   │   │   │   ├── brands/      # Brand management components
│   │   │   │   ├── tokens/      # Token editing components
│   │   │   │   ├── generator/   # Generation components
│   │   │   │   └── common/      # Shared UI components
│   │   │   ├── store/           # Zustand state management
│   │   │   ├── services/        # API services
│   │   │   ├── hooks/           # React Query hooks
│   │   │   ├── pages/           # Page components
│   │   │   └── types/           # TypeScript types
│   │   └── __tests__/           # Component tests
│   ├── storybook-react/         # React component verification
│   ├── storybook-angular/       # Angular component verification
│   └── storybook-web/           # Web Components verification
└── scripts/
    └── sync-components.ts       # Component generation script
```

### Data Flow

1. **Input**: User configures tokens in `generator-ui` or imports DTCG JSON
2. **Validation**: `packages/tokens` validates tokens against schema
3. **Transformation**: Tokens transformed into CSS variables via `TokenService`
4. **Generation**: `packages/core` uses templates to generate source code
5. **Output**:
   - **Preview**: Displayed in `generator-ui`
   - **Download**: ZIP file with complete design system
   - **Storybook**: Component verification and documentation

---

## Component Standards

### Design Tokens

Tokens are injected as Global CSS Variables. Components should **never** import token files directly or hardcode values.

```css
/* ✅ CORRECT */
.button {
  background: var(--ds-colors-primary-500);
  border-radius: var(--ds-border-radius-md);
  padding: var(--ds-spacing-2) var(--ds-spacing-4);
}

/* ❌ INCORRECT */
.button {
  background: #007bff;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
}
```

### Token Naming Convention

Follow hierarchical naming for CSS variables:

```css
--ds-{category}-{subcategory}-{property}-{variant}

Examples:
--ds-colors-primary-500
--ds-colors-semantic-text-primary
--ds-typography-fontSize-lg
--ds-spacing-4
--ds-border-radius-md
--ds-shadow-lg
```

### Atomic Design

- **Atoms**: Basic building blocks (Button, Input, Icon). No dependencies on other components.
- **Molecules**: Groups of atoms (SearchBox = Input + Button, FormField = Label + Input + Error).
- **Organisms**: Complex sections (Header, Card, Modal). May contain molecules and atoms.

---

## Testing Strategy

### Unit Tests (Vitest)

**Location**: `packages/*/src/__tests__/` and `apps/*/src/**/__tests__/`

**Coverage Goals**:
- **Core packages**: 80%+ coverage
- **UI components**: 70%+ coverage
- **Services/Stores**: 90%+ coverage

**Test Structure**:
```typescript
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('FeatureName', () => {
  beforeEach(() => {
    // Setup before each test
  });

  afterEach(() => {
    // Cleanup after each test
  });

  describe('Specific Functionality', () => {
    it('should do something specific', () => {
      // Arrange
      const input = 'test';
      
      // Act
      const result = functionUnderTest(input);
      
      // Assert
      expect(result).toBe('expected');
    });
  });
});
```

**Run Tests**:
```bash
# All tests
pnpm -r test

# Specific package
pnpm -F @atomic/generator-ui test

# Watch mode
pnpm -F @atomic/generator-ui test --watch

# Coverage
pnpm -F @atomic/generator-ui test:coverage

# UI mode
pnpm -F @atomic/generator-ui test:ui
```

---

## Code Quality Standards

### TypeScript Best Practices

1. **Strict Mode**: Always enabled
2. **No `any`**: Use `unknown` or proper types
3. **Explicit Return Types**: Always specify function return types
4. **Interfaces over Types**: Prefer interfaces for object shapes
5. **Const Assertions**: Use `as const` for literal types

```typescript
// ✅ GOOD
interface User {
  id: string;
  name: string;
}

function getUser(id: string): User | null {
  // Implementation
}

// ❌ BAD
function getUser(id: any): any {
  // Implementation
}
```

### File Organization

```typescript
// 1. Imports (external first, then internal)
import React from 'react';
import { useState } from 'react';
import { MyComponent } from './MyComponent';

// 2. Types and Interfaces
interface Props {
  // ...
}

// 3. Constants
const CONSTANT_VALUE = 'value';

// 4. Helper functions
function helperFunction() {
  // ...
}

// 5. Main component/class
export function Component(props: Props) {
  // ...
}

// 6. Exports (if not inline)
export { helperFunction };
```

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `ButtonGroup` |
| Functions | camelCase | `generateCode` |
| Variables | camelCase | `activeTheme` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRIES` |
| Interfaces | PascalCase | `DesignTokens` |
| Types | PascalCase | `ComponentType` |
| Enums | PascalCase | `ThemeMode` |
| Files | kebab-case | `brand-service.ts` |

---

## Development Workflow

### Adding a New Component

1. **Define types** in `packages/core/src/types.ts`
2. **Create template** in `packages/core/src/templates/{atoms|molecules|organisms}/`
3. **Register** in `packages/core/src/registry/`
4. **Write tests** in `packages/core/src/__tests__/`
5. **Generate** with `pnpm exec tsx scripts/sync-components.ts`
6. **Verify** in Storybook

### Monorepo Commands

```bash
# Install dependencies
pnpm install

# Development
pnpm dev                                    # All apps
pnpm -F @atomic/generator-ui dev           # Specific app

# Testing
pnpm -r test                               # All tests
pnpm -F @atomic/generator-ui test         # Specific package

# Building
pnpm -r build                              # All packages
pnpm -F @atomic/core build                # Specific package

# Component Generation
pnpm exec tsx scripts/sync-components.ts   # Generate all components
```

---

## Performance Optimization

### Bundle Size
- Tree-shaking enabled
- Code splitting for routes
- Dynamic imports for heavy components
- CSS optimization and purging

### Runtime Performance
- Memoization for expensive computations
- Debouncing for input handlers
- Virtual scrolling for large lists
- Lazy loading for images and components

---

## Accessibility (a11y) Requirements

All components must meet **WCAG 2.1 Level AA** standards.

### Checklist
- [ ] Keyboard navigable (Tab, Enter, Space, Arrows)
- [ ] Visible focus indicators (min 2px, 3:1 contrast)
- [ ] ARIA attributes properly implemented
- [ ] Screen reader announces state changes
- [ ] Color not sole means of conveying information
- [ ] Works with 200% browser zoom
- [ ] Touch targets minimum 44x44px
- [ ] Color contrast 4.5:1 (normal text), 3:1 (large text)

---

## Browser Compatibility

### Target Browsers
- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- iOS Safari: Last 2 versions
- Android Chrome: Last 2 versions

---

## Contributing

1. Follow atomic design principles
2. Use CSS variables for all styling
3. Write comprehensive JSDoc comments
4. Include unit tests (80%+ coverage)
5. Test in all Storybook environments
6. Update documentation
7. Maintain type safety

---

## Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [TSDoc Specification](https://tsdoc.org/)
- [Lit Documentation](https://lit.dev/)
- [React Documentation](https://react.dev/)
- [Angular Documentation](https://angular.io/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Atomic Design Methodology](https://atomicdesign.bradfrost.com/)
- [DTCG Specification](https://www.designtokens.org/)
