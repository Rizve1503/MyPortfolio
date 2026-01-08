# 3D Scrollytelling Components

## Quick Start

### 1. Activate the 3D Portfolio

Edit `/src/main.tsx`:

```tsx
import App from './app/App3D';  // Change from './app/App'
```

### 2. Component Overview

#### `Crown3D.tsx`
The 3D model itself - a procedural geometric crown made from:
- **TorusKnotGeometry**: Central twisted ring
- **6 Icosahedrons**: Surrounding diamonds

**Materials**: Glass-like transmission materials with:
- Gold (#d4af37) for main crown
- Emerald (#059669) for surrounding gems
- Chrome aberration for prismatic effects

#### `Scene3D.tsx`
The Three.js canvas + GSAP ScrollTrigger setup:
- Fixed position (overlay)
- Scroll-driven transformations for 7 sections
- Studio lighting + contact shadows
- Camera positioned at `(0, 0, 8)` with 50° FOV

#### `ScrollytellingPortfolio.tsx`
The HTML content layer with 7 sections:
1. Hero
2. About
3. Skills
4. Experience
5. Projects
6. Education
7. Contact

Each section is `min-h-screen` for full-viewport scrolling.

## Customization Quick Reference

### Change Crown Color

In `Crown3D.tsx`:

```tsx
<MeshTransmissionMaterial
  color="#YOUR_COLOR"  // Change from #d4af37
  // ... other props
/>
```

### Adjust Camera Distance

In `Scene3D.tsx`:

```tsx
<Canvas camera={{ 
  position: [0, 0, 10],  // Increase Z for farther view
  fov: 45                // Decrease for less distortion
}}>
```

### Modify Section Transformations

In `Scene3D.tsx`, each `.to()` block controls one section:

```tsx
// Example: Make Hero section crown larger
.to(crown.scale, {
  x: 2.0,  // Change from 1.2
  y: 2.0,
  z: 2.0,
  duration: 1,
}, '<')
```

### Add Your Own GLB Model

Replace the entire `Crown3D.tsx` with:

```tsx
import { useGLTF } from '@react-three/drei';

export function Crown3D() {
  const { scene } = useGLTF('/models/your-model.glb');
  
  return <primitive object={scene} scale={1} />;
}

useGLTF.preload('/models/your-model.glb');
```

## Animation Timeline Breakdown

```
Scroll 0%    → Section 1 (Hero)       → Position(0,0,0), Scale(1.2)
Scroll 14%   → Section 2 (About)      → Position(3,0.5,-1), Scale(1.0)
Scroll 28%   → Section 3 (Skills)     → Position(0,1.5,0), Scale(0.9)
Scroll 42%   → Section 4 (Experience) → Position(-3,0,-0.5), Scale(1.1)
Scroll 57%   → Section 5 (Projects)   → Position(0,0,2), Scale(1.8)
Scroll 71%   → Section 6 (Education)  → Position(2,-1.2,0), Scale(1.0)
Scroll 85%   → Section 7 (Contact)    → Position(0,0.8,0), Scale(0.7)
```

## Troubleshooting

**Crown not visible?**
- Check browser console for errors
- Verify Three.js/Fiber/Drei are installed
- Try increasing ambient light intensity

**Scroll feels jumpy?**
- Increase `scrub` value in ScrollTrigger config
- Reduce number of geometries in crown

**Performance issues?**
- Lower ContactShadows resolution
- Reduce icosahedron count from 6 to 3
- Disable auto-rotation in `useFrame`

## Dependencies

Required packages (already installed):
```json
{
  "three": "^0.182.0",
  "@react-three/fiber": "^9.5.0",
  "@react-three/drei": "^10.7.7",
  "gsap": "^3.14.2"
}
```

## File Dependencies

```
App3D.tsx
└── ScrollytellingPortfolio.tsx
    └── Scene3D.tsx
        └── Crown3D.tsx
```

All files are self-contained with no external dependencies on the original portfolio components.
