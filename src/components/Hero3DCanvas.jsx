import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0e1719);
    // Subtle fog for depth
    scene.fog = new THREE.FogExp2(0x0e1719, 0.04);

    const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xfff8e7, 1.2);
    directionalLight.position.set(6, 12, 8);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const softFillLight = new THREE.DirectionalLight(0x8fafa3, 0.6);
    softFillLight.position.set(-6, 4, -4);
    scene.add(softFillLight);

    // Villa House Group
    const houseGroup = new THREE.Group();

    // Main Foundation Base (Stone / Soft Beige)
    const baseGeom = new THREE.BoxGeometry(5.2, 0.25, 4);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.8 });
    const base = new THREE.Mesh(baseGeom, baseMat);
    base.receiveShadow = true;
    houseGroup.add(base);

    // Lower Living Volume (Crisp Modern White)
    const lowerGeom = new THREE.BoxGeometry(4.2, 1.6, 3.2);
    const lowerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const lowerBody = new THREE.Mesh(lowerGeom, lowerMat);
    lowerBody.position.set(0, 0.925, 0);
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    houseGroup.add(lowerBody);

    // Upper Overhang Cantilever (Forest Moss Green / Wood)
    const upperGeom = new THREE.BoxGeometry(4.8, 1.3, 2.6);
    const upperMat = new THREE.MeshStandardMaterial({ color: 0x2c402e, roughness: 0.5 });
    const upperBody = new THREE.Mesh(upperGeom, upperMat);
    upperBody.position.set(0.6, 2.3, 0.3);
    upperBody.castShadow = true;
    upperBody.receiveShadow = true;
    houseGroup.add(upperBody);

    // Cantilever Balcony / Deck
    const deckGeom = new THREE.BoxGeometry(2.2, 0.1, 1.8);
    const deckMat = new THREE.MeshStandardMaterial({ color: 0xb58a63, roughness: 0.6 });
    const deck = new THREE.Mesh(deckGeom, deckMat);
    deck.position.set(-1.2, 1.75, 1.1);
    houseGroup.add(deck);

    // Large Glass Windows (Sage tint glassmorphic reflection)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x8fafa3,
      transparent: true,
      opacity: 0.65,
      roughness: 0.1,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const windowGeom = new THREE.PlaneGeometry(1.6, 1.2);
    const window1 = new THREE.Mesh(windowGeom, glassMat);
    window1.position.set(-1, 0.9, 1.61);
    houseGroup.add(window1);

    const windowGeom2 = new THREE.PlaneGeometry(2.0, 0.9);
    const window2 = new THREE.Mesh(windowGeom2, glassMat);
    window2.position.set(0.6, 2.3, 1.61);
    houseGroup.add(window2);

    // Ground Platform with grass patches
    const groundGeom = new THREE.CylinderGeometry(8.5, 9, 0.3, 32);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x1a2628, roughness: 0.9 });
    const ground = new THREE.Mesh(groundGeom, groundMat);
    ground.position.y = -0.25;
    ground.receiveShadow = true;
    houseGroup.add(ground);

    // Biophilic Forest Trees
    const treeCount = 18;
    const trees = [];
    for (let i = 0; i < treeCount; i++) {
      const trunkGeom = new THREE.CylinderGeometry(0.08, 0.12, 1.2, 6);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3728 });
      const trunk = new THREE.Mesh(trunkGeom, trunkMat);

      const leavesGeom = new THREE.ConeGeometry(0.55, 1.8, 7);
      const leavesMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x2c402e : 0x46645a,
        roughness: 0.8,
        flatShading: true,
      });
      const leaves = new THREE.Mesh(leavesGeom, leavesMat);
      leaves.position.y = 1.2;

      const tree = new THREE.Group();
      tree.add(trunk);
      tree.add(leaves);
      tree.castShadow = true;

      const angle = (i / treeCount) * Math.PI * 2;
      const radius = 5.2 + Math.random() * 2.8;
      tree.position.set(Math.cos(angle) * radius, -0.1, Math.sin(angle) * radius);
      const scale = 0.75 + Math.random() * 0.55;
      tree.scale.set(scale, scale, scale);
      tree.rotation.y = Math.random() * Math.PI;

      scene.add(tree);
      trees.push(tree);
    }

    scene.add(houseGroup);

    camera.position.set(5.5, 4.5, 8.5);
    camera.lookAt(0, 1.2, 0);

    // Interaction handlers
    let isDragging = false;
    let previousMouseX = 0;
    let targetRotationY = 0;

    const onMouseDown = (e) => {
      isDragging = true;
      previousMouseX = e.clientX;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onMouseMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - previousMouseX;
        targetRotationY += deltaX * 0.006;
        previousMouseX = e.clientX;
      }
    };

    // Touch support for mobile
    let previousTouchX = 0;
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousTouchX = e.touches[0].clientX;
      }
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    const onTouchMove = (e) => {
      if (isDragging && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - previousTouchX;
        targetRotationY += deltaX * 0.008;
        previousTouchX = e.touches[0].clientX;
      }
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isDragging) {
        targetRotationY += 0.0018; // Smooth ambient rotation
      }

      // Smooth interpolation for rotation
      houseGroup.rotation.y += (targetRotationY - houseGroup.rotation.y) * 0.1;

      // Subtle float animation
      const time = Date.now() * 0.001;
      houseGroup.position.y = Math.sin(time * 0.8) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchmove', onTouchMove);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing select-none">
      <div ref={containerRef} className="w-full h-full" />
      {/* Interactive indicator hint */}
      <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-white/80 text-xs font-label-sm flex items-center gap-1.5 border border-white/10 pointer-events-none">
        <span className="material-symbols-outlined text-[16px] text-[#8FAFA3] animate-pulse">3d_rotation</span>
        <span>Drag to rotate 3D villa</span>
      </div>
    </div>
  );
}
