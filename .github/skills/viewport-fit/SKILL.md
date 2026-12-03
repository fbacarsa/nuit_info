---
name: viewport-fit
description: 'Make React screens responsive without losing their current visual scale or composition. Use when layouts, dialogs, artboards, or controls exceed the viewport on desktop, tablet, or mobile.'
argument-hint: 'Which screens or viewport sizes should be checked?'
---

# Responsive Viewport Fit

Use this checklist when adapting this React + Vite + Tailwind app so every screen fits the available viewport while retaining its current visual hierarchy and intended composition.

## Checklist

1. Inventory the affected routes and overlays from `src/App.tsx`; include the index, globe, login, truth, filters, and roulette views when applicable.
2. Find the actual sizing constraints in each owning component: fixed pixel offsets, fixed widths/heights, artboard or SVG viewBoxes, absolute positioning, and `overflow-hidden` ancestors.
3. Check representative desktop, tablet, and narrow/mobile viewport sizes in both orientations where layout changes. Treat width and height as constraints; a short landscape viewport can overflow even when it is wide.
4. When a screen composition exceeds the viewport, scale the composition proportionally to fit both available width and height, preserving the relative size of text, controls, and artwork. Avoid independently shrinking individual elements. If the result makes content or controls unusable, keep them usable with responsive reflow or bounded scrolling instead of clipping them.
5. Ensure content and controls remain visible, reachable, and usable. Replace accidental clipping with responsive reflow or bounded scrolling for genuinely long content; keep decorative overflow clipped only when intentional.
6. Recheck overlays independently from their base screen, including close/apply actions, keyboard focus, and scrolling when the overlay is taller than the viewport.
7. Verify no unintended horizontal or vertical page overflow, overlap, clipped text, or inaccessible controls at the checked sizes. Run the production build and inspect the changed screens in the browser at the smallest and largest target viewports.

## Completion Criteria

- Every affected screen and overlay fits its target viewport without unintended clipping or page-level overflow.
- Typography and key visual proportions remain consistent with the existing design; oversized compositions scale as a whole rather than distorting individual elements.
- Long content remains reachable, and all primary interactions still work at narrow and short viewport sizes.
- The production build succeeds and visual checks cover the responsive breakpoints changed.