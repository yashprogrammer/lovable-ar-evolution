import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { TransitionModel } from './TransitionModel';
import { useTransition } from '@/contexts/TransitionContext';

export const TransitionCanvas = () => {
  const { isTransitioning } = useTransition();

  return (
    <div 
      className={`fixed inset-0 transition-opacity duration-300 pointer-events-none ${
        isTransitioning ? 'opacity-100 z-50' : 'opacity-0 z-0'
      }`}
    >
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />

        {/* Lighting */}
        <ambientLight intensity={1} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
        <pointLight position={[10, 10, 5]} intensity={0.5} color="#6366f1" />

        {/* Transition 3D Model */}
        <TransitionModel />

        {/* Environment for reflections */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

