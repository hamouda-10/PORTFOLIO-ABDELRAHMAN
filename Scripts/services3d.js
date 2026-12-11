import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Premium 3D Full-Stack Architecture Hero Experience for "My Services".
 * Features:
 * - Multi-part procedural Full-Stack Architecture Core (Database + Backend API + Frontend UI)
 * - 3 counter-rotating brushed-gold gyroscopic rings + curved 3D golden data-stream tubes
 * - Continuously flowing 3D energy data packets along spline routes
 * - 9 floating beveled 3D Code & Tech Plaques (</>, { }, API, DB, React, Node.js, .NET, Laravel, PHP)
 * - Floating wireframe polyhedra + instanced golden geometric particles + architectural floor grid
 * - Interactive camera layer focus (Overview / Frontend / Backend / Database), mouse parallax,
 *   cinematic opening swoop, software-WebGL guard, RTL mirroring, and reduced-motion support.
 */

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _pt = new THREE.Vector3();

function detectSoftwareWebGL() {
    try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
        return true;
    }
}

function createRoundedRectShape(w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
}

function createPlaqueTexture(label, sublabel, accentColor, maxAnisotropy) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 288;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 512, 288);
    bg.addColorStop(0, '#1a1a24');
    bg.addColorStop(1, '#0e0e14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 288);

    // Accent corner aura
    const glow = ctx.createRadialGradient(410, 52, 10, 410, 52, 240);
    glow.addColorStop(0, `${accentColor}52`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 512, 288);

    // Subtle blueprint grid
    ctx.strokeStyle = 'rgba(218, 165, 32, 0.09)';
    ctx.lineWidth = 1;
    for (let x = 32; x < 512; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 288);
        ctx.stroke();
    }
    for (let y = 32; y < 288; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
    }

    // Double golden border
    ctx.strokeStyle = 'rgba(247, 208, 96, 0.65)';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 484, 260);
    ctx.strokeStyle = 'rgba(218, 165, 32, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, 464, 240);

    // Accent bar top-left
    ctx.fillStyle = accentColor;
    ctx.fillRect(38, 38, 64, 7);

    // Primary glyph / stack title
    ctx.fillStyle = '#FAF7F0';
    ctx.font = label.length <= 4
        ? '700 112px "Poppins", "Segoe UI", monospace'
        : '700 74px "Poppins", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = `${accentColor}88`;
    ctx.shadowBlur = 20;
    ctx.fillText(label, 256, sublabel ? 132 : 148);
    ctx.shadowBlur = 0;

    if (sublabel) {
        ctx.fillStyle = '#F7D060';
        ctx.font = '600 26px "Poppins", "Segoe UI", sans-serif';
        ctx.fillText(sublabel.toUpperCase(), 256, 224);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = maxAnisotropy;
    texture.needsUpdate = true;
    return texture;
}

function createScreenWireframeTexture(maxAnisotropy) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#111118';
    ctx.fillRect(0, 0, 512, 320);

    // Top chrome bar
    ctx.fillStyle = '#1c1c26';
    ctx.fillRect(0, 0, 512, 44);
    ['#F7D060', '#DAA520', '#BD8C2D'].forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(28 + i * 22, 22, 6, 0, Math.PI * 2);
        ctx.fill();
    });

    // Header pill on right of window bar
    ctx.fillStyle = 'rgba(247, 208, 96, 0.25)';
    ctx.fillRect(348, 15, 134, 14);

    // Sidebar pane
    ctx.fillStyle = 'rgba(247, 208, 96, 0.16)';
    ctx.fillRect(22, 62, 128, 234);
    ctx.strokeStyle = 'rgba(218, 165, 32, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 62, 128, 234);

    // Sidebar items
    ctx.fillStyle = '#F7D060';
    ctx.fillRect(38, 84, 92, 13);
    ctx.fillStyle = 'rgba(250, 247, 240, 0.45)';
    ctx.fillRect(38, 112, 76, 9);
    ctx.fillRect(38, 134, 94, 9);
    ctx.fillRect(38, 156, 68, 9);
    ctx.fillRect(38, 178, 84, 9);
    ctx.fillRect(38, 200, 74, 9);

    // Code syntax lines
    const lines = [
        { y: 78, w: 196, color: '#F7D060' },
        { y: 106, w: 274, color: '#FAF7F0' },
        { y: 134, w: 224, color: '#DAA520' },
        { y: 162, w: 292, color: '#D1CBC0' },
        { y: 196, w: 158, color: '#F7D060' },
        { y: 224, w: 254, color: '#FAF7F0' },
        { y: 252, w: 204, color: '#DAA520' },
    ];
    lines.forEach((l) => {
        ctx.fillStyle = l.color;
        ctx.fillRect(176, l.y, l.w, 12);
    });

    // Bottom status accent bar
    ctx.fillStyle = 'rgba(218, 165, 32, 0.35)';
    ctx.fillRect(176, 278, 306, 12);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = maxAnisotropy;
    texture.needsUpdate = true;
    return texture;
}

function createContactShadowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.36)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
}

