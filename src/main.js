// Basic Three.js scene with a mesh using a ShaderMaterial
import * as THREE from 'three';
im

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry();
const material = new THREE.ShaderMaterial({
  
  vertex:vertex,
  fragment :fragment
});
const mesh = new THREE.Mesh(geometry, material);  
scene.add(mesh);
camera.position.z = 2;

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();



