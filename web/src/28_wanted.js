// ===== SISTEMA DE PROCURADO =====
let wantedLevel = 0;
let wantedCooldown = 0;

function addWanted(amount=1) {
  wantedLevel = Math.min(5, wantedLevel + amount);
  wantedDecay = 12; // segundos pra começar a cair
  updateWantedUI();
  if (wantedLevel >= 2) showMsg('Polícia a caminho!');
}

function updateWanted(dt) {
  if (wantedLevel > 0) {
    wantedDecay -= dt;
    if (wantedDecay <= 0) {
      wantedLevel = Math.max(0, wantedLevel - 1);
      wantedDecay = 8;
      updateWantedUI();
    }
  }
}

function updateWantedUI() {
  document.getElementById('wanted').textContent = wantedLevel > 0 ? '★'.repeat(wantedLevel) : '';
}
