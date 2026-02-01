# Volunteer Hero Component

Campaign-style hero section with volunteer call-to-action for "Bernadette Smith for U.S. Senate" website.

## Design

- **Background**: Dark navy gradient (base-dark to base)
- **Top stripe**: Red/White/Navy tricolor bar (patriotic theme)
- **Layout**: Two-column grid (content left, media right)
- **Badge**: Red background, white text, star icon, uppercase
- **Heading**: White text with gold accent, red left border
- **Subtitle**: Italic, light gray
- **CTA Buttons**: Primary (red) and secondary (outline) options
- **Media**: Full-height image with bottom gradient overlay
- **Stats**: Positioned at bottom of media (volunteers, hours, events)

## BEM Structure

```
vol-hero (Section - ROOT)
├── vol-hero__inner (Container - grid wrapper)
│   ├── vol-hero__content (left column)
│   │   ├── vol-hero__badge
│   │   │   ├── vol-hero__badge-icon
│   │   │   └── vol-hero__badge-text
│   │   ├── vol-hero__heading
│   │   ├── vol-hero__subtitle
│   │   ├── vol-hero__text
│   │   └── vol-hero__cta-wrapper
│   │       └── vol-hero__cta (with --primary/--secondary modifiers)
│   └── vol-hero__media-wrapper (right column)
│       ├── vol-hero__media
│       └── vol-hero__stats
│           └── vol-hero__stat
│               ├── vol-hero__stat-number
│               └── vol-hero__stat-label
```

## Control Panel Variables

All design decisions centralized in `vol-hero` root element:

### Section
- `--vol-section-bg-dark`, `--vol-section-bg`, `--vol-section-bg-light`
- `--vol-section-min-height`
- `--vol-section-stripe-height`

### Grid
- `--vol-grid-columns`
- `--vol-grid-gap`

### Content
- `--vol-content-padding-block`, `--vol-content-padding-inline`
- `--vol-content-gap`, `--vol-content-indent`
- `--vol-content-max-width`

### Badge
- `--vol-badge-bg`, `--vol-badge-color`
- `--vol-badge-padding-block`, `--vol-badge-padding-inline`
- `--vol-badge-size`, `--vol-badge-weight`, `--vol-badge-spacing`

### Heading
- `--vol-heading-color`, `--vol-heading-accent`
- `--vol-heading-size`, `--vol-heading-weight`, `--vol-heading-font`
- `--vol-heading-border-width`, `--vol-heading-border-color`

### CTA
- `--vol-cta-bg`, `--vol-cta-color`
- `--vol-cta-bg-hover`, `--vol-cta-color-hover`
- `--vol-cta-padding-block`, `--vol-cta-padding-inline`

### Stats
- `--vol-stats-gap`, `--vol-stats-inset`
- `--vol-stat-number-size`, `--vol-stat-number-color`
- `--vol-stat-label-size`, `--vol-stat-label-color`

## Usage

1. Create section in Bricks Builder with class `vol-hero`
2. Paste CSS from `css/vol-hero.css` into section's Custom CSS field
3. Build BEM structure following the hierarchy above
4. Paste corresponding CSS for each child element
5. Adjust Control Panel variables as needed for design variations

## CSS Files

Each BEM class has its own CSS file in `/css/`:
- `vol-hero.css` - Root element with Control Panel
- `vol-hero__inner.css`
- `vol-hero__content.css`
- `vol-hero__badge.css`
- etc.

## ACSS Tokens Used

**Colors**: `--base-dark`, `--base`, `--base-light`, `--primary`, `--primary-dark`, `--secondary`, `--white`, `--neutral-light`, `--text-light`

**Spacing**: `--space-xs`, `--space-s`, `--space-m`, `--space-l`, `--space-xl`, `--section-space-m`

**Typography**: `--text-xs`, `--text-s`, `--text-m`, `--text-l`, `--h1`, `--h2`, `--heading-font-family`, `--body-font-family`

**Other**: `--transition`

## Accessibility

- Reduced motion support via `prefers-reduced-motion: reduce`
- Semantic heading hierarchy
- Proper color contrast ratios
- Keyboard-accessible CTA buttons
