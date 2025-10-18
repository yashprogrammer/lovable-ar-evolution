import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useTransition } from '@/contexts/TransitionContext';

export const TransitionModel = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/Arious_3DLogo.glb');
  const { isTransitioning } = useTransition();
  const animationProgress = useRef(0);
  const isAnimating = useRef(false);
  const delayTimer = useRef<number>(0);

  useEffect(() => {
    if (isTransitioning && !isAnimating.current) {
      // Wait 400ms for previous section to fade out before starting model animation
      delayTimer.current = 0.4; // 400ms delay
      isAnimating.current = true;
      animationProgress.current = 0;
    }
  }, [isTransitioning]);

  useFrame((state, delta) => {
    if (groupRef.current && isAnimating.current) {
      // Handle delay first (wait for previous section to fade out)
      if (delayTimer.current > 0) {
        delayTimer.current = Math.max(0, delayTimer.current - delta);
        // Keep model hidden during delay
        groupRef.current.scale.setScalar(0);
        groupRef.current.position.z = -5;
        return;
      }

      // Animation duration: 2 seconds (same as Index page)
      const animationDuration = 2;
      const newProgress = Math.min(animationProgress.current + delta / animationDuration, 1);
      animationProgress.current = newProgress;

      // Ease function for smooth animation (easeInOutCubic)
      const ease = (t: number) => t < 0.5 
        ? 4 * t * t * t 
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
      
      const easedProgress = ease(newProgress);

      // Phase 1 (0-0.3): Zoom in and appear
      // Phase 2 (0.3-0.7): Rotate 360 degrees on X-axis (upward)
      // Phase 3 (0.7-1.0): Zoom out and disappear

      if (newProgress < 0.3) {
        // Zoom in phase
        const zoomProgress = newProgress / 0.3;
        const zoomEase = ease(zoomProgress);
        groupRef.current.position.z = -5 + (zoomEase * 5); // From z=-5 to z=0
        groupRef.current.scale.setScalar(zoomEase * 10);
        groupRef.current.rotation.x = 0;
      } else if (newProgress < 0.7) {
        // Rotation phase (360 degrees = 2π radians)
        const rotationProgress = (newProgress - 0.3) / 0.4;
        groupRef.current.position.z = 0;
        groupRef.current.scale.setScalar(10);
        // Rotate upward (negative direction on X-axis)
        groupRef.current.rotation.x = -rotationProgress * Math.PI * 2;
      } else {
        // Zoom out phase
        const zoomOutProgress = (newProgress - 0.7) / 0.3;
        const zoomOutEase = ease(zoomOutProgress);
        groupRef.current.position.z = zoomOutEase * 5; // From z=0 to z=5
        groupRef.current.scale.setScalar((1 - zoomOutEase) * 10);
        groupRef.current.rotation.x = -Math.PI * 2; // Complete rotation
      }

      // End animation when complete
      if (newProgress >= 1) {
        isAnimating.current = false;
        animationProgress.current = 0;
        // Reset position
        if (groupRef.current) {
          groupRef.current.position.z = -5;
          groupRef.current.scale.setScalar(0);
          groupRef.current.rotation.x = 0;
        }
      }
    } else if (!isTransitioning && groupRef.current) {
      // Keep model hidden when not transitioning
      groupRef.current.scale.setScalar(0);
      groupRef.current.position.z = -5;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} scale={10} />
    </group>
  );
};

// Preload the model
useGLTF.preload('/models/Arious_3DLogo.glb');

