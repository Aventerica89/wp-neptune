# WP Neptune - Project Status

**Version**: 0.1.0 (Initial Setup)
**Status**: ✅ Ready for Development
**Last Updated**: 2026-02-01

## Project Overview

**WP Neptune** is a CSS component library for Bricks Builder (WordPress page builder) using the Control Panel Pattern methodology. Built for political campaign websites, starting with Bernadette Smith for U.S. Senate.

### Key Characteristics

- **CSS-only** - No PHP, no JavaScript
- **Control Panel Pattern** - All variables at root, children consume
- **BEM naming** - Strict Block Element Modifier structure
- **ACSS framework** - Design token system (no hardcoded values)
- **Bricks Builder** - Custom CSS field only (never style panel)

## Current Status

### ✅ Completed

#### Infrastructure
- [x] Git repository initialized
- [x] Project structure established
- [x] Worktree configuration (auto-installs claude-codex)
- [x] .gitignore configured

#### Documentation
- [x] README.md - Project overview
- [x] CLAUDE.md - Control Panel Pattern methodology
- [x] CONTRIBUTING.md - Contribution guidelines
- [x] docs/getting-started.md - Usage guide for Bricks Builder
- [x] docs/acss-tokens.md - Design token reference
- [x] docs/css-standards.md - CSS coding standards
- [x] docs/component-workflow.md - Development workflow (7 stages)
- [x] docs/quick-reference.md - Fast lookup guide

#### Components
- [x] vol-hero - Volunteer Hero section (COMPLETE)
  - Complete BEM structure (20+ classes)
  - Full Control Panel with 25+ variables
  - Individual CSS snippets
  - Combined CSS file
  - Component README
  - Tested in Bricks Builder ✓

#### Development Tools
- [x] claude-codex plugin integration
- [x] frontend-patterns skill applied
- [x] coding-standards skill applied

### 🚧 In Progress

- [ ] vel-help component (Get Involved section) - Planned
- [ ] Additional campaign components - TBD

### 📋 Planned

#### Components (Priority Order)
1. **vel-help** - Get Involved section (volunteer opportunities)
2. **iss-hero** - Issues Hero section
3. **don-form** - Donation form section
4. **evt-list** - Events list section
5. **abo-bio** - About/Bio section
6. **end-hero** - Endorsements section
7. **con-form** - Contact form section

#### Patterns Library
- [ ] Card patterns
- [ ] Button patterns
- [ ] Form field patterns
- [ ] Badge patterns
- [ ] Icon patterns

#### Tooling
- [ ] CSS linter configuration
- [ ] Pre-commit hooks
- [ ] Component generator script
- [ ] Visual regression testing

## Architecture

### Control Panel Pattern

```
Root Element (Block)
├── 🎛️ Control Panel (ALL variables)
│   ├── Section variables
│   ├── Element variables
│   ├── Color variables
│   ├── Spacing variables
│   └── Typography variables
│
└── 🎨 Styles (consume variables)
    └── Children Elements
        └── Consume parent variables
```

**Key Rules:**
1. Variables flow downward only
2. Children never define variables
3. All values use ACSS tokens
4. One Control Panel per component

### File Structure

```
wp-neptune/
├── .1code/
│   └── worktree.json          # Worktree setup
├── components/
│   ├── vol-hero/              # Volunteer Hero (COMPLETE)
│   │   ├── README.md
│   │   ├── vol-hero-complete.css
│   │   └── css/               # Individual snippets
│   └── vel-help/              # Placeholder
├── docs/
│   ├── getting-started.md     # Usage guide
│   ├── acss-tokens.md         # Token reference
│   ├── css-standards.md       # CSS standards
│   ├── component-workflow.md  # Development workflow
│   └── quick-reference.md     # Quick lookup
├── patterns/                  # Reusable patterns (future)
├── CLAUDE.md                  # Control Panel methodology
├── CONTRIBUTING.md            # Contribution guide
└── README.md                  # Project overview
```

## Quality Standards

### CSS Quality Gates

All CSS must meet:
- ✅ No hardcoded values (100% ACSS tokens)
- ✅ All variables in root Control Panel
- ✅ BEM naming followed strictly
- ✅ Component-specific variable prefixes
- ✅ `%root%` placeholder used
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Accessibility support (WCAG AA)
- ✅ Reduced motion support

### Documentation Requirements

