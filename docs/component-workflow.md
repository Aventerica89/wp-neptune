# Component Development Workflow

Step-by-step guide for creating new components in WP Neptune.

## Workflow Overview

```
1. Plan BEM Structure
   ↓
2. Design Control Panel
   ↓
3. Write CSS (Individual Classes)
   ↓
4. Combine into Complete File
   ↓
5. Document Component
   ↓
6. Test in Bricks Builder
   ↓
7. Commit & PR
```

## Stage 1: Plan BEM Structure

### Analyze Design

Before writing any CSS, analyze the design mockup and answer:

1. **What is the root block?** (e.g., `vol-hero`)
2. **What are the main sections?** (e.g., content, media)
3. **What are the interactive elements?** (e.g., buttons, badges)
4. **What variations exist?** (e.g., primary/secondary CTAs)

### Create BEM Hierarchy

Document the complete structure:

```
Example: Volunteer Hero Section

vol-hero (Section - ROOT)
├── vol-hero__inner (Container)
│   ├── vol-hero__content (Left column)
│   │   ├── vol-hero__badge
│   │   │   ├── vol-hero__badge-icon
│   │   │   └── vol-hero__badge-text
│   │   ├── vol-hero__heading
│   │   ├── vol-hero__subtitle
│   │   ├── vol-hero__text
│   │   └── vol-hero__cta-wrapper
│   │       ├── vol-hero__cta (base)
│   │       ├── vol-hero__cta--primary (modifier)
│   │       └── vol-hero__cta--secondary (modifier)
│   └── vol-hero__media-wrapper (Right column)
│       ├── vol-hero__media
│       └── vol-hero__stats
│           └── vol-hero__stat
│               ├── vol-hero__stat-number
│               └── vol-hero__stat-label
```

### Naming Checklist

- [ ] Block name is semantic and descriptive
- [ ] Elements use `block__element` format
- [ ] Modifiers use `block--modifier` format
- [ ] No nesting deeper than 3 levels
- [ ] Names are clear and self-documenting

## Stage 2: Design Control Panel

### Identify All Customizable Values

List every design decision that might need adjustment:

**Colors:**
- Background colors (section, cards, etc.)
- Text colors (headings, body, etc.)
- Border colors
- Accent colors

**Spacing:**
- Padding (section, elements)
- Margins
- Gaps between elements
- Indents

**Typography:**
- Font sizes
- Font families
- Font weights
- Line heights
- Letter spacing

**Layout:**
- Grid columns
- Widths/Heights
- Breakpoints

**Effects:**
- Transitions
- Shadows
- Overlays

### Organize into Categories

Group related variables:

```css
%root% {
  /* ============================================
     🎛️ SECTION CONTROL PANEL
     ============================================ */

  /* === SECTION === */
  --vol-section-bg: var(--base-dark);
  --vol-section-padding: var(--section-space-m);

  /* === GRID === */
  --vol-grid-columns: 1fr 1fr;
  --vol-grid-gap: 0;

  /* === HEADING === */
  --vol-heading-color: var(--white);
  --vol-heading-size: var(--h1);
  --vol-heading-font: var(--heading-font-family);

  /* === CTA === */
  --vol-cta-bg: var(--primary);
  --vol-cta-color: var(--white);
  --vol-cta-padding-block: var(--space-s);
  --vol-cta-padding-inline: var(--space-l);

  /* ... etc ... */
}
```

### Control Panel Checklist

- [ ] All variables use component prefix (e.g., `--vol-`)
- [ ] Variables organized by component area
- [ ] All values use ACSS tokens (no hardcoded values)
- [ ] Comments separate categories clearly
- [ ] Naming is semantic and descriptive

## Stage 3: Write CSS (Individual Classes)

### Create Component Directory

```bash
mkdir -p components/[component-name]/css
mkdir -p components/[component-name]/examples
```

### Write Root CSS First

File: `components/[component-name]/css/[component-name].css`

