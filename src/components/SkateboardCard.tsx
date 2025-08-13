import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import SkateboardGLBModel from './SkateboardGLBModel';
import { useLanguage } from '../hooks/useLanguage';
import { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

function LoadingFallback() {
  return (
    <group scale={[0.05, 0.05, 0.05]} position={[0, 0, 0]}>
      {/* Simple skateboard outline while loading */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 0.08, 0.6]} />
        <meshBasicMaterial color="#555555" wireframe />
      </mesh>
      {/* Loading wheels */}
      <mesh position={[0.8, -0.1, 0.3]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.1]} />
        <meshBasicMaterial color="#777777" wireframe />
      </mesh>
      <mesh position={[0.8, -0.1, -0.3]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.1]} />
        <meshBasicMaterial color="#777777" wireframe />
      </mesh>
      <mesh position={[-0.8, -0.1, 0.3]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.1]} />
        <meshBasicMaterial color="#777777" wireframe />
      </mesh>
      <mesh position={[-0.8, -0.1, -0.3]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.1]} />
        <meshBasicMaterial color="#777777" wireframe />
      </mesh>
    </group>
  );
}

export function SkateboardCard() {
  const { t } = useLanguage();

  return (
    <Card className="bg-gray-900/50 backdrop-blur-sm border-lime-400/20 relative overflow-hidden" style={{
      backgroundImage: 'url(/background-card-image.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      <CardHeader>
        <CardTitle className="text-lime-400">
          {t.skateboard?.title || '3D Skateboard'}
        </CardTitle>
        <CardDescription>
          {t.skateboard?.description || 'Interactive 3D skateboard model - drag to rotate'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full rounded-lg overflow-hidden bg-gradient-to-b from-slate-800 via-slate-900 to-black">
          <Canvas
            camera={{ 
              position: [3, 3, 4], 
              fov: 50,
              near: 0.1,
              far: 100
            }}
            shadows
            dpr={[1, 2]}
            style={{ 
              width: '100%', 
              height: '100%' 
            }}
          >
            {/* Enhanced Lighting Setup */}
            <ambientLight intensity={0.3} color="#ffffff" />
            
            {/* Main directional light */}
            <directionalLight 
              position={[8, 12, 6]} 
              intensity={1.2}
              castShadow
              shadow-camera-top={5}
              shadow-camera-bottom={-5}
              shadow-camera-left={-5}
              shadow-camera-right={5}
              shadow-camera-near={0.1}
              shadow-camera-far={50}
              shadow-bias={-0.0005}
              shadow-mapSize-width={2048}
              shadow-mapSize-height={2048}
            />
            
            {/* Fill lights */}
            <pointLight 
              position={[-6, 3, -8]} 
              intensity={0.6} 
              color="#4ECDC4"
              distance={20}
              decay={2}
            />
            
            <pointLight 
              position={[6, -2, 8]} 
              intensity={0.4} 
              color="#FF6B9D"
              distance={15}
              decay={2}
            />
            
            {/* Rim light */}
            <spotLight 
              position={[-8, 8, -8]} 
              intensity={0.8} 
              angle={Math.PI / 6}
              penumbra={0.5}
              color="#FFD93D"
              distance={30}
            />
            
            {/* Environment and atmospheric lighting */}
            <Environment preset="studio" environmentIntensity={0.5} />
            
            {/* Ground shadows */}
            <ContactShadows 
              position={[0, -1.5, 0]} 
              opacity={0.4} 
              scale={8} 
              blur={2.5} 
              far={4} 
            />
            
            {/* Interactive camera controls */}
            <OrbitControls 
              enablePan={false} 
              enableZoom={true}
              minDistance={1}
              maxDistance={30}
              minPolarAngle={Math.PI / 6}
              maxPolarAngle={Math.PI / 2}
              autoRotate={false}
              autoRotateSpeed={0.5}
            />
            
            {/* 3D Skateboard GLB Model with loading fallback */}
            <Suspense fallback={<LoadingFallback />}>
              <SkateboardGLBModel 
                scale={0.05}
                position={[0, -0.2, 0]}
                autoRotate={true}
              />
            </Suspense>
            
            {/* Fog for depth */}
            <fog attach="fog" args={['#1a1a2e', 8, 25]} />
          </Canvas>
        </div>
      </CardContent>
      <CardFooter>
        <Link 
          to="/skateboard-3d" 
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-lime-400/10 hover:bg-lime-400/20 border border-lime-400/30 rounded-md transition-colors text-lime-400 hover:text-lime-300 text-sm font-medium"
        >
          <ExternalLink size={16} />
          {t.skateboard?.viewFull || 'View Full 3D Experience'}
        </Link>
      </CardFooter>
    </Card>
  );
}