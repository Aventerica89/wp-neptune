# Getting Started with WP Neptune

Step-by-step guide to using WP Neptune components in Bricks Builder.

## Prerequisites

- WordPress site with Bricks Builder installed
- ACSS (Automatic CSS) framework active
- Basic understanding of Bricks Builder Custom CSS

## Installation

No installation needed! WP Neptune is a CSS library - just copy and paste.

## Using a Component

### Example: Adding Volunteer Hero

1. **Open Bricks Builder** on your page/template

2. **Add Section element**
   - Click "+ Add Element" → Section
   - Set CSS class: `vol-hero`

3. **Copy Root CSS**
   - Open `components/vol-hero/vol-hero-complete.css`
   - Copy the `vol-hero (ROOT)` section
   - Paste into Section → Custom CSS

4. **Build Structure**
   - Inside Section, add Container → Class: `vol-hero__inner`
   - Inside Container, add two Divs:
     - Left: `vol-hero__content`
     - Right: `vol-hero__media-wrapper`

5. **Add Content Elements**
   Follow BEM structure from `components/vol-hero/README.md`:
   ```
   vol-hero__content
   ├── vol-hero__badge (Div)
   │   ├── vol-hero__badge-icon (Icon)
   │   └── vol-hero__badge-text (Text)
   ├── vol-hero__heading (Heading)
   ├── vol-hero__subtitle (Text)
   ├── vol-hero__text (Rich Text)
   └── vol-hero__cta-wrapper (Div)
       ├── vol-hero__cta vol-hero__cta--primary (Button)
       └── vol-hero__cta vol-hero__cta--secondary (Button)
   ```

6. **Add CSS for Each Element**
   - Select element in Bricks
   - Go to Custom CSS
   - Copy corresponding CSS from `vol-hero-complete.css`
   - Paste into element's Custom CSS field

7. **Customize via Control Panel**
   - All variables are in the root `vol-hero` CSS
   - Adjust values in the Control Panel section
   - Changes cascade to all children automatically

## Control Panel Pattern

The magic of WP Neptune is the Control Panel Pattern:

```css
%root% {
  /* 🎛️ SECTION CONTROL PANEL */
  --vol-heading-size: var(--h1);  /* ← Change this */
  --vol-heading-color: var(--white);

  /* 🎨 SECTION STYLES */
  font-size: var(--vol-heading-size);  /* ← Updates here */
  color: var(--vol-heading-color);
}
```

**To customize:**
1. Find the variable in Control Panel section
2. Change the value (use ACSS tokens only!)
3. All children update automatically

## Common Customizations

### Change Colors
```css
/* In vol-hero root Control Panel */
--vol-badge-bg: var(--secondary);  /* Gold badge instead of red */
--vol-heading-accent: var(--primary);  /* Red accent instead of gold */
```

### Adjust Spacing
```css
--vol-content-gap: var(--space-l);  /* More space between elements */
--vol-content-indent: var(--space-xl);  /* Larger left indent */
```

### Typography
```css
--vol-heading-size: var(--h2);  /* Smaller heading */
--vol-text-size: var(--text-l);  /* Larger body text */
```

## Best Practices

1. **Never hardcode values** - Always use ACSS tokens
2. **Don't modify children CSS** - Change Control Panel instead
3. **Keep BEM structure** - Don't skip elements or change nesting
4. **Use %root%** - Never replace with actual class names
5. **Test responsive** - Check mobile (1024px breakpoint)

## Troubleshooting

### Styles not applying?
- Check class names match exactly (case-sensitive)
- Verify ACSS is active
- Check for typos in variable names

### Variables not working?
- Make sure parent element has the Control Panel
- Check variable name starts with component prefix (`--vol-`)
- Verify you're using `var(--variable-name)` syntax

### Layout broken on mobile?
- Check media query is included in CSS
- Test at 1024px breakpoint
- Verify grid-template-columns responsive rules applied

## Next Steps

- Explore other components in `/components/`
- Read Control Panel Pattern in `CLAUDE.md`
- Review ACSS tokens in `docs/acss-tokens.md`
- Create your own components following the pattern

## Need Help?

Refer to:
- Component README files for specific guidance
- `CLAUDE.md` for methodology rules
- `docs/acss-tokens.md` for token reference
