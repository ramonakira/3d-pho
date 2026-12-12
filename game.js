import * as THREE from 'three';

// ---------- Basis setup ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2b1a12);
scene.fog = new THREE.Fog(0x2b1a12, 18, 40);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
const camBase = new THREE.Vector3(0, 5.2, 9.5);
camera.position.copy(camBase);
camera.lookAt(0, 1.4, -0.5);

scene.add(new THREE.AmbientLight(0xffe0b3, 0.75));
const sun = new THREE.DirectionalLight(0xfff2d9, 1.4);
sun.position.set(5, 10, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -8; sun.shadow.camera.right = 8;
sun.shadow.camera.top = 8; sun.shadow.camera.bottom = -8;
scene.add(sun);

// ---------- Kameramuis-parallax ----------
let mouseX = 0, mouseY = 0;
window.addEventListener('pointermove', (e) => {
  mouseX = (e.clientX / window.innerWidth) * 2 - 1;
  mouseY = (e.clientY / window.innerHeight) * 2 - 1;
});

// ---------- Wereld ----------
const TABLE_Y = 1.18;

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(60, 60),
  new THREE.MeshStandardMaterial({ color: 0x6b4226 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const rug = new THREE.Mesh(
  new THREE.CircleGeometry(5, 40),
  new THREE.MeshStandardMaterial({ color: 0x8e2f2f })
);
rug.rotation.x = -Math.PI / 2;
rug.position.y = 0.01;
rug.receiveShadow = true;
scene.add(rug);

// Tafel
const table = new THREE.Group();
const top = new THREE.Mesh(
  new THREE.BoxGeometry(6.4, 0.18, 3.6),
  new THREE.MeshStandardMaterial({ color: 0xa06a35 })
);
top.position.y = TABLE_Y - 0.09;
top.castShadow = true; top.receiveShadow = true;
table.add(top);
const legGeo = new THREE.CylinderGeometry(0.09, 0.12, TABLE_Y - 0.18, 10);
const legMat = new THREE.MeshStandardMaterial({ color: 0x5d3a1a });
for (const [lx, lz] of [[-2.9, -1.5], [2.9, -1.5], [-2.9, 1.5], [2.9, 1.5]]) {
  const leg = new THREE.Mesh(legGeo, legMat);
  leg.position.set(lx, (TABLE_Y - 0.18) / 2, lz);
  leg.castShadow = true;
  table.add(leg);
}
scene.add(table);

// ---------- Tekst-labels in 3D ----------
function makeLabel(text, color = '#ffd54a') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const ctx = c.getContext('2d');
  ctx.font = 'bold 64px "Comic Sans MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(0,0,0,0.8)';
  ctx.strokeText(text, 256, 80);
  ctx.fillStyle = color;
  ctx.fillText(text, 256, 80);
  const tex = new THREE.CanvasTexture(c);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(2.2, 0.7, 1);
  return sprite;
}

// ---------- Pho-kom en drinken (serveerstations) ----------
function makePhoBowl() {
  const g = new THREE.Group();
  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.3, 0.3, 20),
    new THREE.MeshStandardMaterial({ color: 0x1e88e5 })
  );
  bowl.position.y = 0.15; bowl.castShadow = true;
  g.add(bowl);
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.045, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.3;
  g.add(rim);
  const noodles = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0xf5e6c8 })
  );
  noodles.scale.y = 0.45; noodles.position.y = 0.3;
  g.add(noodles);
  // stoom
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })
    );
    s.position.set((Math.random() - 0.5) * 0.3, 0.45 + i * 0.12, (Math.random() - 0.5) * 0.3);
    s.userData.steam = true;
    s.userData.phase = Math.random() * Math.PI * 2;
    g.add(s);
  }
  // stokjes
  const stick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.7, 6),
    new THREE.MeshStandardMaterial({ color: 0xd7a86e })
  );
  stick.position.set(0.25, 0.42, 0.1);
  stick.rotation.z = -0.5; stick.rotation.x = 0.3;
  g.add(stick);
  return g;
}

