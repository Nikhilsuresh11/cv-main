/* ====================================================
   NIKHIL R — WebGL hero scene
   Clickable systems nodes → meaningful fact cards
   ==================================================== */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

/* Only skills + wins — one fact per node */
const NODE_FACTS = [
  {
    kicker: 'Win',
    title: 'Rajasthan, MP & Chhattisgarh',
    body: 'ML voter-behavior models — correct calls across three states.',
    href: '#wins',
    link: 'All wins',
  },
  {
    kicker: 'Win',
    title: 'Tamil Nadu election',
    body: 'AI forecast called TVK for 100+ seats — and it held.',
    href: '#wins',
    link: 'All wins',
  },
  {
    kicker: 'Win',
    title: 'eSign platform',
    body: 'Multi-provider eSign with routing, retries, and audit trails.',
    href: '#wins',
    link: 'All wins',
  },
  {
    kicker: 'Win',
    title: 'Finance chatbot',
    body: 'Internal LLM chatbot for finance policies and ops questions.',
    href: '#wins',
    link: 'All wins',
  },
  {
    kicker: 'Skill',
    title: 'LLMs & generative AI',
    body: 'Production LLM integrations, prompt systems, and generative workflows.',
    href: '#numbers',
    link: 'Skills snapshot',
  },
  {
    kicker: 'Skill',
    title: 'RAG & multi-agent',
    body: 'Retrieval-augmented pipelines and multi-agent orchestration with LangGraph.',
    href: '#numbers',
    link: 'Skills snapshot',
  },
  {
    kicker: 'Skill',
    title: 'Backend systems',
    body: 'Event-driven services, webhooks, Pub/Sub, and zero-downtime migrations.',
    href: '#numbers',
    link: 'Skills snapshot',
  },
  {
    kicker: 'Skill',
    title: 'Predictive analytics',
    body: 'Statistical modeling on voter behavior and demographic patterns.',
    href: '#numbers',
    link: 'Skills snapshot',
  },
  {
    kicker: 'Skill',
    title: 'Python & FastAPI',
    body: 'Python services, Flask/FastAPI APIs, and data pipelines with Polars.',
    href: '#products',
    link: 'Tech stack',
  },
  {
    kicker: 'Skill',
    title: 'Node & AdonisJS',
    body: 'Modular Node backends, REST APIs, and document-signing workflows.',
    href: '#products',
    link: 'Tech stack',
  },
  {
    kicker: 'Skill',
    title: 'Cloud & data',
    body: 'GCP (Cloud Run, Pub/Sub, GCS) and AWS (S3, DynamoDB, Aurora) with Postgres and Pinecone.',
    href: '#products',
    link: 'Tech stack',
  },
  {
    kicker: 'Skill',
    title: 'NLP & ML',
    body: 'NLP, machine learning models, and intelligent automation from prototype to production.',
    href: '#numbers',
    link: 'Skills snapshot',
  },
];

const CORE_FACT = {
  kicker: 'Overview',
  title: 'Skills & wins',
  body: 'Click any orbiting node for a skill or a shipped win — forecasts, eSign, finance AI, and the stack behind them.',
  href: '#wins',
  link: 'Browse wins',
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('hero-canvas');
const panel = document.getElementById('node-panel');
const panelKicker = document.getElementById('node-panel-kicker');
const panelTitle = document.getElementById('node-panel-title');
const panelBody = document.getElementById('node-panel-body');
const panelLink = document.getElementById('node-panel-link');
const panelClose = document.getElementById('node-panel-close');
const nodeHint = document.getElementById('node-hint');

function showFact(fact) {
  if (!panel || !fact) return;
  panelKicker.textContent = fact.kicker;
  panelTitle.textContent = fact.title;
  panelBody.textContent = fact.body;
  panelLink.textContent = fact.link;
  panelLink.setAttribute('href', fact.href);
  panel.hidden = false;
  panel.classList.add('is-open');
  if (nodeHint) nodeHint.hidden = true;
}

function hideFact() {
  if (!panel) return;
  panel.classList.remove('is-open');
  panel.hidden = true;
  if (nodeHint) nodeHint.hidden = false;
}

if (panelClose) {
  panelClose.addEventListener('click', hideFact);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') hideFact();
});

