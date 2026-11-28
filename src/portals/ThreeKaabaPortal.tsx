import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCcw, Eye, Sun, Moon, Shield, Info, ArrowRight } from 'lucide-react';
import { PortalId } from '../types';

interface ThreeKaabaPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const ThreeKaabaPortal: React.FC<ThreeKaabaPortalProps> = ({ setCurrentPortal }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRotating, setIsRotating] = useState(true);
  const [isNightMode, setIsNightMode] = useState(false);
  const [wireframe, setWireframe] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isNightMode ? 0x050b14 : 0xe2e8f0);
    scene.fog = new THREE.FogExp2(isNightMode ? 0x050b14 : 0xe2e8f0, 0.015);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(14, 10, 16);
    camera.lookAt(0, 3, 0);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    containerRef.current.replaceChildren(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(
      isNightMode ? 0x1e293b : 0xffffff,
      isNightMode ? 0.8 : 1.2
    );
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(
      isNightMode ? 0x60a5fa : 0xffedd5,
      isNightMode ? 1.5 : 2.5
    );
    dirLight.position.set(20, 30, 15);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(
      isNightMode ? 0x312e81 : 0xbae6fd,
      1.0
    );
    fillLight.position.set(-20, 15, -15);
    scene.add(fillLight);

    // --- PROCEDURAL 3D KAABA MODEL GROUP ---
    const kaabaGroup = new THREE.Group();
    scene.add(kaabaGroup);

    // 1. Marble Courtyard Platform (Mataf)
    const floorGeo = new THREE.PlaneGeometry(60, 60);
    const floorMat = new THREE.MeshStandardMaterial({
      color: isNightMode ? 0x0f172a : 0xf8fafc,
      roughness: 0.3,
      metalness: 0.1,
      wireframe
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Black Marble Plinth
    const plinthGeo = new THREE.BoxGeometry(9.2, 0.4, 9.2);
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, wireframe });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = 0.2;
    plinth.receiveShadow = true;
    kaabaGroup.add(plinth);

    // 2. Main Kaaba Structure (Black Velvet Kiswah)
    const kaabaGeo = new THREE.BoxGeometry(8, 7.5, 8);
    const kaabaMat = new THREE.MeshStandardMaterial({
      color: 0x090d16,
      roughness: 0.7,
      metalness: 0.2,
      wireframe
    });
    const kaabaBody = new THREE.Mesh(kaabaGeo, kaabaMat);
    kaabaBody.position.y = 4.15;
    kaabaBody.castShadow = true;
    kaabaBody.receiveShadow = true;
    kaabaGroup.add(kaabaBody);

    // 3. Gold Calligraphic Band (Kiswah Golden Belt)
    const bandGeo = new THREE.BoxGeometry(8.04, 1.2, 8.04);
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.2,
      wireframe
    });
    const goldBand = new THREE.Mesh(bandGeo, bandMat);
    goldBand.position.y = 5.8;
    kaabaGroup.add(goldBand);

    // 4. Golden Door (Bab al-Kaaba)
    const doorGeo = new THREE.BoxGeometry(1.6, 3.2, 0.1);
    const doorMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.95,
      roughness: 0.15,
      wireframe
    });
    const door = new THREE.Mesh(doorGeo, doorMat);
    door.position.set(0, 3.5, 4.05);
    kaabaGroup.add(door);

    // 5. Black Stone Corner Indicator (Rajar al-Aswad corner marker)
    const stoneGeo = new THREE.BoxGeometry(0.4, 1.0, 0.4);
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.2, wireframe });
    const blackStone = new THREE.Mesh(stoneGeo, stoneMat);
    blackStone.position.set(4.02, 2.5, 4.02);
    kaabaGroup.add(blackStone);

    // 6. Maqam Ibrahim Glass Enclosure (Procedural Cylinder)
    const maqamGeo = new THREE.CylinderGeometry(0.8, 0.8, 1.5, 32);
    const maqamMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.6,
      metalness: 0.8,
      roughness: 0.2,
      wireframe
    });
    const maqam = new THREE.Mesh(maqamGeo, maqamMat);
    maqam.position.set(0, 0.75, 7.5);
    maqam.castShadow = true;
    scene.add(maqam);

    // Mouse Drag Rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotationVelocity = { x: 0, y: 0.005 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      kaabaGroup.rotation.y += deltaX * 0.008;
      rotationVelocity.y = deltaX * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domElem = containerRef.current;
    domElem.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isRotating && !isDragging) {
        kaabaGroup.rotation.y += 0.004;
      } else if (!isDragging) {
        // Apply dampening inertia
        kaabaGroup.rotation.y += rotationVelocity.y;
        rotationVelocity.y *= 0.95;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      domElem.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
    };
  }, [isNightMode, wireframe]);

  return (
    <div className="relative min-h-[90vh] bg-slate-950 text-slate-100 flex flex-col">
      
      {/* Top Banner Control Dock */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 w-[92%] max-w-4xl bg-slate-900/90 backdrop-blur-md border border-amber-500/30 rounded-2xl p-4 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-lg">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white font-serif">Interactive 3D Holy Kaaba Model</h2>
            <p className="text-[11px] text-amber-300">Built with Three.js WebGL & Studio PBR Lighting</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsRotating(!isRotating)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              isRotating ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
            <span>{isRotating ? 'Pause Rotation' : 'Auto Rotate'}</span>
          </button>

          <button
            onClick={() => setIsNightMode(!isNightMode)}
            className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 hover:bg-slate-700 text-xs font-bold transition-all flex items-center space-x-1.5"
          >
            {isNightMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-400" />}
            <span>{isNightMode ? 'Day Mode' : 'Night Atmosphere'}</span>
          </button>

          <button
            onClick={() => setWireframe(!wireframe)}
            className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-emerald-300 hover:bg-slate-700 text-xs font-bold transition-all"
          >
            {wireframe ? 'Solid Render' : 'Wireframe Mesh'}
          </button>

          <button
            onClick={() => { setCurrentPortal('live-kaaba'); window.scrollTo(0, 0); }}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all flex items-center space-x-1"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Live Stream</span>
          </button>
        </div>
      </div>

      {/* 3D WebGL Canvas Container */}
      <div ref={containerRef} className="flex-1 w-full h-[75vh] cursor-grab active:cursor-grabbing"></div>

      {/* Bottom Info Footer */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-[92%] max-w-2xl bg-slate-950/80 backdrop-blur-md border border-emerald-900/60 rounded-2xl p-4 text-center text-xs text-slate-300 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>Click and drag with your mouse to rotate the 3D Kaaba model freely in 360 degrees.</span>
        </div>
        <button
          onClick={() => { setCurrentPortal('makkah'); window.scrollTo(0, 0); }}
          className="text-amber-400 font-bold hover:underline flex items-center space-x-1 flex-shrink-0"
        >
          <span>Makkah Guide</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};
