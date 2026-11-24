/**
 * TASARIM VE KURAL AYARLARI (DESIGN OBJECT)
 * Bu obje tüm eşik değerlerini, boyutları, zamanlamaları ve durum parametrelerini içerir.
 */
const DESIGN = {
  // Mercek boyutu ve hareket eşikleri
  LENS_RADIUS: 75,             // Mercek yarıçapı (piksel)
  SPEED_THRESHOLD: 0.85,       // Sürtünme/Buğulanma hız eşiği (piksel / ms)
  
  // Zamanlamalar
  FOG_LOCK_DURATION: 1000,    // Aşırı hızda kilitli kalma süresi (ms)
  FOG_RECOVERY_DURATION: 200, // Buğunun çözülme süresi (ms)
  
  // Klavye Kontrolleri
  KEYBOARD_STEP: 6,           // Normal klavye adım boyutu (piksel)
  KEYBOARD_FINE_STEP: 2,      // Shift tuşu ile hassas adım boyutu (piksel)
  
  // Deneysel Koşullar
  CONDITION: 'A'              // 'A': Frictional Focus (Sürtünmeli), 'B': Free Focus (Serbest)
};

/**
 * UYGULAMA DURUMU (STATE)
 * Sistem verileri ve kullanıcı girdilerinin anlık durum kaydı.
 */
const state = {
  // Mercek konum bilgileri
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0,
  
  // Hız ve Zaman Takibi
  lastX: 0,
  lastY: 0,
  lastTime: 0,
  currentSpeed: 0,
  
  // Durum Yönetimi ('CLEAR', 'FOGGED', 'RECOVERING')
  lensState: 'CLEAR',
  fogOpacity: 0,
  fogLockUntil: 0,
  
  // Tuş Takip Durumu (Klavye için)
  keysPressed: {},
  
  // Etkileşim ve Odak
  isPointerInside: false
};

/**
 * DOM ELEMANLARI VE BAŞLANGIÇ KURULUMU
 */
const stage = document.getElementById('stage');
const sharpLayer = document.getElementById('sharp-layer');
const lensReticle = document.getElementById('lens-reticle');
const fogOverlay = document.getElementById('fog-overlay');
const lensLabel = document.getElementById('lens-label');
const modeToggleBtn = document.getElementById('mode-toggle');
const resetBtn = document.getElementById('reset-btn');

/**
 * BAŞLANGIÇ MERKEZLEME VE AYARLAR
 */
function initStage() {
  const rect = stage.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  state.x = centerX;
  state.y = centerY;
  state.targetX = centerX;
  state.targetY = centerY;
  state.lastX = centerX;
  state.lastY = centerY;
  state.lastTime = performance.now();
  
  state.lensState = 'CLEAR';
  state.fogOpacity = 0;
  state.fogLockUntil = 0;
  state.currentSpeed = 0;

  // Mercek retikül boyutunu güncelle
  lensReticle.style.width = `${DESIGN.LENS_RADIUS * 2}px`;
  lensReticle.style.height = `${DESIGN.LENS_RADIUS * 2}px`;

  updateOutput();
}

/**
 * GİRDİ YÖNETİMİ (INPUT)
 * İşaretçi (Mouse/Touch) ve klavye olay dinleyicileri.
 */

// İşaretçi Hareketi (Pointer Capture)
stage.addEventListener('pointermove', (e) => {
  const rect = stage.getBoundingClientRect();
  state.targetX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
  state.targetY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
  state.isPointerInside = true;
});

stage.addEventListener('pointerenter', () => {
  state.isPointerInside = true;
});

stage.addEventListener('pointerleave', () => {
  state.isPointerInside = false;
});

// İşaretçi İptal/Sıfırlama Durumları
stage.addEventListener('pointercancel', clearInputs);
window.addEventListener('blur', clearInputs);

// Klavye Kontrolleri (Tuş Basma ve Bırakma)
stage.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault(); // Sayfa kaymasını engelle
    state.keysPressed[e.key] = true;
  }
});

stage.addEventListener('keyup', (e) => {
  if (state.keysPressed[e.key]) {
    delete state.keysPressed[e.key];
  }
});

function clearInputs() {
  state.keysPressed = {};
  state.currentSpeed = 0;
}

// Mod Değiştirme Butonu
modeToggleBtn.addEventListener('click', () => {
  if (DESIGN.CONDITION === 'A') {
    DESIGN.CONDITION = 'B';
    modeToggleBtn.textContent = 'Switch to Condition A (Frictional Focus)';
  } else {
    DESIGN.CONDITION = 'A';
    modeToggleBtn.textContent = 'Switch to Condition B (Free Focus)';
  }
  resetStage();
});

// Sıfırlama Butonu
resetBtn.addEventListener('click', resetStage);

function resetStage() {
  clearInputs();
  initStage();
}