function makeDrink() {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.18, 0.5, 16, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xb3e5fc, transparent: true, opacity: 0.6 })
  );
  glass.position.y = 0.25; glass.castShadow = true;
  g.add(glass);
  const tea = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.165, 0.34, 16),
    new THREE.MeshStandardMaterial({ color: 0xc87f2f })
  );
  tea.position.y = 0.17;
  g.add(tea);
  const straw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.55, 6),
    new THREE.MeshStandardMaterial({ color: 0xe53935 })
  );
  straw.position.set(0.08, 0.55, 0);
  straw.rotation.z = 0.25;
  g.add(straw);
  return g;
}

const phoStation = makePhoBowl();
phoStation.position.set(-2.1, TABLE_Y, 1.0);
phoStation.userData.type = 'pho';
scene.add(phoStation);
const phoLabel = makeLabel('PHO 🍜');
phoLabel.position.set(-2.1, TABLE_Y + 1.0, 1.0);
scene.add(phoLabel);

const drinkStation = makeDrink();
drinkStation.position.set(2.1, TABLE_Y, 1.0);
drinkStation.userData.type = 'drink';
scene.add(drinkStation);
const drinkLabel = makeLabel('DRINK 🍵', '#81d4fa');
drinkLabel.position.set(2.1, TABLE_Y + 1.0, 1.0);
scene.add(drinkLabel);

const clickables = [phoStation, drinkStation];

// ---------- Jouw bord met eten ----------
const plate = new THREE.Mesh(
  new THREE.CylinderGeometry(0.55, 0.45, 0.06, 24),
  new THREE.MeshStandardMaterial({ color: 0xf5f5f5 })
);
plate.position.set(0, TABLE_Y + 0.03, 1.6);
plate.castShadow = true; plate.receiveShadow = true;
scene.add(plate);

const foodItems = [];
const drumstickGeo = new THREE.CylinderGeometry(0.05, 0.07, 0.22, 8);
const boneGeo = new THREE.SphereGeometry(0.055, 8, 6);
const meatMat = new THREE.MeshStandardMaterial({ color: 0xb5651d });
const boneMat = new THREE.MeshStandardMaterial({ color: 0xfff8e7 });
function addFoodItem() {
  const g = new THREE.Group();
  const meat = new THREE.Mesh(drumstickGeo, meatMat);
  meat.rotation.z = Math.PI / 2.2;
  meat.castShadow = true;
  g.add(meat);
  const bone = new THREE.Mesh(boneGeo, boneMat);
  bone.position.x = 0.14;
  g.add(bone);
  const n = foodItems.length;
  const angle = (n / 5) * Math.PI * 2;
  g.position.set(Math.cos(angle) * 0.28, TABLE_Y + 0.12, 1.6 + Math.sin(angle) * 0.28);
  g.rotation.y = -angle;
  scene.add(g);
  foodItems.push(g);
}

// ---------- Anh Phở (de Vietnamese man) ----------
const man = new THREE.Group();
man.position.set(0, 0, -2.3);
scene.add(man);

// stoel
const chairMat = new THREE.MeshStandardMaterial({ color: 0x4e342e });
const seat = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.1, 1.0), chairMat);
seat.position.y = 0.55; seat.castShadow = true;
man.add(seat);
const back = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 0.1), chairMat);
back.position.set(0, 1.05, -0.45); back.castShadow = true;
man.add(back);

// lichaam (ao dai-achtig, rood)
const body = new THREE.Mesh(
  new THREE.CylinderGeometry(0.3, 0.45, 1.0, 14),
  new THREE.MeshStandardMaterial({ color: 0xb71c1c })
);
body.position.y = 1.1; body.castShadow = true;
man.add(body);

// armen
const armGeo = new THREE.CylinderGeometry(0.07, 0.09, 0.7, 8);
const armMat = new THREE.MeshStandardMaterial({ color: 0xb71c1c });
const armL = new THREE.Mesh(armGeo, armMat);
armL.position.set(-0.42, 1.35, 0.15); armL.rotation.z = 0.5;
const armR = new THREE.Mesh(armGeo, armMat);
armR.position.set(0.42, 1.35, 0.15); armR.rotation.z = -0.5;
man.add(armL, armR);

