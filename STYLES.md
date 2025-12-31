# STYLES.md - TRIVU Ecommerce Design System

> A minimal, dark-mode-first design system inspired by premium sportswear ecommerce. Designed for high-impact visual presence with excellent readability and smooth interactions.

---

## Design Philosophy

**Core Principles:**
- **Dark Elegance**: Deep, rich backgrounds that make products pop
- **Bold Typography**: Strong hierarchy with impactful headings
- **Vibrant Accents**: Warm accent colors (orange/amber) against cool neutrals
- **Generous Whitespace**: Let products breathe with strategic spacing
- **Smooth Interactions**: Micro-animations and hover states that feel premium

---

## Color Palette

### Primary Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-background` | `#0A0A0A` | Main page background |
| `--color-surface` | `#141414` | Cards, modals, elevated surfaces |
| `--color-surface-elevated` | `#1A1A1A` | Hover states, secondary surfaces |

### Accent Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-accent-primary` | `#F97316` | CTA buttons, highlights, badges |
| `--color-accent-secondary` | `#FB923C` | Hover states, secondary actions |
| `--color-accent-warm` | `#FDE047` | Sale tags, special promotions |

### Text Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-text-primary` | `#FFFFFF` | Headings, important text |
| `--color-text-secondary` | `#A1A1AA` | Body text, descriptions |
| `--color-text-muted` | `#71717A` | Subtle text, labels |
| `--color-text-inverted` | `#0A0A0A` | Text on light/accent backgrounds |

### Functional Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-success` | `#22C55E` | In stock, success states |
| `--color-warning` | `#EAB308` | Low stock, warnings |
| `--color-error` | `#EF4444` | Errors, remove actions |
| `--color-border` | `rgba(255,255,255,0.08)` | Subtle dividers |
| `--color-border-strong` | `rgba(255,255,255,0.15)` | Visible borders |

---

## Typography

### Font Stack
```css
--font-primary: 'Inter', 'SF Pro Display', -apple-system, sans-serif;
--font-accent: 'Space Grotesk', 'Inter', sans-serif; /* For hero headlines */
```

### Type Scale

| Level | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `display-xl` | 72px / 4.5rem | 800 | 1.0 | Hero headlines |
| `display-lg` | 48px / 3rem | 700 | 1.1 | Section headers |
| `heading-xl` | 32px / 2rem | 700 | 1.2 | Page titles |
| `heading-lg` | 24px / 1.5rem | 600 | 1.3 | Card titles |
| `heading-md` | 20px / 1.25rem | 600 | 1.4 | Subsections |
| `body-lg` | 18px / 1.125rem | 400 | 1.6 | Lead paragraphs |
| `body-md` | 16px / 1rem | 400 | 1.6 | Body text |
| `body-sm` | 14px / 0.875rem | 400 | 1.5 | Captions, meta |
| `caption` | 12px / 0.75rem | 500 | 1.4 | Labels, badges |

### Letter Spacing
```css
--tracking-tight: -0.02em;   /* Headlines */
--tracking-normal: 0;         /* Body */
--tracking-wide: 0.05em;      /* Labels, buttons */
--tracking-wider: 0.1em;      /* Category labels */
```

---

## Spacing System

Based on 4px base unit:

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight gaps |
| `--space-2` | 8px | Icon padding |
| `--space-3` | 12px | Button padding-y |
| `--space-4` | 16px | Card padding, gaps |
| `--space-6` | 24px | Section gaps |
| `--space-8` | 32px | Component spacing |
| `--space-12` | 48px | Section margins |
| `--space-16` | 64px | Large section gaps |
| `--space-24` | 96px | Hero spacing |
| `--space-32` | 128px | Section spacing |

### Container Widths
```css
--container-sm: 640px;   /* Narrow content */
--container-md: 768px;   /* Medium content */
--container-lg: 1024px;  /* Standard content */
--container-xl: 1280px;  /* Wide content */
--container-2xl: 1440px; /* Full width */
```

