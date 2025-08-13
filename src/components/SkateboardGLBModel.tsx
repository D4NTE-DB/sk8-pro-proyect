import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Group } from 'three';

interface SkateboardGLBModelProps {
  scale?: number;
  position?: [number, number, number];
  autoRotate?: boolean;
}

function ErrorFallback() {
  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 0.08, 0.6]} />
        <meshStandardMaterial color="#ff6b6b" wireframe />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <planeGeometry args={[1.5, 0.2]} />
        <meshBasicMaterial color="#ff6b6b" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

export default function SkateboardGLBModel({ 
  scale = 1, 
  position = [0, 0, 0], 
  autoRotate = true 
}: SkateboardGLBModelProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  
  // Always call hooks at the top level - useGLTF must be called unconditionally
  const gltf = useGLTF('/skateboard_free_model.glb');
  const scene = gltf?.scene;
  
  // Animation frame - always called
  useFrame((state) => {
    if (groupRef.current && autoRotate) {
      const t = state.clock.elapsedTime;
      
      if (hovered) {
        // Faster rotation when hovered
        groupRef.current.rotation.y = t * 1.5;
        groupRef.current.rotation.x = Math.sin(t * 2) * 0.1;
      } else {
        // Smooth floating rotation
        groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.8 + t * 0.1;
        groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.15;
        groupRef.current.position.y = position[1] + Math.sin(t * 0.7) * 0.05;
      }
    }
  });

  // Return error fallback if there's no scene (GLB failed to load)
  if (!scene) {
    return <ErrorFallback />;
  }

  return (
    <group 
      ref={groupRef}
      position={position}
      scale={[scale, scale, scale]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <primitive 
        object={scene?.clone()} 
        dispose={null}
        castShadow
        receiveShadow
      />
      
      {/* Add a subtle glow effect when hovered */}
      {hovered && (
        <pointLight 
          position={[0, 0.5, 0]} 
          intensity={0.5} 
          distance={3}
          color="#4ECDC4"
        />
      )}
    </group>
  );
}

// Preload the model
useGLTF.preload('/skateboard_free_model.glb');