// hoofd
const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.34, 20, 16),
  new THREE.MeshStandardMaterial({ color: 0xe8b98a })
);
head.position.y = 1.85; head.castShadow = true;
man.add(head);

// ogen
const eyeGeo = new THREE.SphereGeometry(0.045, 8, 6);
const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a });
const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
eyeL.position.set(-0.12, 1.9, 0.29);
const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
eyeR.position.set(0.12, 1.9, 0.29);
man.add(eyeL, eyeR);

// snor (grappig)
const mustache = new THREE.Mesh(
  new THREE.BoxGeometry(0.22, 0.04, 0.05),
  new THREE.MeshStandardMaterial({ color: 0x2b2b2b })
);
mustache.position.set(0, 1.76, 0.32);
man.add(mustache);

// conische hoed (nón lá)
const hat = new THREE.Mesh(
  new THREE.ConeGeometry(0.62, 0.38, 20),
  new THREE.MeshStandardMaterial({ color: 0xd9b36c })
);
hat.position.y = 2.22; hat.castShadow = true;
man.add(hat);

const mouthPos = new THREE.Vector3(0, 1.78, -1.85); // wereldpositie van zijn mond

// ---------- Spraakwolkje ----------
const bubble = document.getElementById('bubble');
let bubbleText = '';
let bubbleAngry = false;
function say(text, angry = false) {
  bubbleText = text;
  bubbleAngry = angry;
  bubble.textContent = text;
  bubble.classList.remove('hidden');
  bubble.classList.toggle('angry', angry);
}
function hideBubble() { bubble.classList.add('hidden'); }

const lines = {
  happy: ['Lekker! 😋', 'Meer pho, alstublieft! 🍜', 'Heerlijk! 😍', 'Jij bent de beste ober! 👨‍🍳'],
  hungry: ['Nog een kom pho! 🍜', 'Mijn maag rommelt... 😖', 'Pho! Nu! 🚨', 'Ik heb honger hoor! 🍜'],
  thirsty: ['Ik heb dorst! 🍵', 'Waar is mijn thee?! ☕', 'Mijn keel is kurkdroog! 🥵'],
  angry: ['HONGER!! 😠', 'Ik wil ETEN! 😡', 'VOER ME! 🤬'],
  raid: ['Dit is van mij nu! 😤', 'Lekker, gratis eten! 😋', 'Mine! 🍗😈']
};
const pick = (a) => a[Math.floor(Math.random() * a.length)];

// ---------- Geluidjes (WebAudio) ----------
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}
function tone(freq, dur, type = 'sine', vol = 0.12, slide = 0) {
  if (!audioCtx) return;
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = type; o.frequency.value = freq;
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), audioCtx.currentTime + dur);
  g.gain.setValueAtTime(vol, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(); o.stop(audioCtx.currentTime + dur);
}
const sfx = {
  serve: () => { tone(500, 0.12, 'triangle', 0.12, 300); },
  slurp: () => { tone(300, 0.1, 'sawtooth', 0.08, -150); setTimeout(() => tone(220, 0.12, 'sawtooth', 0.08, -120), 90); },
  gulp: () => { tone(180, 0.15, 'square', 0.08, -80); },
  raid: () => { tone(120, 0.4, 'sawtooth', 0.16, -60); setTimeout(() => tone(90, 0.35, 'sawtooth', 0.14, -40), 180); },
  gameover: () => { [400, 300, 200, 120].forEach((f, i) => setTimeout(() => tone(f, 0.25, 'sawtooth', 0.12), i * 200)); }
};

// ---------- Spelstatus ----------
const MAX_FOOD = 5;
let hunger, thirst, food, score, elapsed, angerTimer, raidCooldown, serving, over;

function resetGame() {
  hunger = 100; thirst = 100; food = MAX_FOOD; score = 0; elapsed = 0;
  angerTimer = 0; raidCooldown = 0; serving = false; over = false;
  for (const f of foodItems) scene.remove(f);
  foodItems.length = 0;
  for (let i = 0; i < MAX_FOOD; i++) addFoodItem();
  document.getElementById('gameover').classList.add('hidden');
  hideBubble();
  updateHUD();
}

