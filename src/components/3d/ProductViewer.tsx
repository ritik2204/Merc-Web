"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Stars } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import { Design } from "@/types";

interface ProductViewerProps {
  design?: Design;
  productType?: string;
}

function ProductBox({ design }: { design?: Design }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0, z: 0 });

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x = rotation.x;
      meshRef.current.rotation.y += 0.002;
      meshRef.current.rotation.z = rotation.z;
    }
  });

  return (
    <mesh ref={meshRef} scale={[1.5, 1.5, 1.5]}>
      <boxGeometry args={[1, 2, 0.3]} />
      <meshStandardMaterial
        color={design?.colors.base || "#000000"}
        metalness={design?.colors.metallic || 0.3}
        roughness={1 - (design?.colors.glossy || 0.5)}
        emissive={design?.colors.accent || "#00e1ff"}
        emissiveIntensity={0.1}
      />
    </mesh>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 10, 10]} intensity={0.8} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#00e1ff" />
      <pointLight position={[10, 0, 10]} intensity={0.3} color="#FF007F" />
    </>
  );
}

function ViewerContent({ design }: { design?: Design }) {
  const { gl } = useThree();

  useEffect(() => {
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFShadowMap;
  }, [gl]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4]} />
      <OrbitControls enableZoom enablePan />
      <Lights />
      <ProductBox design={design} />
      <Environment preset="night" />
      <gridHelper args={[10, 10]} position={[0, -1, 0]} />
    </>
  );
}

export default function ProductViewer({ design, productType }: ProductViewerProps) {
  return (
    <motion.div
      className="w-full h-full rounded-lg overflow-hidden border border-glass-cyan"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Canvas
        shadows
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
        }}
        style={{
          background: "linear-gradient(135deg, #0a0a14 0%, #0f0f1e 100%)",
        }}
      >
        <ViewerContent design={design} />
      </Canvas>
    </motion.div>
  );
}
