import * as THREE from 'three';

// 1. SCENE
const scene = new THREE.Scene();

// 2. CAMERA
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

camera.position.z = 5;

// 3. RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

// 4. GEOMETRI DAN MATERIAL KUBUS
const geometry = new THREE.BoxGeometry(2, 2, 2);

const material = new THREE.MeshStandardMaterial();

material.color.setRGB(0.5, 0.5, 0.5);
 
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

// 5. BASIC LIGHTING
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 3);

hemiLight.position.set(0, 20, 0);
scene.add(hemiLight);

// 6. ANIMASI ROTASI
function animate() {
  requestAnimationFrame(animate);

    cube.rotation.x += 0.01; 
// Berputar pada sumbu X (atas-bawah)
    cube.rotation.y += 0.01; 
// Berputar pada sumbu Y (kiri-kanan)
    cube.rotation.z += 0.01; 
// Berputar pada sumbu Z (depan-belakang/roll)
    renderer.render(scene, camera);
}

animate();

// 7. RESPONSIVE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
