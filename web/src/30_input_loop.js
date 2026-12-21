// ===== INPUT + LOOP =====
window._keys = {};
window.addEventListener('keydown', e => {
  window._keys[e.code] = true;
  if (e.code === 'KeyE') enterNearestVehicle();
  if (e.code === 'KeyR') startReload();
  if (e.code >= 'Digit1' && e.code <= 'Digit5') switchWeapon(+e.code.slice(-1)-1);
  if (e.code === 'Escape') togglePause();
});
window.addEventListener('keyup', e => { window._keys[e.code] = false; });
window.addEventListener('mousedown', e => { if (e.button===0) shoot(); });
window.addEventListener('mousemove', e => {
  if (document.pointerLockElement) {
    player.yaw -= e.movementX * 0.002;
    player.pitch -= e.movementY * 0.002;
    player.pitch = Math.max(-1.2, Math.min(1.2, player.pitch));
  }
});
renderer.domElement.addEventListener('click', () => renderer.domElement.requestPointerLock());

let paused = false;
function togglePause() {
  paused = !paused;
  document.getElementById('pause').style.display = paused ? 'flex' : 'none';
  if (!paused) renderer.domElement.requestPointerLock();
  else document.exitPointerLock();
}

function showMsg(t) {
  const el = document.getElementById('msg');
  el.textContent = t;
  el.classList.add('show');
  clearTimeout(showMsg._t);
  showMsg._t = setTimeout(() => el.classList.remove('show'), 1800);
}

// minimapa simples
const mm = document.getElementById('minimap');
const mmCtx = mm.getContext('2d');
function drawMinimap() {
  mmCtx.fillStyle = '#0a0a18';
  mmCtx.fillRect(0,0,140,140);
  mmCtx.fillStyle = '#0ff';
  mmCtx.beginPath();
  mmCtx.arc(70, 70, 4, 0, Math.PI*2);
  mmCtx.fill();
  // veículos
  mmCtx.fillStyle = '#f0f';
  for (const v of vehicles) {
    const dx = (v.mesh.position.x - player.pos.x) * 0.4 + 70;
    const dz = (v.mesh.position.z - player.pos.z) * 0.4 + 70;
    if (dx>0 && dx<140 && dz>0 && dz<140) {
      mmCtx.fillRect(dx-2, dz-2, 4, 4);
    }
  }
}

// HUD vida
function updateHUD() {
  document.getElementById('hp').style.width = player.hp + '%';
  document.getElementById('armor').style.width = player.armor + '%';
}

let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  if (paused) return;
  const dt = Math.min((now - last)/1000, 0.05);
  last = now;

  updatePlayer(dt);
  updateVehicles(dt);
  updateWanted(dt);
  updateHUD();
  drawMinimap();

  renderer.render(scene, camera);
}
requestAnimationFrame(loop);

showMsg('Bem-vindo a Neon Coast \u2014 WASD mover, E entrar em carro, clique atirar');
console.log('Neon Coast carregado');
</script>
</body>
</html>
