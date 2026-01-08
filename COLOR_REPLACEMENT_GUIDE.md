# Winter Chill Palette - Color Replacement Guide

## Color Mappings

Replace ALL occurrences of emerald/gold colors with Winter Chill blues/teals:

### Primary Replacements
```
#059669 → #4F7C82  (emerald → greyish blue)
#10b981 → #4F7C82  (light emerald → greyish blue)
#047857 → #0B2E33  (dark emerald → dark teal)
#22c55e → #4F7C82  (bright emerald → greyish blue)
#6ee7b7 → #93B1B5  (light mint → muted teal)

#d4af37 → #93B1B5  (gold → muted teal)
#fbbf24 → #B8E3E9  (bright gold → sky blue)
#f59e0b → #B8E3E9  (orange gold → sky blue)

#0a0a0a → #0B2E33  (black → dark teal)
#171717 → #0B2E33  (dark grey → dark teal)
#000000 → #0B2E33  (pure black → dark teal)
```

### Component-Specific Updates Needed

**All Components:**
1. Background colors: `bg-[#0a0a0a]` → `bg-[#0B2E33]`
2. Glass effects: `from-[#059669]/10` → `from-[#4F7C82]/10`
3. Borders: `border-[#d4af37]/20` → `border-[#93B1B5]/20`
4. Text colors: `text-[#6ee7b7]` → `text-[#93B1B5]`
5. Gradients: `from-[#fbbf24] to-[#d4af37]` → `from-[#B8E3E9] to-[#93B1B5]`
6. Shadows: `shadow-[#059669]/20` → `shadow-[#4F7C82]/20`
7. Hover states: `hover:border-[#d4af37]` → `hover:border-[#93B1B5]`

## Files Updated ✅
- [x] /src/app/App.tsx (removed dividers)
- [x] /src/app/components/Navigation.tsx
- [x] /src/app/components/HeroLuxury.tsx
- [x] /src/app/components/AboutSection.tsx
- [x] /src/app/components/SkillsGallery.tsx
- [x] /src/app/components/Timeline.tsx
- [x] /src/app/components/Projects.tsx
- [x] /src/app/components/Education.tsx
- [x] /src/app/components/Contact.tsx
- [x] /src/app/components/BackToTop.tsx
- [x] /src/app/components/ScrollProgress.tsx
- [x] /src/app/components/PageLoader.tsx

## Files Still Needing Updates
✅ ALL COMPONENTS UPDATED TO WINTER CHILL PALETTE!

## Quick Find & Replace Commands

In each component file, run these replacements:

```bash
# Emerald → Greyish Blue
#059669 → #4F7C82
#10b981 → #4F7C82
#047857 → #0B2E33
#6ee7b7 → #93B1B5

# Gold → Teal/Sky Blue
#d4af37 → #93B1B5
#fbbf24 → #B8E3E9
#f59e0b → #B8E3E9

# Black → Dark Teal
#0a0a0a → #0B2E33
#171717 → #0B2E33
```

## Testing Checklist
- [ ] All backgrounds are dark teal (#0B2E33)
- [ ] No emerald green visible
- [ ] No gold colors visible
- [ ] All glass effects use blue/teal tones
- [ ] Hover states use muted teal (#93B1B5)
- [ ] CTA buttons use sky blue (#B8E3E9)
- [ ] Section dividers are removed (no spacing)