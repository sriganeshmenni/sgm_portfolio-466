// nebula-bg.js
// Three.js animated nebula background for portfolio
// Responsive and performance-friendly

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.module.js';

let scene, camera, renderer, nebula, stars = [];

function initNebulaBG() {
  const canvas = document.getElementById('bg');
  if (!canvas) return;

  // Scene and Camera
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
  camera.position.z = 60;

  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x0a0a1a, 1);

  // Nebula (colored fog plane)
  const nebulaGeometry = new THREE.PlaneGeometry(200, 200);
  const nebulaMaterial = new THREE.MeshBasicMaterial({
    color: 0x00f7ff,
    transparent: true,
    opacity: 0.08
  });
  nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial);
  scene.add(nebula);

  // Stars
  for (let i = 0; i < 120; i++) {
    const starGeo = new THREE.SphereGeometry(Math.random() * 0.4 + 0.1, 8, 8);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xffffff, opacity: Math.random() * 0.7 + 0.3, transparent: true });
    const star = new THREE.Mesh(starGeo, starMat);
    star.position.set(
      (Math.random() - 0.5) * 180,
      (Math.random() - 0.5) * 120,
      Math.random() * -100
    );
    scene.add(star);
    stars.push(star);
  }

  animate();
  window.addEventListener('resize', onWindowResize);
}

function animate() {
  requestAnimationFrame(animate);
  nebula.rotation.z += 0.0007;
  stars.forEach(star => {
    star.position.x += Math.sin(Date.now() * 0.0001 + star.position.y) * 0.01;
    star.position.y += Math.cos(Date.now() * 0.0001 + star.position.x) * 0.01;
  });
  renderer.render(scene, camera);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// Auto-init on DOMContentLoaded
window.addEventListener('DOMContentLoaded', initNebulaBG);
