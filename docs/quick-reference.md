# Quick Reference Guide

Fast lookup for common patterns and rules in WP Neptune.

## Control Panel Template

```css
%root% {
  /* ============================================
     🎛️ SECTION CONTROL PANEL
     ============================================ */

  /* === SECTION === */
  --component-bg: var(--acss-token);
  --component-padding: var(--acss-token);

  /* === ELEMENT === */
  --component-element-color: var(--acss-token);
  --component-element-size: var(--acss-token);

  /* ============================================
     🎨 SECTION STYLES
     ============================================ */
  background: var(--component-bg);
  padding: var(--component-padding);
}
```

## BEM Naming Cheat Sheet

```css
/* Block (Component root) */
.vol-hero { }

/* Element (Child of block) */
.vol-hero__heading { }
.vol-hero__content { }

/* Modifier (Variation) */
.vol-hero--dark { }
.vol-hero__cta--primary { }

/* ❌ WRONG */
.vol-hero-heading { }          /* Use __ not - */
.vol_hero__content { }         /* Use __ not _ */
.vol-hero__cta-primary { }     /* Use -- for modifiers */
```

## ACSS Tokens Quick Lookup

### Colors
```css
--base-dark          /* Dark navy */
--base               /* Navy */
--base-light         /* Light navy */
--primary            /* Red */
--primary-dark       /* Dark red */
--secondary          /* Gold */
--white              /* White */
--neutral-light      /* Light gray */
--text-light         /* Light text */
--text-dark          /* Dark text */
--border             /* Border color */
```

### Spacing
```css
--space-xs           /* 8px */
--space-s            /* 12px */
--space-m            /* 16px */
--space-l            /* 24px */
--space-xl           /* 32px */
--section-space-m    /* Section padding */
--gutter             /* Grid gutter */
```

### Typography
```css
--text-xs            /* 12px */
--text-s             /* 14px */
--text-m             /* 16px */
--text-l             /* 18px */
--h1                 /* 48px+ */
--h2                 /* 36px+ */
--heading-font-family
--body-font-family
```

### Other
```css
--radius             /* Border radius */
--transition         /* Transition timing */
```

## Common Patterns

### Responsive Grid

```css
%root% {
  --component-grid-columns: 1fr;
  grid-template-columns: var(--component-grid-columns);
}

@media (min-width: 1024px) {
  %root% {
    --component-grid-columns: 1fr 1fr;
  }
}
```

### Reduced Motion Support

```css
%root% {
  --component-transition: var(--transition);
  transition: all var(--component-transition);
}

@media (prefers-reduced-motion: reduce) {
  %root% {
    --component-transition: 0s;
  }
}
```

### Focus States

```css
.component__button {
  outline: 2px solid transparent;
  outline-offset: 2px;
}

.component__button:focus-visible {
  outline-color: var(--primary);
}
```

### Pseudo-Elements

```css
/* Gradient overlay */
%root%::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    var(--base-dark) 100%
  );
  pointer-events: none;
}
```

## File Structure Template

```
components/[component-name]/
├── README.md
├── [name]-complete.css
├── css/
│   ├── [name].css
│   ├── [name]__element.css
│   └── [name]__element--modifier.css
└── examples/
    └── basic-usage.md
```

## Component README Template

```markdown
# [Component Name]

[Brief description]

## Design

- Key visual characteristics
- Color scheme
- Layout approach

## BEM Structure

[ASCII tree]

## Control Panel Variables

### Section
- `--component-var`: Description

### Element
- `--component-element-var`: Description

## Usage

1. Create section with `[component-name]` class
2. Paste Control Panel CSS
3. Build BEM structure
4. Paste element CSS

## CSS Files

- `[name].css` - Root with Control Panel
- `[name]__element.css` - Element styles

## ACSS Tokens Used

**Colors**: List tokens
**Spacing**: List tokens
**Typography**: List tokens

## Accessibility

- Features included
```

## Git Commands

```bash
# Create feature branch
git checkout -b feat/component-name

# Stage files
git add components/component-name

# Commit
git commit -m "feat: add component name

Description

- BEM structure
- Control Panel variables
- Responsive support
- WCAG AA compliant

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

# Push
git push -u origin feat/component-name
```

## Pre-Commit Checklist

```
CSS Quality:
□ No hardcoded values
□ All variables in Control Panel
□ BEM naming strict
□ ACSS tokens only
□ %root% used (not class names)

Documentation:
□ Component README complete
□ BEM structure documented
□ Control Panel variables listed
□ Usage instructions clear

Testing:
□ Works in Bricks Builder
□ Responsive (mobile/tablet/desktop)
□ Keyboard accessible
□ Focus states visible
□ Color contrast WCAG AA
□ Reduced motion support

Files:
□ Individual CSS snippets
□ Complete CSS file
□ Proper file naming
□ No unrelated changes
```

## Common Fixes

### Fix: Hardcoded Value

```css
/* ❌ PROBLEM */
padding: 16px;

/* ✅ FIX */
--component-padding: var(--space-m);
padding: var(--component-padding);
```

### Fix: Variable in Child

```css
/* ❌ PROBLEM */
.component__heading {
  --heading-size: var(--h1);
}

/* ✅ FIX: Move to root Control Panel */
.component {
  --component-heading-size: var(--h1);
}

.component__heading {
  font-size: var(--component-heading-size);
}
```

### Fix: Missing Prefix

```css
/* ❌ PROBLEM */
--bg: var(--white);
--padding: var(--space-m);

/* ✅ FIX: Add component prefix */
--vol-bg: var(--white);
--vol-padding: var(--space-m);
```

### Fix: Wrong BEM Format

```css
/* ❌ PROBLEM */
.vol-hero-content { }
.vol_hero__heading { }
.vol-hero__cta-primary { }

/* ✅ FIX: Use proper BEM */
.vol-hero__content { }
.vol-hero__heading { }
.vol-hero__cta--primary { }
```

## Breakpoints

```css
/* Mobile first (default) */
%root% { }

/* Tablet (768px+) */
@media (min-width: 768px) { }

/* Desktop (1024px+) */
@media (min-width: 1024px) { }

/* Large desktop (1440px+) */
@media (min-width: 1440px) { }
```

## Property Order

```css
%root% {
  /* 1. Positioning */
  position: relative;
  top: 0;
  z-index: 1;

  /* 2. Display & Box Model */
  display: flex;
  gap: var(--gap);
  width: 100%;
  padding: var(--padding);

  /* 3. Visual */
  background: var(--bg);
  border: 1px solid var(--border);

  /* 4. Typography */
  font-size: var(--size);
  color: var(--color);

  /* 5. Transitions */
  transition: all var(--transition);
}
```

## Resources

- `CLAUDE.md` - Control Panel Pattern methodology
- `docs/css-standards.md` - Full CSS standards
- `docs/component-workflow.md` - Development workflow
- `docs/acss-tokens.md` - Complete token reference
- `CONTRIBUTING.md` - Contribution guidelines
- `components/vol-hero/` - Example component
