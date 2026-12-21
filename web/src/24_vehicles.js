// ===== VEÍCULOS MELHORADOS =====
const vehicles = [];

function createPlaceholderCar(color) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.55, 4.4),
    new THREE.MeshStandardMaterial({color, metalness:0.5, roughness:0.3})
  );
  body.position.y = 0.55;
  body.castShadow = true;
  g.add(body);
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.45, 2.3),
    new THREE.MeshStandardMaterial({color, metalness:0.5, roughness:0.3})
  );
  roof.position.set(0, 1.1, -0.25);
  g.add(roof);
  const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 12);
  const wheelMat = new THREE.MeshStandardMaterial({color:0x111111});
  [[-1,0.38,1.4],[1,0.38,1.4],[-1,0.38,-1.4],[1,0.38,-1.4]].forEach(p => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI/2;
    w.position.set(...p);
    g.add(w);
  });
  // neon underglow
  const glow = new THREE.PointLight(color, 1.2, 6);
  glow.position.y = 0.15;
  g.add(glow);
  return g;
}

function spawnCar(x, z, color=0xff2266, modelKey=null) {
  const car = {
    mesh: null,
    speed: 0,
    maxSpeed: 32,
    accel: 22,
    turn: 2.1,
    yaw: 0,
    color
  };

  const useModel = modelKey && loadGLB(modelKey, (model) => {
    model.position.set(x, 0, z);
    model.scale.setScalar(1.0);
    model.traverse(c => { if(c.isMesh){ c.castShadow=true; }});
    // adiciona underglow
    const glow = new THREE.PointLight(color, 1.0, 5);
    glow.position.y = 0.2;
    model.add(glow);
    scene.add(model);
    car.mesh = model;
  });

  if (!useModel) {
    car.mesh = createPlaceholderCar(color);
    car.mesh.position.set(x, 0, z);
    scene.add(car.mesh);
  }

  vehicles.push(car);
  return car;
}

// Spawns com modelos reais quando disponíveis
spawnCar(6, 10, 0xff2266, 'carro');
spawnCar(-8, 14, 0x00ccff, 'taxi');
spawnCar(18, -6, 0xaaff00, 'rally_coupe_basalto');
spawnCar(-14, -12, 0xffaa00, 'rally_hatchback_turquesa');
spawnCar(10, 25, 0xff44aa, 'ambulancia');
spawnCar(-20, 8, 0x4488ff, 'carro');

function enterNearestVehicle() {
  if (player.inVehicle) {
    player.pos.copy(player.inVehicle.mesh.position);
    player.pos.x += 2.5;
    player.pos.y = 1;
    player.inVehicle = null;
    player.mesh.visible = true;
    showMsg('Saiu do veículo');
    return;
  }
  let best = null, bestD = 5;
  for (const v of vehicles) {
    if (!v.mesh) continue;
    const d = player.pos.distanceTo(v.mesh.position);
    if (d < bestD) { bestD = d; best = v; }
  }
  if (best) {
    player.inVehicle = best;
    player.mesh.visible = false;
    showMsg('Entrou no carro \u2014 WASD dirigir, Shift turbo');
  }
}

function updateVehicles(dt) {
  const keys = window._keys || {};
  const v = player.inVehicle;
  if (!v || !v.mesh) return;

  const turbo = (keys['ShiftLeft'] || keys['ShiftRight']) ? 1.45 : 1;
  if (keys['KeyW']) v.speed = Math.min(v.speed + v.accel * turbo * dt, v.maxSpeed * turbo);
  else if (keys['KeyS']) v.speed = Math.max(v.speed - v.accel * 1.2 * dt, -v.maxSpeed * 0.35);
  else v.speed *= (1 - 2.5*dt);

  if (Math.abs(v.speed) > 0.5) {
    if (keys['KeyA']) v.yaw += v.turn * dt * Math.sign(v.speed);
    if (keys['KeyD']) v.yaw -= v.turn * dt * Math.sign(v.speed);
  }

  v.mesh.rotation.y = v.yaw;
  v.mesh.position.x += -Math.sin(v.yaw) * v.speed * dt;
  v.mesh.position.z += -Math.cos(v.yaw) * v.speed * dt;

  player.pos.copy(v.mesh.position);
  player.pos.y = 1;
  player.yaw = v.yaw;

  const camDist = 9;
  camera.position.x = v.mesh.position.x + Math.sin(v.yaw) * camDist;
  camera.position.z = v.mesh.position.z + Math.cos(v.yaw) * camDist;
  camera.position.y = v.mesh.position.y + 4;
  camera.lookAt(v.mesh.position.x, v.mesh.position.y + 1.2, v.mesh.position.z);
}