/**
 * KURAL VE HESAPLAMA MANTIGI (RULE)
 * Hız hesabı, durum geçişleri ve buğulanma kuralları.
 */
function updateRules(currentTime) {
  const deltaTime = currentTime - state.lastTime;
  if (deltaTime <= 0) return;

  // 1. Klavye Girdilerini Konum Hedefine İşleme
  const step = state.keysPressed['Shift'] ? DESIGN.KEYBOARD_FINE_STEP : DESIGN.KEYBOARD_STEP;
  const rect = stage.getBoundingClientRect();

  if (state.keysPressed['ArrowLeft']) state.targetX = Math.max(0, state.targetX - step);
  if (state.keysPressed['ArrowRight']) state.targetX = Math.min(rect.width, state.targetX + step);
  if (state.keysPressed['ArrowUp']) state.targetY = Math.max(0, state.targetY - step);
  if (state.keysPressed['ArrowDown']) state.targetY = Math.min(rect.height, state.targetY + step);

  // 2. Anlık Konum Güncellemesi ve Hız Hesabı
  const deltaX = state.targetX - state.lastX;
  const deltaY = state.targetY - state.lastY;
  const distance = Math.hypot(deltaX, deltaY);

  state.currentSpeed = distance / deltaTime; // piksel / ms

  state.x = state.targetX;
  state.y = state.targetY;

  state.lastX = state.x;
  state.lastY = state.y;
  state.lastTime = currentTime;

  // 3. Koşul B (Serbest Mod): Sürtünme Mantığını Devre Dışı Bırak
  if (DESIGN.CONDITION === 'B') {
    state.lensState = 'CLEAR';
    state.fogOpacity = 0;
    return;
  }

  // 4. Koşul A (Sürtünmeli Mod) Durum Makinesi
  if (state.lensState === 'FOGGED') {
    state.fogOpacity = 1.0;
    // Kilit süresi doldu mu kontrol et
    if (currentTime >= state.fogLockUntil) {
      state.lensState = 'RECOVERING';
    }
  } else if (state.lensState === 'RECOVERING') {
    // Buğunun kademeli olarak çözülmesi
    const timePassed = currentTime - state.fogLockUntil;
    const recoveryProgress = timePassed / DESIGN.FOG_RECOVERY_DURATION;
    state.fogOpacity = Math.max(0, 1.0 - recoveryProgress);

    if (recoveryProgress >= 1.0) {
      state.lensState = 'CLEAR';
      state.fogOpacity = 0;
    }
  } else { // 'CLEAR' Durumu (Dereceli Buğulanma / Option B2)
    if (state.currentSpeed > DESIGN.SPEED_THRESHOLD) {
      // Eşik aşıldı: Tam buğulanma durumuna geç ve kilitle
      state.lensState = 'FOGGED';
      state.fogOpacity = 1.0;
      state.fogLockUntil = currentTime + DESIGN.FOG_LOCK_DURATION;
    } else {
      // Eşik altı: Hıza orantılı hafif görünür yoğunlaşma (B2 etkisi)
      state.fogOpacity = Math.min(0.6, (state.currentSpeed / DESIGN.SPEED_THRESHOLD) * 0.5);
    }
  }
}

/**
 * GÖRSEL ÇIKTI VE RENDER (OUTPUT)
 * Ekran katmanlarının ve CSS maskelerinin durum verilerine göre güncellenmesi.
 */
function updateOutput() {
  // Sharp Layer için clip-path dairesel maskesini güncelle
  sharpLayer.style.clipPath = `circle(${DESIGN.LENS_RADIUS}px at ${state.x}px ${state.y}px)`;

  // Mercek Retikülü Konumu
  lensReticle.style.left = `${state.x}px`;
  lensReticle.style.top = `${state.y}px`;

  // Buğu Katmanı Gaz Geçirgenliği
  fogOverlay.style.opacity = state.fogOpacity.toFixed(2);

  // Görsel Metin ve Stil Sinyalleri (Renk dışı erişilebilir bildirimler)
  if (state.lensState === 'FOGGED') {
    lensReticle.className = 'lens-reticle state-fogged';
    lensLabel.textContent = 'FOGGED - TOO FAST';
  } else if (state.lensState === 'RECOVERING') {
    lensReticle.className = 'lens-reticle';
    lensLabel.textContent = 'CLEARING...';
  } else {
    lensReticle.className = 'lens-reticle';
    lensLabel.textContent = DESIGN.CONDITION === 'B' ? 'FREE FOCUS' : 'CLEAR';
  }
}

/**
 * ANA ANİMASYON DÖNGÜSÜ (ANIMATION LOOP)
 */
function loop(currentTime) {
  updateRules(currentTime);
  updateOutput();
  requestAnimationFrame(loop);
}

// Uygulamayı Başlat
window.addEventListener('DOMContentLoaded', () => {
  initStage();
  requestAnimationFrame(loop);
});