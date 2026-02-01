# WP Neptune

CSS component library for Bricks Builder using the **Control Panel Pattern** methodology.

## What is This?

WP Neptune provides reusable, maintainable CSS components for Bricks Builder (WordPress page builder) following a strict design system approach:

- **CSS-only components** - No JSON structure modifications
- **Control Panel Pattern** - All variables defined at root level
- **BEM naming** - Semantic, predictable class names
- **ACSS framework** - Design token system for consistency

## Control Panel Pattern

The Control Panel Pattern centralizes ALL design decisions in CSS custom properties at the component root:

```css
%root% {
  /* 🎛️ SECTION CONTROL PANEL */
  --component-bg: var(--white);
  --component-padding: var(--space-m);
  --component-heading-size: var(--h2);

  /* 🎨 SECTION STYLES */
  background: var(--component-bg);
  padding: var(--component-padding);
}
```

**Benefits:**
- Change any design value from one location
- Children inherit from parent control panel
- No hunting through nested CSS for hardcoded values
- Works perfectly with Bricks Builder's `_cssCustom` field

## Components

- **vol-hero** - Volunteer Hero section (red/white/navy campaign style)
- **vel-help** - Get Involved section

## Setup

```bash
# Install claude-codex plugin for development
claude plugin install github:Aventerica89/claude-codex
```

## Usage

1. Find component in `components/[name]/`
2. Copy CSS from `css/` directory
3. Paste into Bricks Builder element's Custom CSS field
4. Adjust values in Control Panel section as needed

## Development

Create new components following the pattern:

1. Plan BEM structure
2. Design Control Panel with all CSS custom properties
3. Write CSS using `%root%` and ACSS tokens only
4. Document in component README
5. Test in Bricks Builder

See `CLAUDE.md` for detailed rules and methodology.
