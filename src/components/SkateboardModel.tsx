import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export default function SkateboardModel() {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  // Smooth rotation and floating animation
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.4 + (hovered ? t * 0.5 : 0);
      groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;
      groupRef.current.position.y = Math.sin(t * 0.7) * 0.03;
    }
  });

  // Skateboard dimensions (scaled appropriately for the card)
  const deckLength = 3.2;
  const deckWidth = 0.8;
  const deckThickness = 0.08;
  const wheelRadius = 0.12;
  const wheelWidth = 0.15;
  const truckWidth = 0.6;
  const truckHeight = 0.08;

  return (
    <group 
      ref={groupRef} 
      position={[0, 0, 0]}
      scale={[0.7, 0.7, 0.7]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Deck - Main board with realistic skateboard shape */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[deckLength, deckThickness, deckWidth]} />
        <meshStandardMaterial 
          color={hovered ? "#ff6b6b" : "#8B4513"} 
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Deck nose curve */}
      <mesh position={[deckLength * 0.45, 0.02, 0]} rotation={[0, 0, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[0.3, deckThickness, deckWidth]} />
        <meshStandardMaterial color={hovered ? "#ff6b6b" : "#8B4513"} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Deck tail curve */}
      <mesh position={[-deckLength * 0.45, 0.02, 0]} rotation={[0, 0, 0.15]} castShadow receiveShadow>
        <boxGeometry args={[0.3, deckThickness, deckWidth]} />
        <meshStandardMaterial color={hovered ? "#ff6b6b" : "#8B4513"} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Grip tape */}
      <mesh position={[0, deckThickness/2 + 0.005, 0]}>
        <boxGeometry args={[deckLength * 0.95, 0.005, deckWidth * 0.9]} />
        <meshStandardMaterial 
          color="#111111"
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* Deck graphic */}
      <mesh position={[0, -deckThickness/2 - 0.005, 0]}>
        <boxGeometry args={[deckLength * 0.85, 0.005, deckWidth * 0.7]} />
        <meshStandardMaterial 
          color="#4ECDC4"
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Logo/brand area */}
      <mesh position={[0, -deckThickness/2 - 0.006, 0]}>
        <boxGeometry args={[deckLength * 0.4, 0.002, deckWidth * 0.2]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Front Truck Assembly */}
      <group position={[deckLength * 0.35, -deckThickness/2 - truckHeight/2, 0]}>
        {/* Baseplate */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.25, truckHeight, truckWidth]} />
          <meshStandardMaterial color="#666666" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* Hanger */}
        <mesh position={[0, -truckHeight/2, 0]} rotation={[0, 0, Math.PI/2]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, truckWidth * 1.1, 12]} />
          <meshStandardMaterial color="#777777" metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Kingpin */}
        <mesh position={[0, 0, 0]} rotation={[0.2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.01, 0.01, 0.15, 8]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Bushings */}
        <mesh position={[0, 0.02, 0.02]} rotation={[0.2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.02, 8]} />
          <meshStandardMaterial color="#FFD93D" metalness={0.1} roughness={0.7} />
        </mesh>

        {/* Front wheels */}
        <mesh position={[0, -truckHeight, truckWidth * 0.45]} rotation={[Math.PI/2, 0, 0]} castShadow>
          <cylinderGeometry args={[wheelRadius, wheelRadius, wheelWidth, 16]} />
          <meshStandardMaterial color="#4ECDC4" roughness={0.6} metalness={0.1} />
        </mesh>
        <mesh position={[0, -truckHeight, -truckWidth * 0.45]} rotation={[Math.PI/2, 0, 0]} castShadow>
          <cylinderGeometry args={[wheelRadius, wheelRadius, wheelWidth, 16]} />
          <meshStandardMaterial color="#4ECDC4" roughness={0.6} metalness={0.1} />
        </mesh>

        {/* Bearings */}
        <mesh position={[0, -truckHeight, truckWidth * 0.45]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.02, 8]} />
          <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -truckHeight, -truckWidth * 0.45]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.02, 8]} />
          <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Rear Truck Assembly */}
      <group position={[-deckLength * 0.35, -deckThickness/2 - truckHeight/2, 0]}>
        {/* Baseplate */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.25, truckHeight, truckWidth]} />
          <meshStandardMaterial color="#666666" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* Hanger */}
        <mesh position={[0, -truckHeight/2, 0]} rotation={[0, 0, Math.PI/2]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, truckWidth * 1.1, 12]} />
          <meshStandardMaterial color="#777777" metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Kingpin */}
        <mesh position={[0, 0, 0]} rotation={[-0.2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.01, 0.01, 0.15, 8]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Bushings */}
        <mesh position={[0, 0.02, -0.02]} rotation={[-0.2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.02, 8]} />
          <meshStandardMaterial color="#FFD93D" metalness={0.1} roughness={0.7} />
        </mesh>

        {/* Rear wheels */}
        <mesh position={[0, -truckHeight, truckWidth * 0.45]} rotation={[Math.PI/2, 0, 0]} castShadow>
          <cylinderGeometry args={[wheelRadius, wheelRadius, wheelWidth, 16]} />
          <meshStandardMaterial color="#FF6B9D" roughness={0.6} metalness={0.1} />
        </mesh>
        <mesh position={[0, -truckHeight, -truckWidth * 0.45]} rotation={[Math.PI/2, 0, 0]} castShadow>
          <cylinderGeometry args={[wheelRadius, wheelRadius, wheelWidth, 16]} />
          <meshStandardMaterial color="#FF6B9D" roughness={0.6} metalness={0.1} />
        </mesh>

        {/* Bearings */}
        <mesh position={[0, -truckHeight, truckWidth * 0.45]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.02, 8]} />
          <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -truckHeight, -truckWidth * 0.45]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.02, 8]} />
          <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Mounting bolts */}
      {[
        [deckLength * 0.28, deckThickness/2 + 0.01, truckWidth * 0.25],
        [deckLength * 0.28, deckThickness/2 + 0.01, -truckWidth * 0.25],
        [deckLength * 0.42, deckThickness/2 + 0.01, truckWidth * 0.25],
        [deckLength * 0.42, deckThickness/2 + 0.01, -truckWidth * 0.25],
        [-deckLength * 0.28, deckThickness/2 + 0.01, truckWidth * 0.25],
        [-deckLength * 0.28, deckThickness/2 + 0.01, -truckWidth * 0.25],
        [-deckLength * 0.42, deckThickness/2 + 0.01, truckWidth * 0.25],
        [-deckLength * 0.42, deckThickness/2 + 0.01, -truckWidth * 0.25],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.01, 0.01, 0.02, 6]} />
          <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
}