// ---------- HUD ----------
const hungerFill = document.getElementById('hungerFill');
const thirstFill = document.getElementById('thirstFill');
const foodStat = document.getElementById('foodStat');
const scoreStat = document.getElementById('scoreStat');
const timeStat = document.getElementById('timeStat');
const flash = document.getElementById('flash');

function updateHUD() {
  hungerFill.style.width = hunger + '%';
  thirstFill.style.width = thirst + '%';
  foodStat.textContent = `🍗 Jouw eten: ${food}`;
  scoreStat.textContent = `Score: ${score}`;
  timeStat.textContent = `Tijd: ${Math.floor(elapsed)}s`;
}

// ---------- Tween-helper ----------
const tweens = [];
function tween(dur, fn, done) { tweens.push({ t: 0, dur, fn, done }); }
function quadBezier(a, c, b, k, out) {
  out.set(
    (1 - k) * (1 - k) * a.x + 2 * (1 - k) * k * c.x + k * k * b.x,
    (1 - k) * (1 - k) * a.y + 2 * (1 - k) * k * c.y + k * k * b.y,
    (1 - k) * (1 - k) * a.z + 2 * (1 - k) * k * c.z + k * k * b.z
  );
  return out;
}

// ---------- Serveren ----------
function serve(type) {
  if (over || serving) return;
  serving = true;
  ensureAudio();
  sfx.serve();
  const src = type === 'pho' ? phoStation : drinkStation;
  const item = (type === 'pho' ? makePhoBowl() : makeDrink());
  item.position.copy(src.position);
  scene.add(item);
  const start = item.position.clone();
  const ctrl = new THREE.Vector3(start.x * 0.3, start.y + 2.2, -0.4);
  const end = mouthPos.clone();
  const tmp = new THREE.Vector3();

  tween(0.55, (k) => {
    quadBezier(start, ctrl, end, k, tmp);
    item.position.copy(tmp);
    item.rotation.y += 0.2;
  }, () => {
    // eet-animatie: leun naar voren, item krimpt bij mond
    tween(0.9, (k) => {
      man.rotation.x = Math.sin(k * Math.PI) * 0.35;
      item.position.copy(mouthPos);
      item.scale.setScalar(1 - k * 0.85);
    }, () => {
      scene.remove(item);
      if (type === 'pho') { hunger = Math.min(100, hunger + 40); sfx.slurp(); say(pick(lines.happy)); }
      else { thirst = Math.min(100, thirst + 40); sfx.gulp(); say(pick(lines.happy)); }
      score += 10;
      angerTimer = Math.max(0, angerTimer - 1.5);
      man.rotation.x = 0;
      serving = false;
      updateHUD();
    });
  });
}

// ---------- Raid (hij eet jouw eten) ----------
function doRaid() {
  if (over || foodItems.length === 0) return;
  sfx.raid();
  say(pick(lines.raid), true);
  flash.style.opacity = '1';
  setTimeout(() => { flash.style.opacity = '0'; }, 250);
  const item = foodItems.pop();
  const start = item.position.clone();
  const ctrl = new THREE.Vector3(start.x * 0.3, start.y + 2.0, -0.5);
  const tmp = new THREE.Vector3();
  tween(0.6, (k) => {
    quadBezier(start, ctrl, mouthPos, k, tmp);
    item.position.copy(tmp);
  }, () => {
    tween(0.5, (k) => {
      man.rotation.x = Math.sin(k * Math.PI) * 0.4;
      item.scale.setScalar(1 - k);
    }, () => {
      scene.remove(item);
      food--;
      man.rotation.x = 0;
      raidCooldown = 8;
      angerTimer = 0;
      updateHUD();
      if (food <= 0) gameOver();
    });
  });
}

function gameOver() {
  over = true;
  sfx.gameover();
  say('Alles op... 😭', true);
  document.getElementById('finalStats').textContent =
    `Score: ${score} • ${Math.floor(elapsed)} seconden overleefd`;
  document.getElementById('gameover').classList.remove('hidden');
}

