# Kate Ratemo Portfolio - Unified Design System

## Vision
Warm editorial typography and precise, understated technical details.

A world-class multidisciplinary technology and creative portfolio with:
- Strong editorial language throughout
- Consistent typography hierarchy
- Unified color palette (brown text, cream backgrounds, pastel blue accents)
- Responsive excellence across all breakpoints

---

## Color Palette

### Primary Colors
| Variable | Hex | Usage |
|----------|-----|-------|
| `--dark-brown` | #2d1810 | Main text, headings |
| `--light-brown` | #3d2817 | Secondary text, hover states |
| `--golden-brown` | #b88c64 | Fine rules and secondary lines in diagrams |

### Blue accents
| Variable | Hex/RGB | Usage |
|----------|---------|-------|
| `--logo-blue` | #87b9f5 | Graph markers and technical lines |
| `--accent-blue` | #c8e1ff | Buttons, highlights and links |
| `--pale-blue` | #e9f3ff | Quiet surfaces such as service tags |
| `--accent-blue-light` | rgba(200, 225, 255, 0.4) | Backgrounds, overlays |
| `--accent-blue-muted` | rgba(200, 225, 255, 0.15) | Subtle accents, borders |

Editorial labels use the theme-aware `--site-eyebrow` token. Dividers use `--site-rule`. The footer uses that divider and shares the page background.

### Backgrounds
| Variable | Hex | Usage |
|----------|-----|-------|
| `--bg-cream` | #fafaf8 | Neutral section backgrounds |
| `--bg-warm` | #fef9f6 | Warm section backgrounds |
| `--bg-white` | #ffffff | Cards, content areas |

### Text Colors
| Variable | Hex | Usage |
|----------|-----|-------|
| `--text-primary` | #2d1810 | Body text, primary headings |
| `--text-secondary` | #3d2817 | Secondary text, subtitles |
| `--text-muted` | #666666 | Descriptions, helper text |

---

## Typography System

### Font Families
- **Headers**: Playfair Display (serif) - 500-700 weight
- **Body**: DM Sans (sans-serif) - 400-600 weight

### Type Scale (Desktop)
- **h1** (Hero): 4rem
- **h2** (Section): 3.5rem
- **h3** (Subsection): 1.8-2.2rem
- **Body**: 1rem-1.15rem
- **Small/Label**: 0.65rem-0.95rem

### Type Scale (Tablet)
- **h1**: 3.5rem
- **h2**: 2.8rem
- **h3**: 1.6-1.9rem

### Type Scale (Mobile)
- **h1**: 2.5rem
- **h2**: 2rem
- **h3**: 1.3-1.6rem

---

## Section Styling

### Consistent Elements Across All Sections
1. **Section Label** (Small caps)
   - Font: DM Sans, 0.65-0.7rem
   - Letter-spacing: 0.3em
   - Color: `--light-brown`
   - Weight: 800

2. **Section Heading**
   - Font: Playfair Display
   - Size: 3.5rem (desktop), 2.8rem (tablet), 2rem (mobile)
   - Color: `--dark-brown`
   - Weight: 500
   - Margin-bottom: 2rem

3. **Section Intro/Statement**
   - Font: DM Sans, 1.15rem
   - Color: `--light-brown`
   - Line-height: 1.8
   - Max-width: 850px

4. **Section Background**
   - Gradient or solid from: `--bg-warm` to `--bg-cream`
   - Or solid: `--bg-cream`
   - Padding: 7rem 5% (desktop), 5rem 4% (tablet), 3.5rem 4% (mobile)

---

## Sections Breakdown

### 1. Hero
- **Background**: Image with warm overlay
- **Text**: White/dark brown
- **Accent**: Pastel blue button (primary CTA)
- **Typography**: Large, bold, centered
- **Status**: ✅ Established pattern

