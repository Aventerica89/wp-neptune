# CSS Coding Standards for WP Neptune

CSS-specific coding standards and patterns for the Control Panel Pattern methodology.

## Core Principles

### 1. Control Panel Pattern (MANDATORY)

**Variables flow downward, never upward:**

```css
/* ✅ GOOD: All variables at root */
.vol-hero {
  /* Control Panel */
  --vol-heading-size: var(--h1);
  --vol-heading-color: var(--white);

  /* Styles */
  font-size: var(--vol-heading-size);
}

.vol-hero__heading {
  /* Consumes parent variables */
  font-size: var(--vol-heading-size);
  color: var(--vol-heading-color);
}

/* ❌ BAD: Child defining variables */
.vol-hero__heading {
  --heading-size: var(--h1);  /* NO! */
  font-size: var(--heading-size);
}
```

### 2. ACSS Tokens Only (NO HARDCODING)

```css
/* ✅ GOOD: Design tokens */
--vol-padding: var(--space-m);
--vol-color: var(--primary);
--vol-font: var(--heading-font-family);

/* ❌ BAD: Hardcoded values */
--vol-padding: 16px;        /* NO! */
--vol-color: #ff0000;       /* NO! */
--vol-font: 'Arial, sans';  /* NO! */
```

### 3. BEM Naming (Strict Structure)

```css
/* Block */
.vol-hero { }

/* Element (double underscore) */
.vol-hero__heading { }
.vol-hero__content { }

/* Modifier (double dash) */
.vol-hero--dark { }
.vol-hero__cta--primary { }

/* ❌ BAD: Inconsistent naming */
.vol-hero-heading { }       /* Use __ not - */
.vol-hero_content { }       /* Use __ not _ */
.vol-hero__cta-primary { }  /* Use -- for modifiers */
```

## Variable Naming Conventions

### Prefixing Pattern

All variables MUST use component-specific prefix:

```css
/* ✅ GOOD: Component prefix */
.vol-hero {
  /* All variables start with --vol- */
  --vol-section-bg: var(--base-dark);
  --vol-heading-size: var(--h1);
  --vol-badge-color: var(--white);
}

.vel-help {
  /* Different component, different prefix */
  --vel-section-bg: var(--white);
  --vel-card-padding: var(--space-m);
}

/* ❌ BAD: Generic or no prefix */
.vol-hero {
  --bg: var(--base-dark);        /* Too generic */
  --heading: var(--h1);          /* Missing prefix */
  --volunteer-color: var(--red); /* Wrong prefix */
}
```

### Variable Organization

Group variables by component area in Control Panel:

```css
%root% {
  /* ============================================
     🎛️ SECTION CONTROL PANEL
     ============================================ */

  /* === SECTION === */
  --vol-section-bg: var(--base-dark);
  --vol-section-padding: var(--section-space-m);

  /* === HEADING === */
  --vol-heading-color: var(--white);
  --vol-heading-size: var(--h1);

  /* === CTA === */
  --vol-cta-bg: var(--primary);
  --vol-cta-color: var(--white);

  /* ============================================
     🎨 SECTION STYLES
     ============================================ */
  background: var(--vol-section-bg);
  padding: var(--vol-section-padding);
}
```

### Semantic Variable Names

Use descriptive, semantic names:

```css
/* ✅ GOOD: Semantic names */
--vol-heading-color: var(--white);
--vol-badge-bg: var(--primary);
--vol-content-gap: var(--space-m);
--vol-cta-padding-block: var(--space-s);

/* ❌ BAD: Vague or implementation-focused */
--vol-color1: var(--white);
--vol-red-box: var(--primary);
--vol-gap: var(--space-m);
--vol-vertical-padding: var(--space-s);
```

## BEM Structure Guidelines

### Block Level

One block = One component:

```css
/* ✅ GOOD: Self-contained block */
.vol-hero {
  /* All variables defined here */
  --vol-section-bg: var(--base-dark);

  /* Block styles */
  background: var(--vol-section-bg);
  position: relative;
}

/* ❌ BAD: Variables scattered */
.vol-hero {
  background: var(--vol-section-bg);  /* Where is this defined? */
}
```

### Element Level

Elements belong to one block only:

```css
/* ✅ GOOD: Clear hierarchy */
.vol-hero__heading { }
.vol-hero__content { }
.vol-hero__badge { }
.vol-hero__badge-icon { }   /* Sub-element of badge */
.vol-hero__badge-text { }

/* ❌ BAD: Ambiguous nesting */
.vol-hero__heading__icon { }  /* Too deep - restructure */
.heading { }                  /* Missing block context */
```

### Modifier Level

Modifiers extend, don't replace:

```css
/* ✅ GOOD: Modifier adds/overrides */
.vol-hero__cta {
  /* Base button styles */
  padding: var(--vol-cta-padding);
  font-size: var(--vol-cta-size);
}

.vol-hero__cta--primary {
  /* Primary-specific styles */
  background: var(--vol-cta-bg);
  color: var(--vol-cta-color);
}

.vol-hero__cta--secondary {
  /* Secondary-specific styles */
  background: transparent;
  border: 2px solid var(--white);
}

/* ❌ BAD: Modifier repeats base styles */
.vol-hero__cta--primary {
  padding: var(--vol-cta-padding);  /* Already in base */
  font-size: var(--vol-cta-size);   /* Already in base */
  background: var(--vol-cta-bg);
}
```

## CSS Property Order

Consistent property ordering improves readability:

```css
/* Recommended order */
%root% {
  /* 1. Positioning */
  position: relative;
  top: 0;
  z-index: 1;

  /* 2. Display & Box Model */
  display: flex;
  flex-direction: column;
  gap: var(--vol-gap);
  width: 100%;
  padding: var(--vol-padding);
  margin: 0;

  /* 3. Visual */
  background: var(--vol-bg);
  border: 1px solid var(--border);

  /* 4. Typography */
  font-family: var(--vol-font);
  font-size: var(--vol-size);
  color: var(--vol-color);

  /* 5. Transitions & Animations */
  transition: all var(--transition);
}
```

## Responsive Design Patterns

### Mobile-First Approach

```css
/* ✅ GOOD: Mobile-first with min-width */
%root% {
  padding: var(--space-m);
}

@media (min-width: 768px) {
  %root% {
    padding: var(--space-l);
  }
}

@media (min-width: 1024px) {
  %root% {
    padding: var(--space-xl);
  }
}

/* ❌ BAD: Desktop-first with max-width */
%root% {
  padding: var(--space-xl);
}

@media (max-width: 1024px) {
  %root% {
    padding: var(--space-l);
  }
}
```

### Breakpoint Variables

Use Control Panel for responsive values:

```css
%root% {
  /* Control Panel with responsive defaults */
  --vol-grid-columns: 1fr;
  --vol-padding: var(--space-m);

  /* Styles */
  grid-template-columns: var(--vol-grid-columns);
  padding: var(--vol-padding);
}

@media (min-width: 1024px) {
  %root% {
    /* Update variables, not direct styles */
    --vol-grid-columns: 1fr 1fr;
    --vol-padding: var(--space-xl);
  }
}
```

## Accessibility Standards

### Reduced Motion

Always support `prefers-reduced-motion`:

```css
%root% {
  --vol-transition: var(--transition);
  transition: all var(--vol-transition);
}

@media (prefers-reduced-motion: reduce) {
  %root% {
    --vol-transition: 0s;
  }
}
```

### Focus States

Provide visible focus indicators:

```css
.vol-hero__cta {
  outline: 2px solid transparent;
  outline-offset: 2px;
}

.vol-hero__cta:focus-visible {
  outline-color: var(--primary);
}

/* ❌ BAD: Removing focus outlines */
.vol-hero__cta:focus {
  outline: none;  /* Don't do this without custom focus style */
}
```

### Color Contrast

Ensure WCAG AA compliance (4.5:1 for normal text):

```css
/* ✅ GOOD: High contrast combinations */
--vol-text-color: var(--text-light);  /* Light text on dark bg */
--vol-bg: var(--base-dark);

/* ❌ BAD: Low contrast */
--vol-text-color: var(--neutral-light);  /* Too similar to bg */
--vol-bg: var(--base-light);
```

## File Organization

### One CSS File Per BEM Class

```
components/vol-hero/css/
├── vol-hero.css              # Root with Control Panel
├── vol-hero__inner.css
├── vol-hero__content.css
├── vol-hero__heading.css
├── vol-hero__cta.css
├── vol-hero__cta--primary.css
└── vol-hero__cta--secondary.css
```

