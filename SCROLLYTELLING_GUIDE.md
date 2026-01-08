# 3D Scrollytelling Portfolio - Complete Guide

## Overview

This is a high-end 3D interactive scrollytelling portfolio featuring a geometric crown that transforms through 7 distinct sections as users scroll. Built with React, Three.js, GSAP, and Tailwind CSS.

## Technical Stack

- **Framework**: React (Vite)
- **3D Engine**: Three.js via @react-three/fiber and @react-three/drei
- **Animation**: GSAP with ScrollTrigger
- **Styling**: Tailwind CSS
- **Palette**: Imperial Emerald & Gold (#059669, #d4af37, #fbbf24)

## File Structure

```
/src/app/
├── App.tsx                          # Original portfolio (static)
├── App3D.tsx                        # 3D Scrollytelling portfolio
└── components/
    ├── Crown3D.tsx                  # 3D Crown geometry
    ├── Scene3D.tsx                  # Canvas setup + GSAP timeline
    └── ScrollytellingPortfolio.tsx  # 7 HTML sections
```

## How to Use

### Switch to 3D Version

In `/src/main.tsx`, change the import:

```tsx
// Before (static version)
import App from './app/App';

// After (3D scrollytelling version)
import App from './app/App3D';
```

### The 7 Sections & 3D Transformations

Each section triggers a unique 3D transformation:

#### 1. **Hero** - Front Profile (Centered, Large)
- Position: `(0, 0, 0)`
- Rotation: `(0, 0, 0)`
- Scale: `1.2x`
- **Purpose**: Dramatic introduction with full-frontal crown view

#### 2. **About** - Left Profile (Shifted Right)
- Position: `(3, 0.5, -1)`
- Rotation: `(0.3, π/4, 0)`
- Scale: `1x`
- **Purpose**: Content on left, crown floats on right side

#### 3. **Skills** - Top-Down Profile (Rotating)
- Position: `(0, 1.5, 0)`
- Rotation: `(π/2, π/2, 0)`
- Scale: `0.9x`
- **Purpose**: Bird's eye view showing intricate geometry

#### 4. **Experience** - Right Profile (Shifted Left)
- Position: `(-3, 0, -0.5)`
- Rotation: `(0.2, -π/3, 0.1)`
- Scale: `1.1x`
- **Purpose**: Content on right, crown floats on left side

#### 5. **Projects** - Extreme Close-up
- Position: `(0, 0, 2)`
- Rotation: `(π/6, π*0.6, π/10)`
- Scale: `1.8x`
- **Purpose**: Show material detail, chrome/gold reflections

#### 6. **Education** - Bottom-Up Profile (Angled)
- Position: `(2, -1.2, 0)`
- Rotation: `(-π/4, π/5, 0)`
- Scale: `1x`
- **Purpose**: Unique upward perspective

#### 7. **Contact** - Small, Centered, Floating
- Position: `(0, 0.8, 0)`
- Rotation: `(π/10, 2π, 0)`
- Scale: `0.7x`
- **Purpose**: Subtle presence, invites interaction

## How to Swap the Crown with Your Own .GLB Model

### Step 1: Prepare Your Model

1. Export your 3D model as `.glb` or `.gltf`
2. Optimize it (keep under 5MB for web performance)
3. Place it in `/public/models/your-model.glb`

### Step 2: Update Crown3D.tsx

Replace the procedural geometry with GLB loader:

```tsx
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

export function Crown3D() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Load your GLB model
  const { scene } = useGLTF('/models/your-model.glb');

  // Slow continuous rotation
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} scale={1} />
    </group>
  );
}

// Preload for better performance
useGLTF.preload('/models/your-model.glb');
```

### Step 3: Adjust Transformations (Optional)

Your model might have different dimensions. Adjust positions/scales in `Scene3D.tsx`:

```tsx
// Example: If your model is too large
.to(crown.scale, {
  x: 0.5,  // Reduce from 1.2 to 0.5
  y: 0.5,
  z: 0.5,
  duration: 1,
}, '<')
```

### Step 4: Material Overrides (Optional)

Apply custom materials to your model:

```tsx
import { MeshPhysicalMaterial } from 'three';

// Inside Crown3D component
useEffect(() => {
  scene.traverse((child) => {
    if (child.isMesh) {
      child.material = new MeshPhysicalMaterial({
        color: '#d4af37',
        metalness: 0.9,
        roughness: 0.1,
        transmission: 0.1,
        thickness: 0.5,
      });
    }
  });
}, [scene]);
```

## Animation Customization

### Change Scroll Speed

In `Scene3D.tsx`, adjust the `scrub` value:

```tsx
scrollTrigger: {
  trigger: '.scroll-container',
  start: 'top top',
  end: 'bottom bottom',
  scrub: 1,  // Higher = smoother but slower (try 0.5-3)
},
```

### Add Rotation Effects

```tsx
// Add to any section's rotation animation
.to(crown.rotation, {
  x: Math.PI * 2,  // Full 360° rotation
  y: Math.PI * 0.5,
  z: 0,
  duration: 1,
}, '<')
```

### Disable Auto-Rotation

In `Crown3D.tsx`, remove/comment out:

```tsx
// useFrame((state, delta) => {
//   if (groupRef.current) {
//     groupRef.current.rotation.y += delta * 0.2;
//   }
// });
```

## Lighting & Environment

### Change Studio Environment

In `Scene3D.tsx`:

```tsx
<Environment 
  preset="sunset"  // Options: sunset, dawn, night, warehouse, forest, apartment, studio, city, park, lobby
/>
```

### Custom Lighting

```tsx
<Canvas>
  <ambientLight intensity={0.8} />
  <spotLight 
    position={[15, 15, 15]} 
    angle={0.2} 
    intensity={2} 
    castShadow 
  />
  <pointLight position={[0, 10, 0]} intensity={1.5} color="#fbbf24" />
  // ... rest of scene
</Canvas>
```

## Performance Optimization

### 1. Reduce Shadow Resolution

```tsx
<ContactShadows
  resolution={128}  // Default: 256 (lower = better performance)
  blur={2}
/>
```

### 2. Optimize Model Geometry

Use tools like [gltf-transform](https://gltf-transform.donmccurdy.com/) to reduce poly count.

### 3. Lazy Load Sections

```tsx
import { lazy, Suspense } from 'react';

const Crown3D = lazy(() => import('./components/Crown3D'));

// In component
<Suspense fallback={<div>Loading 3D...</div>}>
  <Crown3D />
</Suspense>
```

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ Mobile: Works but may be slower on older devices

## Common Issues & Solutions

### Issue: Model appears too dark
**Solution**: Increase ambient light or add point lights

### Issue: Scroll feels laggy
**Solution**: Reduce `scrub` value in ScrollTrigger, lower shadow resolution

### Issue: Model not visible
**Solution**: Check camera position, model scale, and lighting

### Issue: Animations feel abrupt
**Solution**: Increase `duration` values in GSAP timeline

## Advanced Customization

### Add Particle Effects

```tsx
import { Stars } from '@react-three/drei';

<Canvas>
  <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
  {/* ... rest of scene */}
</Canvas>
```

### Add Post-Processing Effects

```tsx
import { EffectComposer, Bloom } from '@react-three/postprocessing';

<Canvas>
  {/* ... scene content */}
  <EffectComposer>
    <Bloom intensity={0.5} luminanceThreshold={0.9} />
  </EffectComposer>
</Canvas>
```

## Credits

- **3D**: Three.js, @react-three/fiber, @react-three/drei
- **Animation**: GSAP ScrollTrigger
- **Design**: Imperial Emerald & Gold luxury palette
- **Developer**: Built for Rizve Ahmad's portfolio

## License

MIT - Feel free to use and modify for your own projects!

---

**Need help?** Check the official docs:
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Drei](https://github.com/pmndrs/drei)
- [GSAP ScrollTrigger](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