All components must include:
- ✅ Component README
- ✅ BEM structure (ASCII tree)
- ✅ Control Panel variables documented
- ✅ Usage instructions
- ✅ ACSS tokens listed
- ✅ Accessibility features noted

### Testing Requirements

All components must be:
- ✅ Tested in Bricks Builder
- ✅ Responsive at all breakpoints
- ✅ Keyboard accessible
- ✅ WCAG AA compliant (color contrast 4.5:1)
- ✅ Reduced motion compatible

## Development Workflow

### Standard Process (7 Stages)

1. **Plan BEM Structure** (30 min)
   - Analyze design mockup
   - Create hierarchy tree
   - Validate naming

2. **Design Control Panel** (30 min)
   - Identify all customizable values
   - Organize into categories
   - Use ACSS tokens

3. **Write CSS** (2-3 hours)
   - Root with Control Panel first
   - Individual class files
   - Responsive rules
   - Accessibility support

4. **Combine CSS** (30 min)
   - Create complete file
   - Add file headers
   - Organize by hierarchy

5. **Document Component** (1 hour)
   - Component README
   - BEM structure
   - Variable reference
   - Usage instructions

6. **Test in Bricks** (1 hour)
   - Visual testing
   - Responsive testing
   - Accessibility testing
   - Customization testing

7. **Commit & PR** (30 min)
   - Conventional commit
   - Comprehensive PR description
   - Request review

**Average time per component**: 5-7 hours

## Git Workflow

### Branch Naming
```
feat/component-name    # New components
fix/component-name     # Bug fixes
docs/topic-name        # Documentation
refactor/component-name # Refactoring
```

### Commit Format
```
<type>: <description>

[optional body]

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

**Types**: `feat`, `fix`, `docs`, `refactor`, `style`, `test`

## Tech Stack

- **CSS** - Custom properties, modern layout (Grid, Flexbox)
- **ACSS** - Automatic CSS design token framework
- **Bricks Builder** - WordPress page builder
- **BEM** - Block Element Modifier methodology
- **Git** - Version control
- **Claude Code** - AI-assisted development
- **claude-codex** - Development patterns plugin

## Dependencies

### Required
- Bricks Builder (WordPress plugin)
- ACSS Framework (Automatic CSS)

### Development
- claude-codex plugin
- Git
- Text editor with CSS support

## Performance

### Optimization Strategy

- Pure CSS (no JavaScript overhead)
- CSS custom properties (efficient cascade)
- Minimal specificity (BEM flat structure)
- No CSS frameworks (ACSS tokens only)
- Modular loading (copy only needed components)

### File Sizes

- Average component: 5-10 KB (complete CSS)
- Minimal HTTP requests (inline in Bricks)
- Zero runtime dependencies

## Browser Support

Following Bricks Builder support:

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

**Mobile**: iOS Safari, Chrome Android

## Accessibility

### WCAG 2.1 Level AA Compliance

All components include:
- Semantic HTML structure
- Keyboard navigation support
- Focus indicators (2px outline)
- Color contrast 4.5:1 minimum
- Reduced motion support
- Screen reader compatibility

## Campaign Context

### Primary Use Case

Bernadette Smith for U.S. Senate campaign website

**Design System:**
- **Colors**: Red (primary), Gold (secondary), Navy (base)
- **Theme**: Patriotic, grassroots, volunteer-focused
- **Audience**: Voters, volunteers, donors
- **Tone**: Professional, accessible, action-oriented

## Next Steps

### Immediate (Week 1)
1. Complete vel-help component
2. Create component generator script
3. Set up CSS linting

### Short-term (Month 1)
1. Build 3-5 core components
2. Establish pattern library
3. Visual regression testing setup

### Long-term (Quarter 1)
1. Complete component library (10+ components)
2. Multiple campaign website implementations
3. Community contributions
4. Plugin marketplace listing

## Resources

### Documentation
- `README.md` - Start here
- `CLAUDE.md` - Methodology
- `CONTRIBUTING.md` - How to contribute
- `docs/` - Comprehensive guides

### Examples
- `components/vol-hero/` - Reference implementation

### External
- [BEM Methodology](https://en.bem.info/)
- [Bricks Builder Docs](https://academy.bricksbuilder.io/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## Contact

**Repository**: github.com/Aventerica89/wp-neptune
**Maintainer**: JB (Aventerica89)
**License**: TBD

---

**Status**: ✅ Project initialized, ready for component development
**Next Component**: vel-help (Get Involved section)
