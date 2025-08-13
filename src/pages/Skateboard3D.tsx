import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls, Stats, Grid } from '@react-three/drei';
import { Suspense, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import SkateboardGLBModel from '../components/SkateboardGLBModel';
import { Background } from '../components/Background';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ArrowLeft, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { Link } from 'react-router-dom';

function LoadingFallback() {
  return (
    <group scale={[0.1, 0.1, 0.1]} position={[0, 0, 0]}>
      {/* Enhanced loading skateboard outline */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 0.1, 0.8]} />
        <meshBasicMaterial color="#555555" wireframe />
      </mesh>
      <mesh position={[1.2, -0.15, 0.4]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.15]} />
        <meshBasicMaterial color="#777777" wireframe />
      </mesh>
      <mesh position={[1.2, -0.15, -0.4]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.15]} />
        <meshBasicMaterial color="#777777" wireframe />
      </mesh>
      <mesh position={[-1.2, -0.15, 0.4]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.15]} />
        <meshBasicMaterial color="#777777" wireframe />
      </mesh>
      <mesh position={[-1.2, -0.15, -0.4]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.15]} />
        <meshBasicMaterial color="#777777" wireframe />
      </mesh>
    </group>
  );
}

export default function Skateboard3D() {
  const { t } = useLanguage();
  const [showStats, setShowStats] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [skateboardScale, setSkateboardScale] = useState(0.1);

  const handleResetCamera = () => {
    // This would reset the camera - OrbitControls doesn't expose this easily
    // so we'll implement it through a key change to force remount
    window.location.reload();
  };

  const handleZoomIn = () => {
    setSkateboardScale(prev => Math.min(prev + 0.02, 0.3));
  };

  const handleZoomOut = () => {
    setSkateboardScale(prev => Math.max(prev - 0.02, 0.05));
  };

  return (
    <div className="min-h-screen text-gray-100 selection:bg-lime-400/30">
      <Background />
      
      <Header 
        streak={0} 
        compact={false} 
        setCompact={() => {}} 
      />

      {/* Controls Panel */}
      <div className="absolute top-20 left-4 z-20 bg-gray-900/80 backdrop-blur-sm border border-lime-400/20 rounded-lg p-4 space-y-3">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-lime-400 hover:text-lime-300 transition-colors mb-4"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">
            {t.skateboard?.backToMain || 'Back to Main'}
          </span>
        </Link>
        
        <h3 className="text-lime-400 font-semibold text-lg mb-3">
          {t.skateboard?.title || '3D Skateboard Model'}
        </h3>
        
        <div className="space-y-2">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="w-full flex items-center gap-2 px-3 py-2 bg-lime-400/10 hover:bg-lime-400/20 border border-lime-400/30 rounded-md transition-colors text-sm"
          >
            <RotateCcw size={16} />
            {autoRotate ? 'Disable Auto-Rotate' : 'Enable Auto-Rotate'}
          </button>
          
          <button
            onClick={handleZoomIn}
            className="w-full flex items-center gap-2 px-3 py-2 bg-blue-400/10 hover:bg-blue-400/20 border border-blue-400/30 rounded-md transition-colors text-sm"
          >
            <ZoomIn size={16} />
            Zoom In
          </button>
          
          <button
            onClick={handleZoomOut}
            className="w-full flex items-center gap-2 px-3 py-2 bg-blue-400/10 hover:bg-blue-400/20 border border-blue-400/30 rounded-md transition-colors text-sm"
          >
            <ZoomOut size={16} />
            Zoom Out
          </button>
          
          <button
            onClick={handleResetCamera}
            className="w-full px-3 py-2 bg-purple-400/10 hover:bg-purple-400/20 border border-purple-400/30 rounded-md transition-colors text-sm"
          >
            Reset View
          </button>
        </div>

        <div className="space-y-2 pt-2 border-t border-gray-700">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showStats}
              onChange={(e) => setShowStats(e.target.checked)}
              className="rounded"
            />
            Show Performance Stats
          </label>
          
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="rounded"
            />
            Show Grid
          </label>
        </div>
      </div>

      {/* Instructions Panel */}
      <div className="absolute top-20 right-4 z-20 bg-gray-900/80 backdrop-blur-sm border border-lime-400/20 rounded-lg p-4 max-w-xs">
        <h4 className="text-lime-400 font-semibold mb-2">Controls</h4>
        <div className="text-sm space-y-1 text-gray-300">
          <p><strong>Left Click + Drag:</strong> Rotate</p>
          <p><strong>Right Click + Drag:</strong> Pan</p>
          <p><strong>Mouse Wheel:</strong> Zoom</p>
          <p><strong>Hover Skateboard:</strong> Spin faster</p>
        </div>
      </div>

      {/* Main 3D Scene */}
      <main className="h-screen pt-20">
        <Canvas
          camera={{ 
            position: [5, 4, 6], 
            fov: 45,
            near: 0.1,
            far: 1000
          }}
          shadows
          dpr={[1, 2]}
          style={{ 
            width: '100%', 
            height: '100%',
            background: 'transparent'
          }}
        >
          {/* Performance Stats */}
          {showStats && <Stats />}
          
          {/* Enhanced Lighting Setup */}
          <ambientLight intensity={0.4} color="#ffffff" />
          
          {/* Key light */}
          <directionalLight 
            position={[10, 15, 8]} 
            intensity={1.5}
            castShadow
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-near={0.1}
            shadow-camera-far={100}
            shadow-bias={-0.0005}
            shadow-mapSize-width={4096}
            shadow-mapSize-height={4096}
          />
          
          {/* Fill lights */}
          <pointLight 
            position={[-8, 5, -10]} 
            intensity={0.8} 
            color="#4ECDC4"
            distance={30}
            decay={2}
          />
          
          <pointLight 
            position={[8, -3, 10]} 
            intensity={0.6} 
            color="#FF6B9D"
            distance={25}
            decay={2}
          />
          
          {/* Rim lights */}
          <spotLight 
            position={[-12, 10, -12]} 
            intensity={1.0} 
            angle={Math.PI / 8}
            penumbra={0.5}
            color="#FFD93D"
            distance={40}
            castShadow
          />
          
          <spotLight 
            position={[12, 10, 12]} 
            intensity={0.8} 
            angle={Math.PI / 6}
            penumbra={0.7}
            color="#9b59b6"
            distance={35}
          />
          
          {/* Environment lighting */}
          <Environment preset="city" environmentIntensity={0.6} />
          
          {/* Ground with shadows */}
          <ContactShadows 
            position={[0, -2, 0]} 
            opacity={0.5} 
            scale={20} 
            blur={3} 
            far={8} 
          />
          
          {/* Optional Grid */}
          {showGrid && (
            <Grid 
              position={[0, -2, 0]}
              args={[20, 20]} 
              cellSize={1} 
              cellThickness={0.5}
              cellColor="#4ECDC4"
              sectionSize={5}
              sectionThickness={1}
              sectionColor="#lime"
              fadeDistance={30}
              fadeStrength={1}
            />
          )}
          
          {/* Interactive camera controls */}
          <OrbitControls 
            enablePan={true} 
            enableZoom={true}
            enableRotate={true}
            autoRotate={autoRotate}
            autoRotateSpeed={1.5}
            minDistance={2}
            maxDistance={50}
            minPolarAngle={Math.PI / 8}
            maxPolarAngle={Math.PI / 1.5}
            dampingFactor={0.05}
            enableDamping={true}
          />
          
          {/* 3D Skateboard GLB Model */}
          <Suspense fallback={<LoadingFallback />}>
            <SkateboardGLBModel 
              scale={skateboardScale}
              position={[0, -0.5, 0]}
              autoRotate={false}
            />
          </Suspense>
          
          {/* Atmospheric fog */}
          <fog attach="fog" args={['#1a1a2e', 15, 50]} />
        </Canvas>
      </main>

      <Footer />
    </div>
  );
}