```css
/* ============================================================================
   [component-name] (ROOT - Section with Control Panel)
   ============================================================================ */

%root% {
  /* ============================================
     🎛️ SECTION CONTROL PANEL
     ============================================ */

  /* === SECTION === */
  --component-bg: var(--white);
  --component-padding: var(--section-space-m);

  /* ... all variables ... */

  /* ============================================
     🎨 SECTION STYLES
     ============================================ */
  background: var(--component-bg);
  padding: var(--component-padding);
}

/* Pseudo-elements if needed */
%root%::before {
  /* ... */
}

/* Responsive */
@media (min-width: 1024px) {
  %root% {
    /* ... */
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  %root% {
    --component-transition: 0s;
  }
}
```

### Write Child Element CSS

File: `components/[component-name]/css/[component-name]__element.css`

```css
/* ============================================================================
   [component-name]__element
   ============================================================================ */

%root% {
  /* Consume parent variables */
  color: var(--component-element-color);
  font-size: var(--component-element-size);
}

/* Responsive if needed */
@media (min-width: 1024px) {
  %root% {
    /* ... */
  }
}
```

### CSS Writing Checklist (Per File)

- [ ] File named exactly matching BEM class
- [ ] Uses `%root%` placeholder (not actual class name)
- [ ] Only consumes variables (never defines)
- [ ] References Control Panel variables correctly
- [ ] Includes responsive rules if needed
- [ ] Includes accessibility support
- [ ] Properties ordered logically
- [ ] Comments explain WHY, not WHAT

## Stage 4: Combine into Complete File

### Create Combined CSS File

File: `components/[component-name]/[component-name]-complete.css`

```css
/* ============================================================================
   [COMPONENT NAME] COMPONENT - Complete CSS
   ============================================================================

   This file contains all CSS for the [component-name] component organized
   by BEM class. Copy individual sections into Bricks Builder Custom CSS fields.

   Follow Control Panel Pattern:
   - All variables defined in [component-name] root
   - Children consume variables, never define
   - Use ACSS tokens only, no hardcoded values

   ============================================================================ */


/* ============================================================================
   [component-name] (ROOT - Section with Control Panel)
   ============================================================================ */

[Paste root CSS here]


/* ============================================================================
   [component-name]__element
   ============================================================================ */

[Paste element CSS here]


/* Continue for all BEM classes */
```

### Combined File Checklist

- [ ] Includes file header with description
- [ ] Root CSS with Control Panel listed first
- [ ] Elements ordered by hierarchy
- [ ] Modifiers grouped with base classes
- [ ] Clear section separators
- [ ] Easy to copy individual sections

## Stage 5: Document Component

### Create Component README

File: `components/[component-name]/README.md`

Include:

1. **Component Description**
   - What is it?
   - What's it used for?
   - Design characteristics

2. **BEM Structure** (ASCII tree)
3. **Control Panel Variables** (organized list)
4. **Usage Instructions**
5. **CSS Files Reference**
6. **ACSS Tokens Used**
7. **Accessibility Features**

See `components/vol-hero/README.md` for template.

### Documentation Checklist

- [ ] Clear component description
- [ ] Complete BEM hierarchy shown
- [ ] All Control Panel variables documented
- [ ] Usage instructions provided
- [ ] File structure explained
- [ ] ACSS tokens listed
- [ ] Accessibility features noted

## Stage 6: Test in Bricks Builder

### Testing Process

1. **Create Test Page**
   - Create new page in Bricks
   - Name it `[Component Name] Test`

2. **Build Structure**
   - Add Section with root class
   - Copy root CSS into Custom CSS
   - Build out BEM structure element by element
   - Copy CSS for each element

3. **Visual Testing**
   - Compare to design mockup
   - Check all spacing/colors match
   - Test all interactive elements
   - Verify modifiers work correctly

4. **Responsive Testing**
   - Test at mobile width (< 768px)
   - Test at tablet width (768-1024px)
   - Test at desktop width (> 1024px)
   - Verify breakpoint behavior