---

## Component Styles

### Buttons

#### Primary Button (Accent)
```css
.btn-primary {
  background: var(--color-accent-primary);
  color: var(--color-text-inverted);
  font-weight: 600;
  padding: 14px 28px;
  border-radius: 8px;
  letter-spacing: var(--tracking-wide);
  transition: all 0.2s ease;
}
.btn-primary:hover {
  background: var(--color-accent-secondary);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(249, 115, 22, 0.25);
}
```

#### Secondary Button (Outlined)
```css
.btn-secondary {
  background: transparent;
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-strong);
  padding: 14px 28px;
  border-radius: 8px;
}
.btn-secondary:hover {
  background: var(--color-surface-elevated);
  border-color: var(--color-text-primary);
}
```

#### Icon Button
```css
.btn-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### Cards

#### Product Card
```css
.product-card {
  background: var(--color-surface);
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  transition: all 0.3s ease;
}
.product-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}
```

#### Feature Card (Dark with gradient)
```css
.feature-card {
  background: linear-gradient(135deg, #1A1A1A 0%, #0A0A0A 100%);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 32px;
}
```

### Badges

```css
.badge-new {
  background: var(--color-accent-primary);
  color: var(--color-text-inverted);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 4px 10px;
  border-radius: 4px;
}

.badge-sale {
  background: var(--color-error);
  /* Same styling as badge-new */
}
```

### Navigation

#### Header
```css
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
  height: 72px;
}
```

#### Nav Links
```css
.nav-link {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: color 0.2s ease;
}
.nav-link:hover, .nav-link.active {
  color: var(--color-text-primary);
}
```

---

## Grid Layouts

### Product Grid
```css
/* Mobile: 2 columns */
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

/* Tablet: 3 columns */
@media (min-width: 768px) {
  .product-grid { grid-template-columns: repeat(3, 1fr); gap: 24px; }
}

/* Desktop: 4 columns */
@media (min-width: 1024px) {
  .product-grid { grid-template-columns: repeat(4, 1fr); gap: 32px; }
}
```

### Category Grid (Trivu-style)
```css
.category-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
```

---

## Animation & Transitions

### Timing Functions
```css
--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
```

### Common Animations
```css
/* Fade in up */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Scale in */
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

/* Slide in from right */
@keyframes slideInRight {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
```

### Hover Transitions
- **Default**: `transition: all 0.2s var(--ease-smooth)`
- **Images**: `transition: transform 0.5s var(--ease-out-expo)`
- **Overlays**: `transition: opacity 0.3s var(--ease-smooth)`

---

## Shadows

```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.3);
--shadow-md: 0 8px 24px rgba(0, 0, 0, 0.4);
--shadow-lg: 0 16px 48px rgba(0, 0, 0, 0.5);
--shadow-xl: 0 24px 64px rgba(0, 0, 0, 0.6);
--shadow-glow: 0 0 40px rgba(249, 115, 22, 0.2); /* Accent glow */
```

---

## Iconography

- **Style**: Outlined, 24px default size
- **Library**: Lucide React (recommended) or Material Symbols
- **Stroke Width**: 1.5px
- **Sizes**: 16px (small), 24px (default), 32px (large)

---

## Responsive Breakpoints

```css
--breakpoint-sm: 640px;   /* Mobile landscape */
--breakpoint-md: 768px;   /* Tablet */
--breakpoint-lg: 1024px;  /* Desktop */
--breakpoint-xl: 1280px;  /* Large desktop */
--breakpoint-2xl: 1536px; /* Extra large */
```

---

## Accessibility

- **Minimum contrast ratio**: 4.5:1 for body text, 3:1 for large text
- **Focus states**: Visible focus rings (2px solid accent color)
- **Touch targets**: Minimum 44x44px
- **Reduced motion**: Respect `prefers-reduced-motion` preference

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
