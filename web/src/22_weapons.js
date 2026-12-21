// ===== ARMAS =====
const WEAPONS = [
  {name:'Pistola', dmg:18, rate:0.25, mag:12, reload:1.4, spread:0.04, recoil:0.15, color:0xaaaaaa},
  {name:'SMG', dmg:12, rate:0.08, mag:30, reload:1.8, spread:0.07, recoil:0.08, color:0x88ccff},
  {name:'Fuzil', dmg:22, rate:0.12, mag:30, reload:2.0, spread:0.03, recoil:0.12, color:0x66ffaa},
  {name:'Escopeta', dmg:12, rate:0.7, mag:6, reload:2.4, spread:0.15, recoil:0.35, pellets:6, color:0xff8844},
  {name:'Sniper', dmg:85, rate:1.2, mag:5, reload:2.8, spread:0.005, recoil:0.4, color:0xff66cc}
];

let currentWeapon = 0;
let ammoInMag = WEAPONS[0].mag;
let lastShot = 0;
let reloading = false;

function shoot() {
  if (reloading || performance.now()/1000 - lastShot < WEAPONS[currentWeapon].rate) return;
  if (ammoInMag <= 0) { startReload(); return; }

  const w = WEAPONS[currentWeapon];
  ammoInMag--;
  lastShot = performance.now()/1000;

  // feedback visual
  showMsg(w.name + ' 🔫');

  // projétil simples (raycast visual)
  const origin = camera.position.clone();
  const dir = new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion);
  dir.x += (Math.random()-0.5)*w.spread;
  dir.y += (Math.random()-0.5)*w.spread;
  dir.normalize();

  // muzzle flash neon
  const flash = new THREE.PointLight(w.color, 3, 6);
  flash.position.copy(player.pos);
  flash.position.y += 1.4;
  scene.add(flash);
  setTimeout(() => scene.remove(flash), 50);

  updateAmmoUI();
}

function startReload() {
  if (reloading) return;
  reloading = true;
  showMsg('Recarregando...');
  setTimeout(() => {
    ammoInMag = WEAPONS[currentWeapon].mag;
    reloading = false;
    updateAmmoUI();
    showMsg('Pronto');
  }, WEAPONS[currentWeapon].reload * 1000);
}

function switchWeapon(idx) {
  if (idx < 0 || idx >= WEAPONS.length) return;
  currentWeapon = idx;
  ammoInMag = WEAPONS[currentWeapon].mag;
  reloading = false;
  updateAmmoUI();
  showMsg(WEAPONS[currentWeapon].name);
}

function updateAmmoUI() {
  document.getElementById('ammo').textContent = ammoInMag + ' / ' + WEAPONS[currentWeapon].mag;
}
updateAmmoUI();