5. **Customization Testing**
   - Modify Control Panel variables
   - Verify changes cascade correctly
   - Test multiple variations

6. **Accessibility Testing**
   - Test keyboard navigation
   - Verify focus states visible
   - Check color contrast (WCAG AA)
   - Test with reduced motion enabled

### Testing Checklist

- [ ] Visual match to design mockup
- [ ] All BEM classes work correctly
- [ ] Control Panel variables cascade properly
- [ ] Responsive at all breakpoints
- [ ] Interactive elements functional
- [ ] Modifiers apply correctly
- [ ] Keyboard accessible
- [ ] Focus states visible
- [ ] Color contrast passes WCAG AA
- [ ] Reduced motion respected

## Stage 7: Commit & PR

### Create Feature Branch

```bash
git checkout -b feat/[component-name]
```

### Commit Changes

```bash
git add components/[component-name]
git commit -m "feat: add [component name] component

[Brief description of component]

- Complete BEM structure with [X] classes
- Control Panel with [Y] customizable variables
- Responsive design with mobile/tablet/desktop support
- WCAG AA compliant
- Tested in Bricks Builder

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

### Create Pull Request

Include in PR description:

1. **Component Overview**
2. **BEM Structure** (ASCII tree)
3. **Screenshot/GIF** (from Bricks Builder)
4. **Testing Checklist** (mark completed items)
5. **Breaking Changes** (if any)
6. **Migration Guide** (if updating existing component)

### Commit Checklist

- [ ] Conventional commit format (`feat:`, `fix:`, etc.)
- [ ] Descriptive commit message
- [ ] Co-authored attribution
- [ ] All files staged correctly
- [ ] No unrelated changes included

### PR Checklist

- [ ] Comprehensive PR description
- [ ] BEM structure documented
- [ ] Screenshots included
- [ ] Testing checklist provided
- [ ] Links to any related issues
- [ ] Requested review from team

## Quality Gates

Before merging, ensure:

1. **Code Quality**
   - No hardcoded values
   - All variables in Control Panel
   - BEM naming followed strictly
   - CSS standards met

2. **Documentation**
   - Component README complete
   - ACSS tokens documented
   - Usage instructions clear

3. **Testing**
   - Works in Bricks Builder
   - Responsive at all breakpoints
   - Accessibility compliant
   - No console errors

4. **Review**
   - Peer review completed
   - Feedback addressed
   - Changes approved

## Common Pitfalls

### 1. Starting with CSS

❌ Don't jump into writing CSS immediately
✅ Plan BEM structure first, then Control Panel, then CSS

### 2. Defining Variables in Children

❌ Don't add variables to child elements
✅ All variables in root Control Panel only

### 3. Using Bricks Builder Style Inputs

❌ Don't use padding/margin/color inputs in Bricks
✅ Use Custom CSS field exclusively

### 4. Hardcoding Responsive Values

❌ Don't write separate responsive rules for each element
✅ Update Control Panel variables in media queries

### 5. Incomplete Testing

❌ Don't test only in browser DevTools
✅ Test in actual Bricks Builder environment

## Example Timeline

Typical component development timeline:

- **Planning** (30 min): BEM structure, Control Panel design
- **CSS Writing** (2-3 hours): All classes, responsive, accessibility
- **Documentation** (1 hour): README, comments, examples
- **Testing** (1 hour): Bricks Builder, responsive, accessibility
- **Review & Fixes** (30 min - 1 hour): Address feedback

**Total: 5-7 hours** for a medium-complexity component

## Resources

- `docs/css-standards.md` - CSS coding standards
- `docs/acss-tokens.md` - ACSS design tokens
- `docs/getting-started.md` - Usage guide
- `CLAUDE.md` - Control Panel Pattern methodology
- `components/vol-hero/` - Example component (reference)

**Remember**: Thorough planning and testing upfront prevents costly refactoring later. Take time to get the structure right.
