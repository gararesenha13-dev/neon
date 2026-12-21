// ===== VEÍCULOS =====
const vehicles = [];

function spawnCar(x, z, color=0xff2266) {
  const g = new THREE.Group();
  // corpo
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.6, 4.2),
    new THREE.MeshStandardMaterial({color, metalness:0.4, roughness:0.35})
  );
  body.position.y = 0.6;
  body.castShadow = true;
  g.add(body);
  // teto
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.5, 2.2),
    new THREE.MeshStandardMaterial({color, metalness:0.4, roughness:0.35})
  );
  roof.position.set(0, 1.15, -0.2);
  g.add(roof);
  // rodas
  const wheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.25, 10);
  const wheelMat = new THREE.MeshStandardMaterial({color:0x222222});
  [[-0.95,0.35,1.3],[0.95,0.35,1.3],[-0.95,0.35,-1.3],[0.95,0.35,-1.3]].forEach(p => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI/2;
    w.position.set(...p);
    g.add(w);
  });
  // luz neon embaixo
  const under = new THREE.PointLight(color, 0.8, 5);
  under.position.y = 0.2;
  g.add(under);

  g.position.set(x, 0, z);
  scene.add(g);

  const car = {
    mesh: g,
    speed: 0,
    maxSpeed: 28,
    accel: 18,
    turn: 1.8,
    yaw: 0,
    color
  };
  vehicles.push(car);
  return car;
}

// spawn inicial
spawnCar(5, 8, 0xff2266);
spawnCar(-6, 12, 0x00ccff);
spawnCar(15, -5, 0xaaff00);
spawnCar(-12, -10, 0xffaa00);

function enterNearestVehicle() {
  if (player.inVehicle) {
    // sair
    player.pos.copy(player.inVehicle.mesh.position);
    player.pos.x += 2;
    player.pos.y = 1;
    player.inVehicle = null;
    player.mesh.visible = true;
    showMsg('Saiu do veículo');
    return;
  }
  let best = null, bestD = 4;
  for (const v of vehicles) {
    const d = player.pos.distanceTo(v.mesh.position);
    if (d < bestD) { bestD = d; best = v; }
  }
  if (best) {
    player.inVehicle = best;
    player.mesh.visible = false;
    showMsg('Entrou no veículo \u2014 WASD dirigir');
  }
}

function updateVehicles(dt) {
  const keys = window._keys || {};
  const v = player.inVehicle;
  if (!v) return;

  if (keys['KeyW']) v.speed = Math.min(v.speed + v.accel * dt, v.maxSpeed);
  else if (keys['KeyS']) v.speed = Math.max(v.speed - v.accel * dt, -v.maxSpeed*0.4);
  else v.speed *= (1 - 2*dt); // fricção

  if (keys['KeyA']) v.yaw += v.turn * dt * Math.sign(v.speed);
  if (keys['KeyD']) v.yaw -= v.turn * dt * Math.sign(v.speed);

  v.mesh.rotation.y = v.yaw;
  v.mesh.position.x += -Math.sin(v.yaw) * v.speed * dt;
  v.mesh.position.z += -Math.cos(v.yaw) * v.speed * dt;

  // câmera segue o carro
  player.pos.copy(v.mesh.position);
  player.pos.y = 1;
  player.yaw = v.yaw;
  const camDist = 8;
  camera.position.x = v.mesh.position.x + Math.sin(v.yaw) * camDist;
  camera.position.z = v.mesh.position.z + Math.cos(v.yaw) * camDist;
  camera.position.y = v.mesh.position.y + 3.5;
  camera.lookAt(v.mesh.position.x, v.mesh.position.y + 1, v.mesh.position.z);
}
