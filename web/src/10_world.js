// ===== MUNDO =====
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x08081a);
scene.fog = new THREE.FogExp2(0x08081a, 0.014);

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
document.body.prepend(renderer.domElement);

const camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, 0.1, 500);
let camTarget = new THREE.Vector3();

// Luzes
const hemi = new THREE.HemisphereLight(0x7799cc, 0x1a1030, 0.55);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffeecc, 0.75);
sun.position.set(50, 80, 30);
sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
scene.add(sun);

function neonLight(color, x, y, z, dist=20, intensity=1.6) {
  const l = new THREE.PointLight(color, intensity, dist);
  l.position.set(x, y, z);
  scene.add(l);
  return l;
}
neonLight(0xff00aa, 0, 5, 0);
neonLight(0x00ffff, 30, 6, 20);
neonLight(0xaa00ff, -25, 6, -15);
neonLight(0xff6600, 15, 4, -30);

// Chão com textura se disponível
const groundGeo = new THREE.PlaneGeometry(400, 400);
let groundMat;
if (ASSETS.as && ASSETS.as.length > 100) {
  const tex = new THREE.TextureLoader().load('data:image/jpeg;base64,' + ASSETS.as);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(40, 40);
  groundMat = new THREE.MeshStandardMaterial({map: tex, roughness: 0.85});
} else {
  groundMat = new THREE.MeshStandardMaterial({color: 0x15152a, roughness: 0.9});
}
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI/2;
ground.receiveShadow = true;
scene.add(ground);

// Ruas
function makeRoad(x, z, w, h) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({color: 0x1c1c2e, roughness: 0.75})
  );
  mesh.rotation.x = -Math.PI/2;
  mesh.position.set(x, 0.03, z);
  mesh.receiveShadow = true;
  scene.add(mesh);
}
makeRoad(0,0,400,10);
makeRoad(0,0,10,400);
makeRoad(50,0,10,250);
makeRoad(-50,0,10,250);
makeRoad(0,50,250,10);
makeRoad(0,-50,250,10);
makeRoad(25,25,10,120);
makeRoad(-25,-25,10,120);

// Loader de GLB a partir de base64
const gltfLoader = new THREE.GLTFLoader();
function loadGLB(key, onLoad) {
  if (!ASSETS[key] || ASSETS[key].length < 100 || ASSETS[key].includes('@@')) {
    return false;
  }
  try {
    const dataUrl = 'data:model/gltf-binary;base64,' + ASSETS[key];
    gltfLoader.load(dataUrl, (gltf) => {
      onLoad(gltf.scene);
    }, undefined, (err) => console.warn('Falha ao carregar', key, err));
    return true;
  } catch(e) { return false; }
}

// Coloca alguns prédios e casas se os modelos existirem
const buildingKeys = ['casa_media','casa_simples','casa_economica','casa_sobrado','predio_misto','loja_esquina','policia','hospital'];
const buildingPositions = [
  [20,20],[35,15],[-20,25],[40,-20],[-30,-15],[15,-35],[-40,10],[25,40],
  [60,30],[-55,20],[45,-40],[-25,50],[70,10],[-60,-30]
];
buildingPositions.forEach((pos, i) => {
  const key = buildingKeys[i % buildingKeys.length];
  const placed = loadGLB(key, (model) => {
    model.position.set(pos[0], 0, pos[1]);
    model.scale.setScalar(1.2);
    model.traverse(c => { if(c.isMesh){ c.castShadow=true; c.receiveShadow=true; }});
    scene.add(model);
  });
  if (!placed) {
    // placeholder box
    const h = 3 + Math.random()*6;
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(4+Math.random()*3, h, 4+Math.random()*3),
      new THREE.MeshStandardMaterial({color: new THREE.Color().setHSL(0.7+Math.random()*0.2, 0.4, 0.25)})
    );
    box.position.set(pos[0], h/2, pos[1]);
    box.castShadow = true;
    scene.add(box);
  }
});

window.addEventListener('resize', () => {
  camera.aspect = innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
