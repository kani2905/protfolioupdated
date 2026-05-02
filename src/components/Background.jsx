import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Grid, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// 3D Particles Background
const FloatingParticles = ({ count = 400 }) => {
  const points = useRef();

  // Generate random positions for particles
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;     // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40; // z
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      // Slowly rotate the entire particle field
      points.current.rotation.y = state.clock.getElapsedTime() * 0.03;
      points.current.rotation.x = state.clock.getElapsedTime() * 0.015;
    }
  });

  return (
    <Points ref={points} positions={particlesPosition} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00f0ff"
        size={0.12}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
};

// Cyberpunk 3D Floor Grid
const CyberGrid = () => {
  const gridRef = useRef();
  
  useFrame((state) => {
    if (gridRef.current) {
      // Move grid towards the camera to simulate moving forward
      gridRef.current.position.z = (state.clock.getElapsedTime() * 1.5) % 2;
    }
  });

  return (
    <Grid
      ref={gridRef}
      position={[0, -6, 0]}
      args={[60, 60]}
      cellSize={1}
      cellThickness={1}
      cellColor="#b026ff"
      sectionSize={4}
      sectionThickness={1.5}
      sectionColor="#00f0ff"
      fadeDistance={30}
      fadeStrength={1.5}
    />
  );
};

// Mouse-reactive Camera Parallax
const CameraRig = () => {
  useFrame((state) => {
    // Lerp camera position based on mouse position
    const targetX = (state.mouse.x * 2);
    const targetY = (state.mouse.y * 2);
    
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    
    // Always look at the center of the scene
    state.camera.lookAt(0, 0, 0);
  });
  return null;
};

// Floating Geometric Orbs
const GlowingOrbs = () => {
  const orbs = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20 - 5
      ],
      color: ['#00f0ff', '#b026ff', '#ff2a85'][Math.floor(Math.random() * 3)],
      speed: Math.random() * 0.02 + 0.01,
      offset: Math.random() * Math.PI * 2,
      scale: Math.random() * 0.5 + 0.5
    }));
  }, []);

  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        // Floating animation
        child.position.y += Math.sin(state.clock.getElapsedTime() * orbs[i].speed * 50 + orbs[i].offset) * 0.01;
        // Rotating animation
        child.rotation.x += 0.005;
        child.rotation.y += 0.008;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          {i % 2 === 0 ? <octahedronGeometry args={[1]} /> : <icosahedronGeometry args={[1, 0]} />}
          <meshStandardMaterial 
            color={orb.color} 
            emissive={orb.color} 
            emissiveIntensity={1.5} 
            toneMapped={false} 
            transparent 
            opacity={0.4} 
            wireframe={i % 3 === 0}
          />
        </mesh>
      ))}
    </group>
  );
};

const Background = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Check immediately
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#050505]">
      {/* Deep space radial gradient fallback */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(176,38,255,0.15) 0%, rgba(5,5,5,1) 70%)'
        }}
      ></div>

      <Canvas 
        dpr={[1, 2]} 
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ antialias: false, alpha: true }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#b026ff" />
        
        <CameraRig />
        <CyberGrid />
        <FloatingParticles count={isMobile ? 150 : 500} />
        <GlowingOrbs />
      </Canvas>
    </div>
  );
};

export default Background;