// ---------- Input ----------
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
window.addEventListener('pointerdown', (e) => {
  ensureAudio();
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickables, true);
  if (hits.length > 0) {
    let o = hits[0].object;
    while (o && !o.userData.type) o = o.parent;
    if (o) serve(o.userData.type);
  }
});
document.getElementById('phoBtn').addEventListener('click', () => serve('pho'));
document.getElementById('drinkBtn').addEventListener('click', () => serve('drink'));
document.getElementById('restartBtn').addEventListener('click', resetGame);
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'p' || k === '1') serve('pho');
  if (k === 'd' || k === '2') serve('drink');
});
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- Hoofdloop ----------
const clock = new THREE.Clock();
const headWorld = new THREE.Vector3();
let bubbleTimer = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  if (!over) {
    elapsed += dt;
    const ramp = 1 + elapsed * 0.012;
    hunger = Math.max(0, hunger - 1.05 * ramp * dt);
    thirst = Math.max(0, thirst - 1.6 * ramp * dt);
    score += dt * 2;
    if (raidCooldown > 0) raidCooldown -= dt;

    // woede bij lege maag
    if (hunger <= 0) {
      angerTimer += dt;
      if (angerTimer > 1 && bubbleTimer <= 0) { say(pick(lines.angry), true); bubbleTimer = 1.2; }
      if (angerTimer > 4 && raidCooldown <= 0) doRaid();
    } else if (thirst <= 0) {
      if (bubbleTimer <= 0) { say(pick(lines.thirsty)); bubbleTimer = 2; }
    } else if (bubbleTimer <= 0 && Math.random() < dt * 0.25) {
      say(hunger < 35 ? pick(lines.hungry) : pick(lines.happy));
      bubbleTimer = 2.5;
    }
    if (bubbleTimer > 0) bubbleTimer -= dt;
    if (bubbleTimer <= 0 && !over) hideBubble();

    updateHUD();
  }

  // tweens
  for (let i = tweens.length - 1; i >= 0; i--) {
    const tw = tweens[i];
    tw.t += dt;
    const k = Math.min(1, tw.t / tw.dur);
    tw.fn(k);
    if (k >= 1) { tweens.splice(i, 1); if (tw.done) tw.done(); }
  }

  // idle animaties
  const t = clock.elapsedTime;
  head.position.y = 1.85 + Math.sin(t * 2) * 0.02;
  man.rotation.y = Math.sin(t * 0.6) * 0.06;
  const blink = (t % 3.2) < 0.12 ? 0.15 : 1;
  eyeL.scale.y = blink; eyeR.scale.y = blink;
  phoStation.position.y = TABLE_Y + Math.sin(t * 2.4) * 0.03;
  drinkStation.position.y = TABLE_Y + Math.cos(t * 2.1) * 0.03;
  phoLabel.position.y = TABLE_Y + 1.0 + Math.sin(t * 2.4) * 0.05;
  drinkLabel.position.y = TABLE_Y + 1.0 + Math.cos(t * 2.1) * 0.05;
  for (const s of phoStation.children) {
    if (s.userData.steam) {
      s.position.y += dt * 0.25;
      s.material.opacity = 0.5 * (1 - (s.position.y - 0.45) / 0.5);
      if (s.position.y > 0.95) s.position.y = 0.45;
    }
  }

  // spraakwolkje boven zijn hoofd
  if (!bubble.classList.contains('hidden')) {
    head.getWorldPosition(headWorld);
    headWorld.y += 0.75;
    headWorld.project(camera);
    bubble.style.left = ((headWorld.x * 0.5 + 0.5) * window.innerWidth) + 'px';
    bubble.style.top = ((-headWorld.y * 0.5 + 0.5) * window.innerHeight) + 'px';
  }

  // camera parallax + shake bij raid
  const shake = hunger <= 0 && !over ? 0.04 : 0;
  camera.position.set(
    camBase.x + mouseX * 0.6 + (Math.random() - 0.5) * shake,
    camBase.y - mouseY * 0.35 + (Math.random() - 0.5) * shake,
    camBase.z
  );
  camera.lookAt(0, 1.4, -0.5);

  renderer.render(scene, camera);
}

resetGame();
animate();
