# WP Neptune - Claude Code Configuration

Project-specific instructions for Claude Code when working on WP Neptune.

## Project Context

**WP Neptune** is a CSS component library for Bricks Builder using the **Control Panel Pattern** methodology. Built for campaign websites (starting with Bernadette Smith for U.S. Senate).

### What This Is
- **CSS-only components** for Bricks Builder (WordPress page builder)
- **Control Panel Pattern** - All CSS custom properties defined at root level
- **BEM naming** - Block Element Modifier structure
- **ACSS framework** - Uses Automatic CSS design tokens

### What This Is NOT
- Not a WordPress plugin
- Not a WordPress theme
- No PHP code
- No JavaScript (CSS only)

## Required Skills

The following claude-codex skills should be used for this project:

- **coding-standards** - Follow for CSS/BEM naming conventions
- **frontend-patterns** - CSS architecture and component patterns
- **continuous-learning** - Extract reusable patterns from new components

## Learned Patterns (READ FIRST)

Before working on layouts, reference these extracted patterns:

| Pattern | File | Key Concept |
|---------|------|-------------|
| ACSS Content Grid | `~/.claude/skills/learned/acss-content-grid-breakouts.md` | Full-bleed via `.content--full`, splits via `.grid--auto-2` |

**Critical:** Use ACSS utility classes for layout, not CSS hacks like `width: 100vw`.

## Control Panel Pattern Rules (CRITICAL)

1. **CSS ONLY**
   - No modifications to Bricks Builder JSON structure
   - Never use Bricks Builder style inputs (padding, margin, colors, etc.)
   - ALL styling goes in `_cssCustom` field only

2. **Variables Defined Once at Root**
   - Parent/root element (e.g., `.vol-hero`) defines ALL CSS custom properties
   - Organize variables by component in "SECTION CONTROL PANEL" comment block
   - Use prefix matching component name (e.g., `--vol-*` for volunteer hero)

3. **Children Consume Variables**
   - Child elements reference parent's variables
   - Children never define their own custom properties
   - All values flow from the Control Panel at root

4. **ACSS Variables as Values**
   - Always use ACSS tokens: `var(--space-m)`, `var(--primary)`, `var(--h2)`
   - Never use hardcoded values: NO `16px`, NO `#ff0000`, NO `bold`
   - Reference ACSS framework for available tokens

5. **BEM Naming Convention**
   - Block: Component name (e.g., `vol-hero`)
   - Element: `block__element` (e.g., `vol-hero__heading`)
   - Modifier: `block--modifier` or `block__element--modifier`
   - Use semantic, descriptive names

6. **Use `%root%` Placeholder**
   - Bricks Builder replaces `%root%` with actual class name
   - Write all CSS using `%root%` syntax
   - Example: `%root% { display: flex; }`

7. **File Structure**
   ```
   wp-neptune/
   ├── components/
   │   ├── vol-hero/           # Volunteer Hero section
   │   │   ├── README.md       # Component docs
   │   │   ├── css/            # CSS snippets per class
   │   │   └── examples/       # Usage examples
   │   └── vel-help/           # Get Involved section
   ├── patterns/               # Reusable patterns
   ├── docs/                   # Documentation
   └── .1code/                 # Worktree config
   ```

## Component Development Workflow

1. **Create component branch** - `feat/component-name`
2. **Design Control Panel** - Define all CSS custom properties at root
3. **Build BEM structure** - Plan hierarchy before writing CSS
4. **Write CSS snippets** - One file per class in `components/[name]/css/`
5. **Document component** - README with usage, variables, examples
6. **Test in Bricks** - Copy/paste CSS into Bricks Builder custom CSS fields
7. **Commit with conventional format** - `feat: add volunteer hero component`

## ACSS Framework Tokens

Reference these design tokens (never hardcode values):

**Colors**: `--base-dark`, `--base`, `--base-light`, `--primary`, `--primary-dark`, `--secondary`, `--white`, `--neutral-light`, `--text-light`, `--border`

**Spacing**: `--space-xs`, `--space-s`, `--space-m`, `--space-l`, `--space-xl`, `--section-space-m`, `--gutter`

**Typography**: `--text-xs`, `--text-s`, `--text-m`, `--text-l`, `--h1`, `--h2`, `--heading-font-family`, `--body-font-family`

**Other**: `--radius`, `--transition`

## Control Panel Pattern Example

```css
%root% {
  /* ============================================
     🎛️ SECTION CONTROL PANEL
     ============================================ */

  /* === SECTION === */
  --component-bg: var(--white);
  --component-padding: var(--section-space-m);

  /* === HEADING === */
  --component-heading-color: var(--base-dark);
  --component-heading-size: var(--h2);

  /* ============================================
     🎨 SECTION STYLES
     ============================================ */
  background: var(--component-bg);
  padding-block: var(--component-padding);
}
```