### Complete CSS File

Also provide combined version for convenience:

```
components/vol-hero/
├── css/                      # Individual snippets
│   └── ...
├── vol-hero-complete.css     # All classes combined
└── README.md
```

## Comment Patterns

### Control Panel Section

```css
%root% {
  /* ============================================
     🎛️ SECTION CONTROL PANEL
     ============================================ */

  /* === CATEGORY === */
  --var-name: value;
}
```

### Class Separators

```css
/* ============================================================================
   vol-hero__heading
   ============================================================================ */

%root% {
  /* Styles */
}
```

### Inline Explanations

```css
/* Only explain WHY, not WHAT */

/* Gradient overlay helps text readability over image */
%root%::after {
  background: linear-gradient(180deg, transparent 0%, var(--base-dark) 100%);
}

/* ❌ BAD: Stating the obvious */
/* Set background to white */
background: var(--white);
```

## Code Smell Detection

### 1. Hardcoded Values

```css
/* ❌ RED FLAG: Any hardcoded value */
padding: 16px;
color: #ff0000;
font-size: 24px;

/* ✅ FIX: Use design tokens */
padding: var(--space-m);
color: var(--primary);
font-size: var(--h2);
```

### 2. Variables in Child Elements

```css
/* ❌ RED FLAG: Variable defined outside root */
.vol-hero__heading {
  --heading-size: var(--h1);  /* Should be in .vol-hero */
}

/* ✅ FIX: Move to Control Panel */
.vol-hero {
  --vol-heading-size: var(--h1);
}

.vol-hero__heading {
  font-size: var(--vol-heading-size);
}
```

### 3. Missing Prefixes

```css
/* ❌ RED FLAG: Generic variable names */
.vol-hero {
  --bg: var(--white);
  --padding: var(--space-m);
}

/* ✅ FIX: Use component prefix */
.vol-hero {
  --vol-bg: var(--white);
  --vol-padding: var(--space-m);
}
```

### 4. Non-BEM Class Names

```css
/* ❌ RED FLAG: Inconsistent naming */
.hero-content { }
.vol_hero__heading { }
.vol-hero-cta-primary { }

/* ✅ FIX: Follow BEM strictly */
.vol-hero__content { }
.vol-hero__heading { }
.vol-hero__cta--primary { }
```

## Testing Checklist

Before committing CSS:

- [ ] All values use ACSS tokens (no hardcoded values)
- [ ] All variables defined in root Control Panel
- [ ] BEM naming convention followed strictly
- [ ] Component prefix used consistently
- [ ] Responsive behavior tested at 1024px breakpoint
- [ ] `prefers-reduced-motion` support included
- [ ] Focus states visible for interactive elements
- [ ] Color contrast meets WCAG AA (4.5:1)
- [ ] CSS tested in Bricks Builder (copy/paste works)
- [ ] Comments explain WHY, not WHAT

## Common Mistakes to Avoid

### 1. Bricks Builder Style Panel

```
❌ NEVER use Bricks Builder style inputs:
- Padding/Margin inputs
- Color pickers
- Typography controls
- Any visual settings in the panel

✅ ALWAYS use Custom CSS field only
```

### 2. Mixing Methodologies

```css
/* ❌ Don't mix BEM with other approaches */
.vol-hero .heading { }           /* Don't nest */
.vol-hero > .content { }         /* Don't use child selectors */
div.vol-hero__content { }        /* Don't use element selectors */

/* ✅ Pure BEM classes only */
.vol-hero__heading { }
.vol-hero__content { }
```

### 3. Over-Nesting

```css
/* ❌ Don't create overly deep hierarchies */
.vol-hero__content__header__icon { }  /* Too deep */

/* ✅ Flatten structure */
.vol-hero__content-icon { }
/* OR restructure component */
.vol-header__icon { }  /* If it's really a separate block */
```

## Resources

- [BEM Methodology](https://en.bem.info/methodology/)
- [CSS Custom Properties (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [WCAG Color Contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- `docs/acss-tokens.md` - ACSS framework token reference
- `CLAUDE.md` - Control Panel Pattern methodology

**Remember**: CSS quality equals maintainability. Strict adherence to these standards ensures components remain flexible, consistent, and easy to customize.
