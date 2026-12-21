// ===== MUNDO =====
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a18);
scene.fog = new THREE.FogExp2(0x0a0a18, 0.012);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

const camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, 0.1, 400);
let camTarget = new THREE.Vector3();

// Luzes neon
const hemi = new THREE.HemisphereLight(0x6688cc, 0x221133, 0.6);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffeedd, 0.7);
sun.position.set(40, 60, 20);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
scene.add(sun);

// Neon accent lights
function neonLight(color, x, y, z, dist=18) {
  const l = new THREE.PointLight(color, 1.4, dist);
  l.position.set(x, y, z);
  scene.add(l);
  return l;
}
neonLight(0xff00aa, 0, 4, 0);
neonLight(0x00ffff, 25, 5, 15);
neonLight(0xaa00ff, -20, 5, -10);

// Chão
const groundGeo = new THREE.PlaneGeometry(300, 300);
const groundMat = new THREE.MeshStandardMaterial({color:0x1a1a2e, roughness:0.9});
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI/2;
ground.receiveShadow = true;
scene.add(ground);

// Grid de ruas simples
function makeRoad(x, z, w, h, rot=0) {
  const g = new THREE.PlaneGeometry(w, h);
  const m = new THREE.MeshStandardMaterial({color:0x222233, roughness:0.8});
  const mesh = new THREE.Mesh(g, m);
  mesh.rotation.x = -Math.PI/2;
  mesh.rotation.z = rot;
  mesh.position.set(x, 0.02, z);
  mesh.receiveShadow = true;
  scene.add(mesh);
}
makeRoad(0, 0, 300, 8);
makeRoad(0, 0, 8, 300);
makeRoad(40, 0, 8, 200);
makeRoad(-40, 0, 8, 200);
makeRoad(0, 40, 200, 8);
makeRoad(0, -40, 200, 8);

window.addEventListener('resize', () => {
  camera.aspect = innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
