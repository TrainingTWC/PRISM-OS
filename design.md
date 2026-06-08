# PRISM OS — Design System & Architecture Specification

This document details the design system, styling guidelines, and UI component definitions for **PRISM OS**, functioning as the **Parent Portal** and Master Command Centre layer for all Prism modules.

---

## 1. Visual Language & Identity

PRISM OS utilizes a high-tech, dense command-center aesthetic. It inherits the **Obsidian dark theme** structure from the Prism Platform, but switches operational accents to a **Cyan/Teal spectrum** to reflect its role as the parent governance layer.

```mermaid
flowchart TD
    subgraph ColorPalettes["Color Systems"]
        OB["Obsidian (Grays/Blacks)\nBase backgrounds & surfaces"]
        CY["Cyan/Teal Spectrum\nPRISM OS Parent controls"]
        SEM["Semantic status colors\nSuccess (Green) · Warning (Amber) · Danger (Red)"]
    end
    
    subgraph UITheme["Core Theme Application"]
        BG["--bg-primary: #09090B\n--bg-secondary: #0C0C0F"]
        TXT["--text-primary: #E4E4E9\n--text-secondary: #A1A1AE"]
        ACC["--accent-os: #06B6D4\n--accent-os-dim: rgba(6, 182, 212, 0.1)"]
    end
    
    OB --> BG
    OB --> TXT
    CY --> ACC
```

---

## 2. Design Tokens & CSS Variables

The following custom design tokens are defined in `src/app/globals.css` and applied across all modules:

### A. Base Obsidian Grays
- `--obsidian-950` (Primary Background): `#09090B`
- `--obsidian-900` (Secondary Panel Background): `#0C0C0F`
- `--obsidian-800` (Cards & Dialogs): `#141418`
- `--obsidian-700` (Borders & Dividers): `#1C1C22`
- `--obsidian-600` (Active states): `#27272F`
- `--obsidian-400` (Muted labels): `#52525E`
- `--obsidian-200` (Secondary body text): `#A1A1AE`
- `--obsidian-50` (Primary bright text): `#FAFAFA`

### B. PRISM OS Parent Accents (Cyan Scale)
- `--os-500` (Primary Cyan): `#06B6D4`
- `--os-400` (Hover Cyan): `#22D3EE`
- `--os-600` (Border Cyan): `#0891B2`
- `--os-950` (Active background tint): `rgba(6, 182, 212, 0.12)`

### C. Semantic Alert Indicators
- Success (Fully mapping / Healthy): `#10B37D` (Ember Green)
- Warning (Missing maps / Stale): `#F59E0B` (Amber)
- Critical (Duplicates / Errors): `#EF4444` (Red)

---

## 3. Typography & Hierarchy

To match the operational platform interface, PRISM OS utilizes a double-font setup:
- **Primary Body Font**: `Geist` (`sans-serif`) for text lists, descriptions, and labels.
- **Data & Monospace Font**: `Geist Mono` (`monospace`) for codes, IDs, metric counters, and table headers.

### Font Styles & Scaling
1. **App Title / Header**: `font-black text-2xl tracking-tight text-white`
2. **Tab Overline Labels**: `font-bold text-[10px] uppercase tracking-[0.15em] text-slate-500`
3. **Table Headers**: `font-bold text-[10px] uppercase tracking-wider text-slate-500`
4. **Metrics / Numbers**: `font-black text-3xl font-mono-value tracking-tight`

---

## 4. UI Layout Patterns & Surfaces

### A. Glassmorphic Surface Cards (`.glass`)
Cards and data containers implement subtle transparency and border highlights:
```css
.glass {
  background: rgba(20, 20, 24, 0.7);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  box-shadow: 
    0 4px 24px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.02);
}
```

### B. Interactive Layouts (`.glass-interactive`)
Hover transitions used on Launcher buttons and navigation elements:
```css
.glass-interactive:hover {
  border-color: rgba(6, 182, 212, 0.25);
  box-shadow: 0 0 30px rgba(6, 182, 212, 0.08);
  transform: translateY(-2px);
}
```

### C. Motion & Animation Transitions
- **Fade-In-Up** (`.animate-fadeInUp`): Used for landing layouts to load metrics and grids with staggered delays.
- **Pulse Indicators**: Used on active connection check indicators for sub-apps.