### 2. Selected Work
- **Style**: Editorial - image-based cards
- **Layout**: 4-column responsive grid
- **Text**: Overlay on images (hover reveal)
- **Accent**: Pastel blue on hover
- **Typography**: Hierarchy: Title > Categories > Description
- **Status**: ✅ Established pattern

### 3. What I Do (Services)
- **Style**: Editorial - numbered cards (01-04)
- **Layout**: 2-column (desktop), stacked (mobile)
- **Text**: Visible always (not hidden)
- **Accent**: Pastel blue numbers, borders on hover
- **Typography**: Bold numbers, strong titles, supporting text
- **Status**: ✅ Established pattern

### 4. My Approach
- **Style**: Editorial - numbered principles (01-04)
- **Layout**: Vertical sequence with connecting line
- **Text**: Numbers, titles, descriptions
- **Accent**: Pastel blue numbers, connecting line, hover states
- **Typography**: Oversized numbers, serif titles, body text
- **Status**: ✅ Established pattern

### 5. Highlights
- **Style**: Editorial - featured + supporting cards
- **Layout**: Asymmetric grid (1.8fr : 1fr, featured spans 3)
- **Text**: Numbers, metric, category, description
- **Accent**: Pastel blue gradient, numbers, borders
- **Typography**: Large numbers, bold metrics, supporting text
- **Status**: ✅ New pattern (needs refinement)

### 6. Blog Posts (Legacy)
- **Current**: White cards with shadows, pink tags
- **Should Be**: Editorial - match above sections
- **Priority**: MEDIUM - Consolidate or separate clearly

### 7. Featured Projects (Legacy)
- **Current**: White cards with text overlay
- **Should Be**: Either remove or consolidate with Selected Work
- **Priority**: MEDIUM - Avoid repetition

---

## Interaction Patterns

### Hover States
- **Number Color**: `--accent-blue` → `--light-brown`
- **Number Opacity**: 0.7 → 1.0
- **Number Transform**: translateY(-4px) or translateX
- **Title Color**: `--dark-brown` → `--light-brown`
- **Description Color**: `--text-muted` → `--light-brown`
- **Card Shadow/Border**: Enhanced visibility
- **Button**: Translate, shadow enhancement

### Timing
- **Duration**: 0.3s-0.4s
- **Easing**: cubic-bezier(0.25, 0.46, 0.45, 0.94)

---

## Spacing System

### Section Padding (Desktop)
- **Top**: 7rem
- **Bottom**: 7rem
- **Left/Right**: 5%

### Section Padding (Tablet)
- **Top**: 5rem
- **Bottom**: 5rem
- **Left/Right**: 4%

### Section Padding (Mobile)
- **Top**: 3.5rem
- **Bottom**: 3.5rem
- **Left/Right**: 4%

### Internal Gaps
- **Between major elements**: 3rem
- **Between cards**: 2rem-3rem
- **Between text blocks**: 1.5rem-2rem

---

## What Needs Fixing

### Critical
1. ❌ **Blog Posts section** - No section wrapper, uses old pink styling
2. ❌ **Featured Projects section** - Duplicate of work, old styling
3. ❌ **Color inconsistency** - Pink tokens still referenced in old rules
4. ❌ **H1 override** - `.hero p` has `!important` color rule

### High Priority
1. ✅ **Accent blue strategy** - Pastel blue as primary accent
2. ✅ **Typography hierarchy** - Consistent scale across sections
3. ⚠️ **Editorial language** - Apply consistently to all sections

### Medium Priority
1. ⚠️ **Responsive refinement** - Smooth breakpoint transitions
2. ⚠️ **Legacy card styles** - Remove or consolidate pink-based styling

---

## Implementation Notes

- Use CSS Grid for layouts (supports asymmetric designs)
- Pseudo-elements for decorative lines (connecting lines, borders)
- Gradient backgrounds for section variety
- Transparent overlays for depth
- Mobile-first responsive approach
- Smooth transitions (not animations) for interactions
- Semantic HTML structure (h1→h6 hierarchy)
