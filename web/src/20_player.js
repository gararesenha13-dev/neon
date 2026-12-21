// ===== PLAYER =====
const player = {
  hp: 100,
  armor: 0,
  speed: 7,
  runMul: 1.5,
  pos: new THREE.Vector3(0, 1, 0),
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  onGround: true,
  inVehicle: null,
  wanted: 0,
  mesh: null
};

// Placeholder personagem (cilindro + cabeça)
(function createPlayerMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.35, 0.9, 4, 8),
    new THREE.MeshStandardMaterial({color:0x4488ff, roughness:0.5})
  );
  body.position.y = 0.9;
  body.castShadow = true;
  g.add(body);
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 8, 8),
    new THREE.MeshStandardMaterial({color:0xffccaa})
  );
  head.position.y = 1.7;
  g.add(head);
  scene.add(g);
  player.mesh = g;
})();

function updatePlayer(dt) {
  if (player.inVehicle) return;

  const keys = window._keys || {};
  let inputX = (keys['KeyD']?1:0) - (keys['KeyA']?1:0);
  let inputZ = (keys['KeyS']?1:0) - (keys['KeyW']?1:0);
  const len = Math.hypot(inputX, inputZ) || 1;
  inputX /= len; inputZ /= len;

  const sp = player.speed * (keys['ShiftLeft'] || keys['ShiftRight'] ? player.runMul : 1);
  const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));

  player.vel.x = (forward.x * -inputZ + right.x * inputX) * sp;
  player.vel.z = (forward.z * -inputZ + right.z * inputX) * sp;

  // gravidade simples
  if (!player.onGround) player.vel.y -= 20 * dt;
  else if (keys['Space']) { player.vel.y = 8; player.onGround = false; }

  player.pos.x += player.vel.x * dt;
  player.pos.y += player.vel.y * dt;
  player.pos.z += player.vel.z * dt;

  if (player.pos.y <= 1) {
    player.pos.y = 1;
    player.vel.y = 0;
    player.onGround = true;
  }

  player.mesh.position.copy(player.pos);
  player.mesh.rotation.y = player.yaw;

  // câmera 3ª pessoa
  const camDist = 5;
  const camHeight = 2.2;
  camTarget.lerp(player.pos, 1 - Math.pow(0.001, dt));
  camera.position.x = camTarget.x + Math.sin(player.yaw) * camDist;
  camera.position.z = camTarget.z + Math.cos(player.yaw) * camDist;
  camera.position.y = camTarget.y + camHeight;
  camera.lookAt(player.pos.x, player.pos.y + 1.2, player.pos.z);
}