if (!canvas || reduceMotion) {
  if (canvas) canvas.hidden = true;
  // Reduced-motion fallback: clickable chips
  mountFallbackChips();
} else {
  initScene(canvas);
}

function mountFallbackChips() {
  const host = document.querySelector('.hero-section');
  if (!host || document.getElementById('node-fallback')) return;
  const wrap = document.createElement('div');
  wrap.id = 'node-fallback';
  wrap.className = 'node-fallback';
  wrap.setAttribute('aria-label', 'Systems highlights');
  NODE_FACTS.slice(0, 6).forEach((fact) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'node-fallback-chip';
    btn.textContent = fact.title;
    btn.addEventListener('click', () => showFact(fact));
    wrap.appendChild(btn);
  });
  host.appendChild(wrap);
  if (nodeHint) {
    nodeHint.textContent = 'Pick a highlight';
  }
}

function initScene(canvasEl) {
  const registry = [];
  const keep = (res) => {
    registry.push(res);
    return res;
  };

  const renderer = new THREE.WebGLRenderer({
    canvas: canvasEl,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.2, 7.2);

  const group = new THREE.Group();
  scene.add(group);

  const accent = new THREE.Color(0xd4ff00);
  const ink = new THREE.Color(0xffffff);

  const coreGeo = keep(new THREE.IcosahedronGeometry(1.15, 1));
  const coreMat = keep(
    new THREE.MeshStandardMaterial({
      color: 0x111111,
      emissive: accent,
      emissiveIntensity: 0.18,
      metalness: 0.7,
      roughness: 0.28,
      flatShading: true,
    })
  );
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.userData = { kind: 'core', fact: CORE_FACT };
  group.add(core);

  const wireGeo = keep(new THREE.IcosahedronGeometry(1.35, 1));
  const wireMat = keep(
    new THREE.MeshBasicMaterial({
      color: accent,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
  );
  const wire = new THREE.Mesh(wireGeo, wireMat);
  group.add(wire);

  const nodes = [];
  const nodeGeo = keep(new THREE.OctahedronGeometry(0.14, 0));
  // Larger invisible hit spheres for easier clicking
  const hitGeo = keep(new THREE.SphereGeometry(0.38, 12, 12));
  const hitMat = keep(
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
  );

  const orbits = [
    { r: 2.2, speed: 0.35, tilt: 0.4, y: 0.15 },
    { r: 2.8, speed: -0.22, tilt: -0.55, y: -0.25 },
    { r: 3.3, speed: 0.18, tilt: 0.9, y: 0.4 },
  ];

  let factIndex = 0;
  orbits.forEach((orbit, oi) => {
    for (let i = 0; i < 4; i++) {
      const mat = keep(
        new THREE.MeshStandardMaterial({
          color: ink,
          emissive: accent,
          emissiveIntensity: 0.4,
          metalness: 0.5,
          roughness: 0.35,
        })
      );
      const mesh = new THREE.Mesh(nodeGeo, mat);
      const hit = new THREE.Mesh(hitGeo, hitMat);
      const fact = NODE_FACTS[factIndex % NODE_FACTS.length];
      factIndex += 1;
      const angle = (i / 4) * Math.PI * 2 + oi;
      const data = {
        ...orbit,
        angle,
        phase: Math.random() * Math.PI * 2,
        kind: 'node',
        fact,
        selected: false,
        mesh,
      };
      mesh.userData = data;
      hit.userData = data;
      mesh.add(hit);
      group.add(mesh);
      nodes.push(mesh);
    }
  });

  const pickables = [core, ...nodes];

  const lineMat = keep(
    new THREE.LineBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.18,
    })
  );
  const linePositions = new Float32Array(nodes.length * 6);
  const lineGeo = keep(new THREE.BufferGeometry());
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  group.add(lines);

  const ambient = new THREE.AmbientLight(0xffffff, 0.45);
  const key = new THREE.DirectionalLight(0xd4ff00, 1.1);
  key.position.set(4, 6, 5);
  const fill = new THREE.DirectionalLight(0xffffff, 0.35);
  fill.position.set(-5, -2, 3);
  scene.add(ambient, key, fill);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let width = 0;
  let height = 0;
  let running = false;
  let raf = 0;
  let lost = false;
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;
  let selected = null;
  let hovered = null;
  let orbitScale = 1;

  function resize() {
    const parent = canvasEl.parentElement;
    width = parent.clientWidth;
    height = parent.clientHeight;
    if (width < 1 || height < 1) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function setPointerFromEvent(e) {
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width < 1) return false;
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    return true;
  }

  function pick() {
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(pickables, true);
    if (!hits.length) return null;
    let obj = hits[0].object;
    while (obj && !obj.userData?.fact) obj = obj.parent;
    return obj || null;
  }

  function clearSelectionGlow() {
    nodes.forEach((n) => {
      n.material.emissiveIntensity = 0.4;
      n.scale.setScalar(1);
      n.userData.selected = false;
    });
    coreMat.emissiveIntensity = 0.18;
    core.scale.setScalar(1);
  }

  function selectObject(obj) {
    clearSelectionGlow();
    selected = obj;
    if (!obj) {
      hideFact();
      orbitScale = 1;
      return;
    }
    obj.userData.selected = true;
    if (obj.userData.kind === 'core') {
      coreMat.emissiveIntensity = 0.55;
      core.scale.setScalar(1.06);
    } else {
      obj.material.emissiveIntensity = 1.1;
      obj.scale.setScalar(1.55);
    }
    orbitScale = 0.35;
    showFact(obj.userData.fact);
  }

  function placeNodes(t) {
    nodes.forEach((node, i) => {
      const { r, speed, tilt, y, phase } = node.userData;
      const angle = node.userData.angle + t * speed * orbitScale;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const yy = y + Math.sin(t * 0.8 + phase) * 0.2;
      node.position.set(x * Math.cos(tilt) - z * Math.sin(tilt) * 0.2, yy, z);
      node.rotation.x = t + i;
      node.rotation.y = t * 0.7;

      const bi = i * 6;
      linePositions[bi] = 0;
      linePositions[bi + 1] = 0;
      linePositions[bi + 2] = 0;
      linePositions[bi + 3] = node.position.x;
      linePositions[bi + 4] = node.position.y;
      linePositions[bi + 5] = node.position.z;
    });
    lineGeo.attributes.position.needsUpdate = true;
  }

  function tick(now) {
    if (!running || lost) return;
    raf = requestAnimationFrame(tick);
    const t = now * 0.001;

    pointerX += (targetX - pointerX) * 0.05;
    pointerY += (targetY - pointerY) * 0.05;

    core.rotation.x = t * 0.15 + pointerY * 0.3;
    core.rotation.y = t * 0.22 + pointerX * 0.4;
    wire.rotation.x = -t * 0.12;
    wire.rotation.y = t * 0.18;
    group.rotation.y = pointerX * 0.35;
    group.rotation.x = pointerY * 0.2;

    placeNodes(t);
    renderer.render(scene, camera);
  }

  function start() {
    if (running || lost) return;
    running = true;
    resize();
    raf = requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  function disposeAll() {
    stop();
    registry.forEach((r) => {
      if (r && typeof r.dispose === 'function') r.dispose();
    });
    renderer.dispose();
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && document.visibilityState === 'visible') start();
      else stop();
    },
    { threshold: 0.05 }
  );
  io.observe(canvasEl);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stop();
    else if (canvasEl.getBoundingClientRect().bottom > 0) start();
  });

  canvasEl.style.pointerEvents = 'auto';
  canvasEl.style.cursor = 'default';

  canvasEl.addEventListener('pointermove', (e) => {
    if (!setPointerFromEvent(e)) return;
    const hit = pick();
    if (hit !== hovered) {
      hovered = hit;
      canvasEl.style.cursor = hit ? 'pointer' : 'default';
    }
  });

  canvasEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    if (!setPointerFromEvent(e)) return;
    const hit = pick();
    if (hit) {
      e.preventDefault();
      selectObject(hit);
    } else if (panel && !panel.hidden) {
      // click empty space closes
      selectObject(null);
    }
  });

  if (panelClose) {
    panelClose.addEventListener('click', () => selectObject(null));
  }

  window.addEventListener('resize', resize, { passive: true });

  canvasEl.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    lost = true;
    stop();
  });

  canvasEl.addEventListener('webglcontextrestored', () => {
    lost = false;
    resize();
    start();
  });

  resize();
  start();

  window.addEventListener('pagehide', disposeAll, { once: true });
}
