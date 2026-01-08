import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { Crown3D } from './Crown3D';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

export function Scene3D() {
  const crownRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!crownRef.current) return;

    const crown = crownRef.current;

    // Create GSAP timeline for scroll-based transformations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    // Hero: Front Profile (Centered, large)
    tl.to(crown.position, {
      x: 0,
      y: 0,
      z: 0,
      duration: 1,
    })
      .to(crown.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1,
      }, '<')
      .to(crown.scale, {
        x: 1.2,
        y: 1.2,
        z: 1.2,
        duration: 1,
      }, '<')

      // About: Left Profile (Shifted to the right side)
      .to(crown.position, {
        x: 3,
        y: 0.5,
        z: -1,
        duration: 1,
      })
      .to(crown.rotation, {
        x: 0.3,
        y: Math.PI * 0.25,
        z: 0,
        duration: 1,
      }, '<')
      .to(crown.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1,
      }, '<')

      // Skills: Top-Down Profile (Rotating slowly)
      .to(crown.position, {
        x: 0,
        y: 1.5,
        z: 0,
        duration: 1,
      })
      .to(crown.rotation, {
        x: Math.PI * 0.5,
        y: Math.PI * 0.5,
        z: 0,
        duration: 1,
      }, '<')
      .to(crown.scale, {
        x: 0.9,
        y: 0.9,
        z: 0.9,
        duration: 1,
      }, '<')

      // Experience: Right Profile (Shifted to the left side)
      .to(crown.position, {
        x: -3,
        y: 0,
        z: -0.5,
        duration: 1,
      })
      .to(crown.rotation, {
        x: 0.2,
        y: -Math.PI * 0.3,
        z: 0.1,
        duration: 1,
      }, '<')
      .to(crown.scale, {
        x: 1.1,
        y: 1.1,
        z: 1.1,
        duration: 1,
      }, '<')

      // Projects: Extreme Close-up (Focus on texture/detail)
      .to(crown.position, {
        x: 0,
        y: 0,
        z: 2,
        duration: 1,
      })
      .to(crown.rotation, {
        x: Math.PI * 0.15,
        y: Math.PI * 0.6,
        z: Math.PI * 0.1,
        duration: 1,
      }, '<')
      .to(crown.scale, {
        x: 1.8,
        y: 1.8,
        z: 1.8,
        duration: 1,
      }, '<')

      // Education: Bottom-Up Profile (Angled)
      .to(crown.position, {
        x: 2,
        y: -1.2,
        z: 0,
        duration: 1,
      })
      .to(crown.rotation, {
        x: -Math.PI * 0.4,
        y: Math.PI * 0.2,
        z: 0,
        duration: 1,
      }, '<')
      .to(crown.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1,
      }, '<')

      // Contact: Small, centered, floating
      .to(crown.position, {
        x: 0,
        y: 0.8,
        z: 0,
        duration: 1,
      })
      .to(crown.rotation, {
        x: Math.PI * 0.1,
        y: Math.PI * 2,
        z: 0,
        duration: 1,
      }, '<')
      .to(crown.scale, {
        x: 0.7,
        y: 0.7,
        z: 0.7,
        duration: 1,
      }, '<');

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#93B1B5" />

        <group ref={crownRef}>
          <Crown3D />
        </group>

        <ContactShadows
          opacity={0.4}
          scale={15}
          blur={2.5}
          far={4}
          resolution={256}
          color="#000000"
        />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}