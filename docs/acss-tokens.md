# ACSS (Automatic CSS) Token Reference

Quick reference for all ACSS design tokens available in the framework.

## Colors

### Base
- `--base-dark` - Darkest base color (navy)
- `--base` - Main base color
- `--base-light` - Lightest base color

### Primary
- `--primary` - Primary brand color (red)
- `--primary-dark` - Darker primary
- `--primary-hover` - Primary hover state

### Secondary
- `--secondary` - Secondary brand color (gold)

### Neutrals
- `--white` - Pure white
- `--neutral-light` - Light gray
- `--text-light` - Light text color
- `--text-dark` - Dark text color

### UI
- `--bg-light` - Light background
- `--border` - Border color

## Spacing

### Base Spacing Scale
- `--space-xs` - Extra small (8px typically)
- `--space-s` - Small (12px)
- `--space-m` - Medium (16px)
- `--space-l` - Large (24px)
- `--space-xl` - Extra large (32px)

### Section Spacing
- `--section-space-m` - Medium section padding
- `--gutter` - Grid gutter
- `--grid-gap` - Grid gap

## Typography

### Font Sizes
- `--text-xs` - Extra small (12px)
- `--text-s` - Small (14px)
- `--text-m` - Medium (16px)
- `--text-l` - Large (18px)
- `--h1` - Heading 1 (48px+)
- `--h2` - Heading 2 (36px+)
- `--h3` - Heading 3 (24px+)

### Font Families
- `--heading-font-family` - Heading font stack
- `--body-font-family` - Body font stack

### Line Heights
- `--line-height-tight` - Tight line height (1.2)
- `--line-height-normal` - Normal line height (1.5)
- `--line-height-loose` - Loose line height (1.8)

## Other

### Border Radius
- `--radius` - Standard border radius (4px)
- `--radius-circle` - Circle (50%)

### Transitions
- `--transition` - Standard transition timing (0.2s ease)

## Usage Rules

**DO:**
```css
background: var(--primary);
padding: var(--space-m);
font-size: var(--text-l);
```

**DON'T:**
```css
background: #ff0000;
padding: 16px;
font-size: 18px;
```

## Why Use Tokens?

1. **Consistency** - Design stays consistent across all components
2. **Maintainability** - Change once, update everywhere
3. **Themability** - Easy to create variations or dark mode
4. **Scalability** - Add new components that automatically match

## Adding New Tokens

If you need a token that doesn't exist:

1. **Check if it's in ACSS framework** - Don't reinvent
2. **Use existing tokens** - Combine if possible
3. **Request from ACSS** - If truly needed globally
4. **Component-specific only** - Add to Control Panel if truly unique to one component
