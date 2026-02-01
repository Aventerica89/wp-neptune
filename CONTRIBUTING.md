# Contributing to WP Neptune

Thank you for contributing to WP Neptune! This guide will help you get started.

## Quick Start

1. **Read the documentation**
   - `CLAUDE.md` - Control Panel Pattern methodology
   - `docs/css-standards.md` - CSS coding standards
   - `docs/component-workflow.md` - Development workflow

2. **Install development tools**
   ```bash
   claude plugin install github:Aventerica89/claude-codex
   ```

3. **Create feature branch**
   ```bash
   git checkout -b feat/your-component-name
   ```

4. **Follow the workflow** (see `docs/component-workflow.md`)

## Development Standards

### Control Panel Pattern (MANDATORY)

All components MUST follow the Control Panel Pattern:

- ✅ All CSS custom properties defined at root level
- ✅ Children consume variables, never define
- ✅ All values use ACSS tokens (no hardcoded values)
- ✅ Use `%root%` placeholder in CSS

### BEM Naming Convention (STRICT)

```css
.block { }                    /* Component root */
.block__element { }           /* Child element */
.block--modifier { }          /* Variant */
.block__element--modifier { } /* Element variant */
```

### File Organization

```
components/[component-name]/
├── README.md                 # Component documentation
├── [name]-complete.css       # All CSS combined
├── css/                      # Individual class snippets
│   ├── [name].css           # Root with Control Panel
│   ├── [name]__element.css  # Child elements
│   └── ...
└── examples/                 # Usage examples
```

## Contribution Workflow

### 1. Plan Your Component

Before writing code:

- Analyze design mockup
- Create BEM structure (ASCII tree)
- Design Control Panel (all variables)
- Get feedback on structure

### 2. Write CSS

Follow these rules:

- **Root first**: Write Control Panel with all variables
- **One file per class**: Create individual CSS snippets
- **ACSS tokens only**: No hardcoded values (16px, #ff0000, etc.)
- **Responsive**: Include mobile/tablet/desktop support
- **Accessible**: Focus states, color contrast, reduced motion

### 3. Document

Create comprehensive README:

- Component description
- BEM structure (ASCII tree)
- Control Panel variables (organized list)
- Usage instructions
- ACSS tokens used
- Accessibility features

### 4. Test in Bricks Builder

Test thoroughly:

- [ ] Visual match to design
- [ ] All BEM classes work
- [ ] Control Panel cascades correctly
- [ ] Responsive at all breakpoints
- [ ] Keyboard accessible
- [ ] WCAG AA compliant

### 5. Create Pull Request

Use conventional commits:

```bash
git commit -m "feat: add volunteer hero component

Complete BEM structure with Control Panel Pattern.

- 15 BEM classes with modular CSS
- 25+ customizable Control Panel variables
- Responsive design (mobile/tablet/desktop)
- WCAG AA compliant
- Tested in Bricks Builder

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

## Code Review Checklist

Your PR will be reviewed for:

### CSS Quality
- [ ] No hardcoded values (all use ACSS tokens)
- [ ] All variables in root Control Panel
- [ ] BEM naming followed strictly
- [ ] Component prefix used consistently
- [ ] Properties ordered logically

### Documentation
- [ ] Component README complete
- [ ] BEM structure documented
- [ ] Control Panel variables listed
- [ ] Usage instructions clear
- [ ] ACSS tokens documented

### Testing
- [ ] Tested in Bricks Builder
- [ ] Responsive at all breakpoints
- [ ] Keyboard accessible
- [ ] Focus states visible
- [ ] Color contrast passes WCAG AA
- [ ] Reduced motion support

### Files
- [ ] Individual CSS snippets provided
- [ ] Complete CSS file included
- [ ] No unrelated changes
- [ ] File naming matches BEM classes

## Common Mistakes to Avoid

### ❌ Hardcoded Values

```css
/* DON'T */
padding: 16px;
color: #ff0000;
font-size: 24px;

/* DO */
padding: var(--space-m);
color: var(--primary);
font-size: var(--h2);
```

### ❌ Variables in Children

```css
/* DON'T */
.vol-hero__heading {
  --heading-size: var(--h1);  /* Variables only in root! */
}

/* DO */
.vol-hero {
  --vol-heading-size: var(--h1);  /* Define in Control Panel */
}

.vol-hero__heading {
  font-size: var(--vol-heading-size);  /* Consume in children */
}
```

### ❌ Using Bricks Builder Style Inputs

```
DON'T use Bricks Builder's:
- Padding/Margin inputs
- Color pickers
- Typography controls
- Any visual style settings

DO use Custom CSS field exclusively
```

### ❌ Non-BEM Class Names

```css
/* DON'T */
.hero-content { }           /* Use __ */
.vol_hero__heading { }      /* Use __ not _ */
.vol-hero-cta-primary { }   /* Use -- for modifiers */

/* DO */
.vol-hero__content { }
.vol-hero__heading { }
.vol-hero__cta--primary { }
```

## Git Commit Guidelines

### Commit Message Format

```
<type>: <description>

[optional body]

[optional footer]
```

### Types

- `feat:` - New component or feature
- `fix:` - Bug fix in existing component
- `docs:` - Documentation updates
- `refactor:` - Code refactoring (no functional changes)
- `style:` - CSS improvements (formatting, organization)
- `test:` - Testing updates

### Examples

```bash
# New component
git commit -m "feat: add volunteer hero component"

# Bug fix
git commit -m "fix: correct badge alignment in vol-hero"

# Documentation
git commit -m "docs: add usage examples for vol-hero"

# Refactor
git commit -m "refactor: reorganize Control Panel variables"
```

## Pull Request Guidelines

### PR Title

Use same format as commit messages:

```
feat: add volunteer hero component
fix: correct responsive grid in vol-hero
docs: improve getting started guide
```

### PR Description Template

```markdown
## Component Overview
[Brief description of component]

## BEM Structure
[ASCII tree of BEM hierarchy]

## Screenshots
[Screenshot from Bricks Builder]

## Testing Checklist
- [ ] Visual match to design
- [ ] Responsive at all breakpoints
- [ ] Keyboard accessible
- [ ] WCAG AA compliant
- [ ] Control Panel variables work

## Breaking Changes
[Any breaking changes, if applicable]

## Related Issues
Closes #123
```

## Getting Help

- **Documentation**: Check `docs/` directory first
- **Examples**: Reference `components/vol-hero/` as template
- **Questions**: Open an issue with `question` label
- **Bugs**: Open an issue with `bug` label

## Code of Conduct

- Be respectful and constructive
- Focus on code quality, not personal preferences
- Follow established patterns and standards
- Help others learn and improve

## Recognition

All contributors will be recognized in:

- Git commit history (Co-Authored-By tags)
- Release notes
- Project README

Thank you for contributing to WP Neptune! 🚀