export function createServices3DHero(containerEl) {
    if (!containerEl) return null;

    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();
    const viewportWidth = window.innerWidth;
    const tier = viewportWidth <= 680 ? 'mobile' : viewportWidth <= 1024 ? 'tablet' : 'desktop';

    const geometriesToDispose = [];
    const materialsToDispose = [];
    const texturesToDispose = [];
    const trackGeo = (g) => { geometriesToDispose.push(g); return g; };
    const trackMat = (m) => { materialsToDispose.push(m); return m; };
    const trackTex = (t) => { texturesToDispose.push(t); return t; };

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            antialias: !isSoftwareGl,
            alpha: true,
            powerPreference: 'high-performance',
        });
    } catch {
        return null;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, tier === 'mobile' ? 1.5 : 2));
    renderer.shadowMap.enabled = !isSoftwareGl && tier !== 'mobile';
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.className = 'services-3d-webgl';
    renderer.domElement.setAttribute('aria-hidden', 'true');

    containerEl.innerHTML = '';
    containerEl.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    // Scene & Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x111117, 0.038);

    // Studio Environment Map (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Camera
    const initRect = containerEl.getBoundingClientRect();
    const initW = Math.max(initRect.width || 960, 300);
    const initH = Math.max(initRect.height || 400, 220);
    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 80);

    // Camera presets for interactive layer focus
    const layerPresets = {
        overview: { camY: 1.1, camZ: tier === 'mobile' ? 11.8 : 9.4, lookY: 0.15, explode: 0 },
        frontend: { camY: 1.95, camZ: tier === 'mobile' ? 10.2 : 7.8, lookY: 1.05, explode: 0.45 },
        backend: { camY: 0.85, camZ: tier === 'mobile' ? 10.4 : 7.9, lookY: 0.12, explode: 0.52 },
        database: { camY: -0.25, camZ: tier === 'mobile' ? 10.4 : 8.0, lookY: -1.0, explode: 0.48 },
    };
    let activeLayer = 'overview';
    let currentLookY = layerPresets.overview.lookY;
    let currentExplode = 0;

    const camLookTarget = new THREE.Vector3(0, currentLookY, 0);
    camera.position.set(0, layerPresets.overview.camY, layerPresets.overview.camZ);
    camera.lookAt(camLookTarget);
    renderer.setSize(initW, initH, false);

    // Balanced 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x9BB8E8, 0x16141A, 0.78);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xFFE6A3, 2.5);
    keyLight.position.set(6.5, 9.5, 7.5);
    if (renderer.shadowMap.enabled) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 28;
        keyLight.shadow.camera.left = -8;
        keyLight.shadow.camera.right = 8;
        keyLight.shadow.camera.top = 6;
        keyLight.shadow.camera.bottom = -6;
        keyLight.shadow.bias = -0.0005;
        keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xF7D060, 1.65);
    rimLight.position.set(-7.5, 4.5, -5.5);
    scene.add(rimLight);

    // Shared PBR Materials
    const brushedGoldMat = trackMat(new THREE.MeshPhysicalMaterial({
        color: 0xDAA520,
        metalness: 0.94,
        roughness: 0.18,
        anisotropy: 0.8,
        clearcoat: 0.4,
        clearcoatRoughness: 0.22,
    }));

    const brightGoldMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0xF7D060,
        metalness: 0.88,
        roughness: 0.15,
        emissive: 0xBD8C2D,
        emissiveIntensity: 0.3,
    }));

    const darkObsidianMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0x1A1A23,
        metalness: 0.34,
        roughness: 0.54,
    }));

    const matteSlateMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0x252532,
        metalness: 0.22,
        roughness: 0.68,
    }));

    const accentGlowMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0xF7D060,
        metalness: 0.38,
        roughness: 0.22,
        emissive: 0xF7D060,
        emissiveIntensity: 0.95,
    }));

    const wireGoldMat = trackMat(new THREE.MeshBasicMaterial({
        color: 0xDAA520,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
    }));

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // --- 1. PERSPECTIVE ARCHITECTURAL GRID FLOOR ---
    const gridFloor = new THREE.GridHelper(38, 38, 0xDAA520, 0x2a241b);
    gridFloor.position.y = -2.35;
    const gridMats = Array.isArray(gridFloor.material) ? gridFloor.material : [gridFloor.material];
    gridMats.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.36;
        m.polygonOffset = true;
        m.polygonOffsetFactor = -1;
        m.polygonOffsetUnits = -1;
        trackMat(m);
    });
    worldGroup.add(gridFloor);

    // --- 2. COMPOSITE FULL-STACK ARCHITECTURE CORE SCULPTURE (18+ Parts) ---
    const coreGroup = new THREE.Group();
    const isRtlInit = document.documentElement.dir === 'rtl';
    const coreBaseY = tier === 'mobile' ? -0.35 : -0.05;
    coreGroup.position.set(tier === 'mobile' ? 0 : (isRtlInit ? -2.35 : 2.55), coreBaseY, 0);
    worldGroup.add(coreGroup);

    // Ground Contact Shadow
    const contactTex = trackTex(createContactShadowTexture());
    const contactGeo = trackGeo(new THREE.PlaneGeometry(5.0, 5.0));
    const contactMat = trackMat(new THREE.MeshBasicMaterial({
        map: contactTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.62,
    }));
    const contactShadow = new THREE.Mesh(contactGeo, contactMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -2.22;
    coreGroup.add(contactShadow);

    // Central Vertical Golden Spine
    const spineGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.19, 2.75, 24));
    const spineMesh = new THREE.Mesh(spineGeo, brushedGoldMat);
    spineMesh.position.y = 0.05;
    coreGroup.add(spineMesh);

    // Tier 1: Database Platter Stack (3 obsidian platters + 3 gold rings + data nodes)
    const dbGroup = new THREE.Group();
    const dbBaseY = -1.36;
    dbGroup.position.y = dbBaseY;
    const platterGeo = trackGeo(new THREE.CylinderGeometry(1.24, 1.3, 0.22, 36));
    const collarGeo = trackGeo(new THREE.TorusGeometry(1.26, 0.034, 12, 52));
    for (let i = 0; i < 3; i++) {
        const platter = new THREE.Mesh(platterGeo, darkObsidianMat);
        platter.position.y = i * 0.36;
        platter.castShadow = renderer.shadowMap.enabled;
        platter.receiveShadow = renderer.shadowMap.enabled;
        dbGroup.add(platter);

        const collar = new THREE.Mesh(collarGeo, i === 1 ? brightGoldMat : brushedGoldMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.y = i * 0.36 + 0.11;
        dbGroup.add(collar);
    }
    coreGroup.add(dbGroup);

    // Tier 2: Backend API & Server Node (Octagonal chassis + dual gold trims + 6 API ports)
    const apiGroup = new THREE.Group();
    const apiBaseY = 0.12;
    apiGroup.position.y = apiBaseY;
    const serverBodyGeo = trackGeo(new THREE.CylinderGeometry(0.96, 1.0, 0.62, 8));
    const serverBody = new THREE.Mesh(serverBodyGeo, matteSlateMat);
    serverBody.castShadow = renderer.shadowMap.enabled;
    apiGroup.add(serverBody);

    const serverTrimGeo = trackGeo(new THREE.TorusGeometry(0.99, 0.036, 10, 8));
    const serverTrimTop = new THREE.Mesh(serverTrimGeo, brushedGoldMat);
    serverTrimTop.rotation.x = Math.PI / 2;
    serverTrimTop.position.y = 0.3;
    apiGroup.add(serverTrimTop);

    const serverTrimBot = new THREE.Mesh(serverTrimGeo, brushedGoldMat);
    serverTrimBot.rotation.x = Math.PI / 2;
    serverTrimBot.position.y = -0.3;
    apiGroup.add(serverTrimBot);

    const portGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.14, 0.16));
    for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const port = new THREE.Mesh(portGeo, accentGlowMat);
        port.position.set(Math.cos(angle) * 1.0, 0, Math.sin(angle) * 1.0);
        port.rotation.y = -angle;
        apiGroup.add(port);
    }
    coreGroup.add(apiGroup);

    // Tier 3: Frontend UI Hologram Display (Beveled gold frame + crisp procedural UI screen)
    const uiGroup = new THREE.Group();
    const uiBaseY = 1.42;
    uiGroup.position.set(0, uiBaseY, 0.06);
    const frameShape = createRoundedRectShape(2.22, 1.38, 0.14);
    const frameGeo = trackGeo(new THREE.ExtrudeGeometry(frameShape, {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.032,
        bevelSize: 0.032,
        bevelSegments: 2,
    }));
    frameGeo.center();
    const frameMesh = new THREE.Mesh(frameGeo, brushedGoldMat);
    frameMesh.castShadow = renderer.shadowMap.enabled;
    uiGroup.add(frameMesh);

    const screenTex = trackTex(createScreenWireframeTexture(maxAnisotropy));
    const screenGeo = trackGeo(new THREE.PlaneGeometry(1.98, 1.18));
    const screenMat = trackMat(new THREE.MeshStandardMaterial({
        map: screenTex,
        roughness: 0.24,
        metalness: 0.14,
        emissive: 0x251d0d,
        emissiveIntensity: 0.5,
    }));
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.088;
    uiGroup.add(screenMesh);
    coreGroup.add(uiGroup);

    // 3 Intersecting Brushed-Gold Gyroscopic Orbital Rings + Satellites
    const satGeo = trackGeo(new THREE.OctahedronGeometry(0.11, 0));

    const orbitRingA = new THREE.Group();
    orbitRingA.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.18, 0.026, 12, 84)), brushedGoldMat));
    const satA = new THREE.Mesh(satGeo, accentGlowMat);
    satA.position.set(2.18, 0, 0);
    orbitRingA.add(satA);
    orbitRingA.rotation.set(Math.PI * 0.36, 0.3, 0.2);
    coreGroup.add(orbitRingA);

    const orbitRingB = new THREE.Group();
    orbitRingB.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.62, 0.02, 10, 92)), brightGoldMat));
    const satB = new THREE.Mesh(satGeo, brightGoldMat);
    satB.position.set(-2.62, 0, 0);
    orbitRingB.add(satB);
    orbitRingB.rotation.set(-Math.PI * 0.32, -0.45, 0.15);
    coreGroup.add(orbitRingB);

    const orbitRingC = new THREE.Group();
    orbitRingC.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.78, 0.016, 10, 72)), brightGoldMat));
    const satC = new THREE.Mesh(satGeo, accentGlowMat);
    satC.position.set(0, 1.78, 0);
    orbitRingC.add(satC);
    orbitRingC.rotation.set(0.55, 0.85, -0.35);
    coreGroup.add(orbitRingC);

    // --- 3. CURVED 3D GOLDEN DATA-STREAM TUBES & FLOWING DATA PACKETS ---
    const dataStreamCurves = [
        new THREE.CatmullRomCurve3([
            new THREE.Vector3(-3.4, 1.3, -0.5),
            new THREE.Vector3(-1.4, 1.75, 0.25),
            new THREE.Vector3(0.0, 1.25, 0.15),
        ]),
        new THREE.CatmullRomCurve3([
            new THREE.Vector3(-2.3, -1.25, 0.35),
            new THREE.Vector3(-0.9, -0.45, 0.75),
            new THREE.Vector3(0.0, 0.12, 0.0),
        ]),
        new THREE.CatmullRomCurve3([
            new THREE.Vector3(2.5, -1.15, -0.65),
            new THREE.Vector3(1.3, -0.6, -0.2),
            new THREE.Vector3(0.0, -1.0, 0.0),
        ]),
        new THREE.CatmullRomCurve3([
            new THREE.Vector3(2.6, 1.35, -0.95),
            new THREE.Vector3(1.4, 0.9, -0.3),
            new THREE.Vector3(0.0, 0.15, 0.0),
        ]),
    ];

    const streamTubeMat = trackMat(new THREE.MeshBasicMaterial({
        color: 0xDAA520,
        transparent: true,
        opacity: 0.26,
    }));

    const dataStreamGroup = new THREE.Group();
    dataStreamCurves.forEach((curve) => {
        const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 32, 0.014, 6, false));
        dataStreamGroup.add(new THREE.Mesh(tubeGeo, streamTubeMat));
    });
    coreGroup.add(dataStreamGroup);

    // Flowing glowing golden data packets along the curves (InstancedMesh)
    const packetCount = dataStreamCurves.length * 3;
    const packetGeo = trackGeo(new THREE.SphereGeometry(0.055, 10, 10));
    const packetMesh = new THREE.InstancedMesh(packetGeo, accentGlowMat, packetCount);
    packetMesh.frustumCulled = false;
    coreGroup.add(packetMesh);

    // --- 4. FLOATING WIREFRAME GEOMETRIC POLYHEDRA (DEPTH ACCENTS) ---
    const polyhedra = [];
    if (tier !== 'mobile') {
        const polySpecs = [
            { geo: trackGeo(new THREE.IcosahedronGeometry(0.68, 0)), pos: [-4.6, 1.9, -3.2], speed: 0.26 },
            { geo: trackGeo(new THREE.OctahedronGeometry(0.55, 0)), pos: [5.4, -1.4, -2.6], speed: -0.34 },
            { geo: trackGeo(new THREE.IcosahedronGeometry(0.48, 0)), pos: [0.4, -1.7, -3.0], speed: 0.3 },
        ];
        polySpecs.forEach((ps) => {
            const m = new THREE.Mesh(ps.geo, wireGoldMat);
            m.position.set(ps.pos[0], ps.pos[1], ps.pos[2]);
            worldGroup.add(m);
            polyhedra.push({ mesh: m, baseY: ps.pos[1], speed: ps.speed });
        });
    }

    // --- 5. FLOATING 3D CODE & TECH STACK PLAQUES ---
    const plaqueSpecsAll = [
        { label: '</>', sub: 'Frontend', accent: '#F7D060', pos: [-3.95, 1.48, -0.55], scale: 1.0, phase: 0.1 },
        { label: '{ }', sub: 'Clean Code', accent: '#DAA520', pos: [0.15, 1.92, -1.15], scale: 0.94, phase: 1.1 },
        { label: 'API', sub: 'REST / Auth', accent: '#F7D060', pos: [-2.45, -1.25, 0.42], scale: 0.92, phase: 2.2 },
        { label: 'DB', sub: 'SQL / Schema', accent: '#BD8C2D', pos: [4.95, -1.2, -0.68], scale: 0.9, phase: 3.1 },
        { label: 'React', sub: 'UI Engine', accent: '#61DAFB', pos: [0.35, -1.62, 0.88], scale: 0.88, phase: 0.7 },
        { label: 'Node.js', sub: 'Runtime', accent: '#68A063', pos: [5.2, 1.42, -1.12], scale: 0.88, phase: 1.8 },
        { label: '.NET', sub: 'Enterprise', accent: '#9B72F2', pos: [-4.95, -0.18, -1.35], scale: 0.86, phase: 2.8 },
        { label: 'Laravel', sub: 'PHP / MVC', accent: '#FF4B3E', pos: [4.7, 0.16, 0.58], scale: 0.84, phase: 3.9 },
        { label: 'PHP', sub: 'Backend', accent: '#8993BE', pos: [-1.05, 0.48, -2.05], scale: 0.82, phase: 4.7 },
    ];

    const plaqueLimit = tier === 'mobile' ? 4 : tier === 'tablet' ? 6 : plaqueSpecsAll.length;
    const activePlaques = [];
    const plaqueBezelShape = createRoundedRectShape(1.56, 0.88, 0.1);
    const plaqueBezelGeo = trackGeo(new THREE.ExtrudeGeometry(plaqueBezelShape, {
        depth: 0.065,
        bevelEnabled: true,
        bevelThickness: 0.022,
        bevelSize: 0.022,
        bevelSegments: 2,
    }));
    plaqueBezelGeo.center();
    const plaqueFaceGeo = trackGeo(new THREE.PlaneGeometry(1.46, 0.8));

    for (let i = 0; i < plaqueLimit; i++) {
        const spec = plaqueSpecsAll[i];
        const group = new THREE.Group();
        group.add(new THREE.Mesh(plaqueBezelGeo, brushedGoldMat));

        const faceTex = trackTex(createPlaqueTexture(spec.label, spec.sub, spec.accent, maxAnisotropy));
        const faceMat = trackMat(new THREE.MeshStandardMaterial({
            map: faceTex,
            roughness: 0.26,
            metalness: 0.18,
            emissive: 0x1c170b,
            emissiveIntensity: 0.36,
        }));
        const frontFace = new THREE.Mesh(plaqueFaceGeo, faceMat);
        frontFace.position.z = 0.058;
        group.add(frontFace);

        const backFace = new THREE.Mesh(plaqueFaceGeo, darkObsidianMat);
        backFace.position.z = -0.058;
        backFace.rotation.y = Math.PI;
        group.add(backFace);

        const py = tier === 'mobile' ? spec.pos[1] * 0.82 : spec.pos[1];
        group.position.set(spec.pos[0], py, spec.pos[2]);
        group.scale.setScalar(spec.scale * (tier === 'mobile' ? 0.84 : 1));
        worldGroup.add(group);

        activePlaques.push({
            group,
            baseX: spec.pos[0],
            baseY: py,
            baseZ: spec.pos[2],
            targetScale: spec.scale * (tier === 'mobile' ? 0.84 : 1),
            phase: spec.phase,
            delay: 0.075 * i,
        });
    }

    // --- 6. FLOATING 3D GEOMETRIC PARTICLES (InstancedMesh) ---
    const particleCount = tier === 'mobile' ? 22 : tier === 'tablet' ? 42 : 80;
    const particleGeo = trackGeo(new THREE.OctahedronGeometry(0.075, 0));
    const particleMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0xFFFFFF,
        metalness: 0.88,
        roughness: 0.2,
        emissive: 0xBD8C2D,
        emissiveIntensity: 0.38,
    }));
    const particleMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particleMesh.frustumCulled = false;

    const goldPalette = [0xF7D060, 0xDAA520, 0xBD8C2D];
    const particleData = [];
    for (let i = 0; i < particleCount; i++) {
        particleData.push({
            px: (Math.random() - 0.5) * 15.5,
            py: (Math.random() - 0.5) * 5.6,
            pz: (Math.random() - 0.5) * 7.5 - 1.0,
            sc: 0.5 + Math.random() * 1.25,
            speed: 0.35 + Math.random() * 0.7,
            phase: Math.random() * Math.PI * 2,
        });
        _color.setHex(goldPalette[i % goldPalette.length]);
        particleMesh.setColorAt(i, _color);
    }
    if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;
    worldGroup.add(particleMesh);

    // --- 7. GOLDEN STAR FIELD (THREE.Points, 220 points behind sculpture) ---
    const starCount = 220;
    const starPositions = new Float32Array(starCount * 3);
    const starSpeeds = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
        starPositions[i * 3] = (Math.random() - 0.5) * 16.0;       // x: -8 .. 8
        starPositions[i * 3 + 1] = -3.0 + Math.random() * 7.0;     // y: -3 .. 4
        starPositions[i * 3 + 2] = -6.0 - Math.random() * 8.0;     // z: -6 .. -14
        starSpeeds[i] = 0.75 + Math.random() * 0.55;
    }
    const starGeo = trackGeo(new THREE.BufferGeometry());
    const starPosAttr = new THREE.BufferAttribute(starPositions, 3);
    starGeo.setAttribute('position', starPosAttr);
    const starMat = trackMat(new THREE.PointsMaterial({
        color: 0xDAA520,
        size: 0.085,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
    }));
    const starField = new THREE.Points(starGeo, starMat);
    starField.frustumCulled = false;
    scene.add(starField);

    // --- 8. SWEEPING GOLDEN LASER BEAMS (3 thin planes via InstancedMesh) ---
    const laserCount = 3;
    const laserGeo = trackGeo(new THREE.PlaneGeometry(0.036, 6.4));
    const laserMat = trackMat(new THREE.MeshBasicMaterial({
        color: 0xF7D060,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
    }));
    const laserMesh = new THREE.InstancedMesh(laserGeo, laserMat, laserCount);
    laserMesh.frustumCulled = false;
    const laserBeams = [
        { x: -7.5, y: 0.25, z: -2.9, speed: 2.35, rotZ: 0.08, scaleY: 1.0 },
        { x: 2.5, y: 0.1, z: -4.4, speed: -1.75, rotZ: -0.06, scaleY: 1.15 },
        { x: -1.5, y: 0.4, z: -5.6, speed: 3.1, rotZ: 0.04, scaleY: 1.25 },
    ];
    scene.add(laserMesh);

    // --- 9. RISING GOLDEN SPARKS (THREE.Points, 120 points) & 3 DIAGONAL LIGHT STREAKS ---
    const sparkCount = 120;
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);
    const sparkSpeeds = new Float32Array(sparkCount);
    const sparkPhases = new Float32Array(sparkCount);
    _color.setHex(0xF7D060);
    const sparkBaseR = _color.r;
    const sparkBaseG = _color.g;
    const sparkBaseB = _color.b;
    const sparkMinY = -2.5;
    const sparkMaxY = 3.5;
    const sparkSpanY = sparkMaxY - sparkMinY;

    for (let i = 0; i < sparkCount; i++) {
        const sy = sparkMinY + Math.random() * sparkSpanY;
        sparkPositions[i * 3] = (Math.random() - 0.5) * 14.4;
        sparkPositions[i * 3 + 1] = sy;
        sparkPositions[i * 3 + 2] = -4.8 + Math.random() * 5.6;
        sparkSpeeds[i] = 0.55 + Math.random() * 1.15;
        sparkPhases[i] = Math.random() * Math.PI * 2;
        const life = (sy - sparkMinY) / sparkSpanY;
        const fade = Math.min(life * 5.0, 1.0) * Math.max(0.0, 1.0 - life * life);
        sparkColors[i * 3] = sparkBaseR * fade;
        sparkColors[i * 3 + 1] = sparkBaseG * fade;
        sparkColors[i * 3 + 2] = sparkBaseB * fade;
    }
    const sparkGeo = trackGeo(new THREE.BufferGeometry());
    const sparkPosAttr = new THREE.BufferAttribute(sparkPositions, 3);
    const sparkColAttr = new THREE.BufferAttribute(sparkColors, 3);
    sparkGeo.setAttribute('position', sparkPosAttr);
    sparkGeo.setAttribute('color', sparkColAttr);
    const sparkMat = trackMat(new THREE.PointsMaterial({
        color: 0xFFFFFF,
        vertexColors: true,
        size: 0.068,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    }));
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    sparkPoints.frustumCulled = false;
    scene.add(sparkPoints);

    const streakCount = 3;
    const streakGeo = trackGeo(new THREE.PlaneGeometry(3.4, 0.026));
    const streakMat = trackMat(new THREE.MeshBasicMaterial({
        color: 0xF7D060,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
    }));
    const streakMesh = new THREE.InstancedMesh(streakGeo, streakMat, streakCount);
    streakMesh.frustumCulled = false;
    const lightStreaks = [
        { progress: 0.1, speed: 0.065, startX: -9.5, startY: -2.4, dx: 19.0, dy: 6.2, z: -3.5, rotZ: Math.atan2(6.2, 19.0), scaleX: 1.0 },
        { progress: 0.48, speed: 0.082, startX: -9.5, startY: -1.2, dx: 19.0, dy: 5.4, z: -5.1, rotZ: Math.atan2(5.4, 19.0), scaleX: 1.2 },
        { progress: 0.82, speed: 0.052, startX: -9.5, startY: -3.0, dx: 19.0, dy: 7.0, z: -6.4, rotZ: Math.atan2(7.0, 19.0), scaleX: 0.9 },
    ];
    scene.add(streakMesh);

    if (!isSoftwareGl) {
        renderer.compile(scene, camera);
    }

    // --- INTERACTION, LAYER FOCUS, ENTRANCE & RENDER LOOP ---
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    let entranceElapsed = prefersReducedMotion ? 5.0 : 0;
    let isRunning = false;
    let isDisposed = false;
    let frameId = 0;
    let lastTime = performance.now();

    function syncRtlLayout() {
        const isRtl = document.documentElement.dir === 'rtl';
        coreGroup.position.x = tier === 'mobile' ? 0 : (isRtl ? -2.35 : 2.55);
        activePlaques.forEach((p) => {
            p.resolvedX = tier === 'mobile' ? p.baseX * 0.56 : (isRtl ? -p.baseX * 0.92 : p.baseX);
        });
    }
    syncRtlLayout();

    function handleResize() {
        if (isDisposed) return;
        const rect = containerEl.getBoundingClientRect();
        const w = Math.max(Math.floor(rect.width), 280);
        const h = Math.max(Math.floor(rect.height), 220);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        syncRtlLayout();
        if (prefersReducedMotion) {
            updateScene(0, 5.0);
            renderer.render(scene, camera);
        }
    }

    const resizeObserver = typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => handleResize())
        : null;
    if (resizeObserver) resizeObserver.observe(containerEl);
    window.addEventListener('resize', handleResize, { passive: true });

    const heroStage = containerEl.closest('.services-hero-stage') || containerEl;
    function onPointerMove(e) {
        if (prefersReducedMotion || tier === 'mobile') return;
        const rect = heroStage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerTargetX = THREE.MathUtils.clamp(nx, -1, 1);
        pointerTargetY = THREE.MathUtils.clamp(ny, -1, 1);
    }

    function onPointerLeave() {
        pointerTargetX = 0;
        pointerTargetY = 0;
    }

    heroStage.addEventListener('pointermove', onPointerMove, { passive: true });
    heroStage.addEventListener('pointerleave', onPointerLeave, { passive: true });

    function updateScene(delta, totalTime) {
        const dt = Math.min(delta, 0.05);
        entranceElapsed += dt;

        const dampLambda = 4.4;
        pointerX = THREE.MathUtils.damp(pointerX, pointerTargetX, dampLambda, dt);
        pointerY = THREE.MathUtils.damp(pointerY, pointerTargetY, dampLambda, dt);

        const preset = layerPresets[activeLayer] || layerPresets.overview;
        const introProgress = prefersReducedMotion ? 1 : THREE.MathUtils.clamp(entranceElapsed / 1.15, 0, 1);
        const easedIntro = 1 - Math.pow(1 - introProgress, 3);

        // Smooth camera swoop + layer focus + mouse parallax
        const desiredCamX = pointerX * 0.85;
        const desiredCamY = THREE.MathUtils.lerp(3.4, preset.camY, easedIntro) - pointerY * 0.48;
        const desiredCamZ = THREE.MathUtils.lerp(14.4, preset.camZ, easedIntro);

        camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredCamX, 5.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCamY, 5.2, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCamZ, 5.2, dt);
        currentLookY = THREE.MathUtils.damp(currentLookY, preset.lookY, 5.0, dt);
        camLookTarget.set(0, currentLookY, 0);
        camera.lookAt(camLookTarget);

        // Smooth exploded-tier separation when focusing a specific architecture tier
        currentExplode = THREE.MathUtils.damp(currentExplode, preset.explode, 4.8, dt);
        uiGroup.position.y = uiBaseY + currentExplode * 0.65;
        apiGroup.position.y = apiBaseY;
        dbGroup.position.y = dbBaseY - currentExplode * 0.55;

        // Central Full-Stack Sculpture motion
        const coreRise = THREE.MathUtils.lerp(-1.55, coreBaseY, easedIntro);
        coreGroup.position.y = coreRise + Math.sin(totalTime * 1.15) * 0.1;
        coreGroup.rotation.y = totalTime * 0.55 + pointerX * 0.34 + (1 - easedIntro) * 1.05;
        coreGroup.rotation.x = pointerY * 0.12;

        orbitRingA.rotation.z = totalTime * 1.15;
        orbitRingB.rotation.z = -totalTime * 0.90;
        orbitRingC.rotation.x = 0.55 + totalTime * 0.72;
        apiGroup.rotation.y = -totalTime * 0.95;

        // Flowing golden data packets along 3D spline routes
        for (let c = 0; c < dataStreamCurves.length; c++) {
            const curve = dataStreamCurves[c];
            for (let k = 0; k < 3; k++) {
                const idx = c * 3 + k;
                const u = (totalTime * 0.45 + k * 0.333 + c * 0.19) % 1;
                curve.getPointAt(u, _pt);
                _dummy.position.copy(_pt);
                _dummy.scale.setScalar((0.75 + Math.sin(u * Math.PI) * 0.55) * easedIntro);
                _dummy.rotation.set(0, 0, 0);
                _dummy.updateMatrix();
                packetMesh.setMatrixAt(idx, _dummy.matrix);
            }
        }
        packetMesh.instanceMatrix.needsUpdate = true;

        // Floating wireframe polyhedra
        for (let i = 0; i < polyhedra.length; i++) {
            const p = polyhedra[i];
            p.mesh.rotation.x = totalTime * p.speed;
            p.mesh.rotation.y = totalTime * p.speed * 1.3;
            p.mesh.position.y = p.baseY + Math.sin(totalTime * 0.8 + i) * 0.22;
        }

        // Staggered 3D plaques
        for (let i = 0; i < activePlaques.length; i++) {
            const p = activePlaques[i];
            const localT = prefersReducedMotion
                ? 1
                : THREE.MathUtils.clamp((entranceElapsed - p.delay) / 0.85, 0, 1);
            const easedP = 1 - Math.pow(1 - localT, 3);

            const floatY = Math.sin(totalTime * 1.9 + p.phase) * 0.22;
            const depthShift = (1 - easedP) * -2.4;
            const px = (p.resolvedX ?? p.baseX) + pointerX * (0.3 + (i % 3) * 0.12);
            const py = p.baseY + floatY - (1 - easedP) * 0.75 - pointerY * 0.2;
            const pz = p.baseZ + depthShift;

            p.group.position.set(px, py, pz);
            p.group.scale.setScalar(Math.max(0.001, p.targetScale * easedP));
            p.group.rotation.y = Math.sin(totalTime * 0.75 + p.phase) * 0.18 + pointerX * 0.2;
            p.group.rotation.x = Math.cos(totalTime * 0.65 + p.phase) * 0.09 - pointerY * 0.14;
        }

        // Instanced golden particles
        for (let i = 0; i < particleCount; i++) {
            const d = particleData[i];
            const yOff = Math.sin(totalTime * d.speed + d.phase) * 0.55;
            const xOff = Math.cos(totalTime * d.speed * 0.7 + d.phase) * 0.42;
            _dummy.position.set(d.px + xOff, d.py + yOff, d.pz);
            _dummy.rotation.set(totalTime * d.speed * 0.7, totalTime * d.speed * 0.9, 0);
            _dummy.scale.setScalar(d.sc * easedIntro);
            _dummy.updateMatrix();
            particleMesh.setMatrixAt(i, _dummy.matrix);
        }
        particleMesh.instanceMatrix.needsUpdate = true;

        // 1) Golden star field slow downward drift with wrap-around
        for (let i = 0; i < starCount; i++) {
            const yi = i * 3 + 1;
            let sy = starPositions[yi] - dt * 0.35 * starSpeeds[i];
            if (sy < -3.0) sy += 7.0;
            starPositions[yi] = sy;
        }
        starPosAttr.needsUpdate = true;

        // 2) Sweeping golden laser beams across horizontal bounds
        for (let i = 0; i < laserCount; i++) {
            const b = laserBeams[i];
            b.x += dt * b.speed;
            if (b.x > 8.5) b.x = -8.5;
            else if (b.x < -8.5) b.x = 8.5;
            _dummy.position.set(b.x, b.y, b.z);
            _dummy.rotation.set(0, 0, b.rotZ);
            _dummy.scale.set(1, b.scaleY, 1);
            _dummy.updateMatrix();
            laserMesh.setMatrixAt(i, _dummy.matrix);
        }
        laserMesh.instanceMatrix.needsUpdate = true;

        // 3) Rising golden sparks that fade near the top and cycle
        for (let i = 0; i < sparkCount; i++) {
            const xi = i * 3;
            const yi = xi + 1;
            let sy = sparkPositions[yi] + dt * sparkSpeeds[i];
            let sx = sparkPositions[xi] + Math.sin(totalTime * 1.3 + sparkPhases[i]) * 0.08 * dt;
            if (sy > sparkMaxY) {
                sy = sparkMinY;
                sx = (Math.random() - 0.5) * 14.4;
            }
            sparkPositions[xi] = sx;
            sparkPositions[yi] = sy;
            const life = (sy - sparkMinY) / sparkSpanY;
            const fade = Math.min(life * 5.0, 1.0) * Math.max(0.0, 1.0 - life * life);
            sparkColors[xi] = sparkBaseR * fade;
            sparkColors[yi] = sparkBaseG * fade;
            sparkColors[xi + 2] = sparkBaseB * fade;
        }
        sparkPosAttr.needsUpdate = true;
        sparkColAttr.needsUpdate = true;

        // 4) Diagonal golden light streaks sliding across the scene
        for (let i = 0; i < streakCount; i++) {
            const s = lightStreaks[i];
            s.progress = (s.progress + dt * s.speed) % 1.0;
            const px = s.startX + s.dx * s.progress;
            const py = s.startY + s.dy * s.progress;
            _dummy.position.set(px, py, s.z);
            _dummy.rotation.set(0, 0, s.rotZ);
            _dummy.scale.set(s.scaleX, 1, 1);
            _dummy.updateMatrix();
            streakMesh.setMatrixAt(i, _dummy.matrix);
        }
        streakMesh.instanceMatrix.needsUpdate = true;
    }

    function afterDraw(cb) {
        const gl = renderer.getContext();
        if (gl && typeof gl.fenceSync === 'function') {
            const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
            gl.flush();
            const poll = () => {
                if (!isRunning || isDisposed) {
                    if (sync) gl.deleteSync(sync);
                    return;
                }
                const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
                if (status === gl.UNSIGNALED) {
                    frameId = window.setTimeout(poll, 5);
                } else {
                    if (sync) gl.deleteSync(sync);
                    frameId = window.setTimeout(cb, 80);
                }
            };
            frameId = window.setTimeout(poll, 5);
        } else {
            frameId = window.setTimeout(cb, 80);
        }
    }

    function tick() {
        if (!isRunning || isDisposed) return;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        updateScene(delta, now * 0.001);
        renderer.render(scene, camera);

        if (isSoftwareGl) {
            afterDraw(tick);
        } else {
            frameId = requestAnimationFrame(tick);
        }
    }

    function start() {
        if (isDisposed) return;
        syncRtlLayout();
        handleResize();

        if (prefersReducedMotion) {
            updateScene(0, 5.0);
            renderer.render(scene, camera);
            return;
        }
        if (isRunning) return;
        isRunning = true;
        lastTime = performance.now();
        tick();
    }

    function pause() {
        isRunning = false;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
    }

    function triggerEntrance() {
        if (isDisposed) return;
        syncRtlLayout();
        start();
    }

    function focusLayer(layerName) {
        if (!layerPresets[layerName]) return;
        activeLayer = layerName;
        if (prefersReducedMotion) {
            updateScene(0, 5.0);
            renderer.render(scene, camera);
        }
    }

    function onVisibilityChange() {
        if (document.hidden) {
            pause();
        } else {
            const servicesEl = document.getElementById('services');
            if (servicesEl && servicesEl.classList.contains('active')) {
                start();
            }
        }
    }
    document.addEventListener('visibilitychange', onVisibilityChange);

    function dispose() {
        isDisposed = true;
        pause();
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('resize', handleResize);
        heroStage.removeEventListener('pointermove', onPointerMove);
        heroStage.removeEventListener('pointerleave', onPointerLeave);
        if (resizeObserver) resizeObserver.disconnect();

        geometriesToDispose.forEach((g) => g.dispose());
        materialsToDispose.forEach((m) => m.dispose());
        texturesToDispose.forEach((t) => t.dispose());
        envRT.dispose();
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
    }

    updateScene(0, 5.0);
    renderer.render(scene, camera);

    return {
        start,
        pause,
        triggerEntrance,
        focusLayer,
        syncRtlLayout,
        dispose,
    };
}
