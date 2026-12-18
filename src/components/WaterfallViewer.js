import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const PARTICLE_VERT = `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aRot;
  varying float vAlpha;
  varying float vRot;
  uniform float uPixelRatio;
  uniform float uScale;
  void main() {
    vAlpha = aAlpha;
    vRot = aRot;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * uScale / max(1.0, -mvPos.z), 4.0, 220.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLE_FRAG = `
  uniform sampler2D uMap;
  varying float vAlpha;
  varying float vRot;
  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float c = cos(vRot);
    float s = sin(vRot);
    vec2 ruv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c) + vec2(0.5);
    if (ruv.x < 0.0 || ruv.x > 1.0 || ruv.y < 0.0 || ruv.y > 1.0) discard;
    vec4 tex = texture2D(uMap, ruv);
    float a = tex.a * vAlpha;
    if (a < 0.01) discard;
    vec3 brightFoam = mix(tex.rgb, vec3(0.86, 0.94, 0.98), 0.55);
    gl_FragColor = vec4(brightFoam, a);
  }
`;

export function WaterfallViewer({ title }) {
  const [textured, setTextured] = useState(true);
  const [flowing, setFlowing] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [status, setStatus] = useState('loading');
  const [rockCount, setRockCount] = useState(93);

  const mountRef = useRef(null);
  const controlsRef = useRef(null);
  const camRef = useRef(null);
  const texturedRef = useRef(textured);
  const flowingRef = useRef(flowing);
  const autoRotateRef = useRef(autoRotate);
  const meshSwapsRef = useRef([]);
  const initialCamRef = useRef({
    pos: new THREE.Vector3(138, 92, -72),
    target: new THREE.Vector3(8, 5, -2),
  });

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    flowingRef.current = flowing;
  }, [flowing]);

  useEffect(() => {
    texturedRef.current = textured;
    meshSwapsRef.current.forEach(({ mesh, texturedMat, clayMat }) => {
      mesh.material = textured ? texturedMat : clayMat;
      mesh.material.needsUpdate = true;
    });
  }, [textured]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let cancelled = false;
    let raf = 0;
    const base = process.env.PUBLIC_URL || '';

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x1b232b, 0.0022);

    const w = container.clientWidth || 720;
    const h = container.clientHeight || 480;
    const camera = new THREE.PerspectiveCamera(44, w / h, 0.5, 600);
    camera.position.copy(initialCamRef.current.pos);
    camRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(initialCamRef.current.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.7;
    controls.minDistance = 24;
    controls.maxDistance = 260;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.update();
    controlsRef.current = controls;

    scene.add(new THREE.AmbientLight(0xd9e4ee, 0.95));
    scene.add(new THREE.HemisphereLight(0xdce8f4, 0x2c241d, 0.95));
    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.0);
    keyLight.position.set(60, 95, 70);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x8bb8d8, 0.85);
    rimLight.position.set(-70, 45, -60);
    scene.add(rimLight);

    const texLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();

    Promise.all([
      fetch(`${base}/models/echoes/waterfall-scene.json`).then((r) => {
        if (!r.ok) throw new Error('Missing scene json');
        return r.json();
      }),
      new Promise((resolve, reject) => {
        gltfLoader.load(`${base}/models/echoes/rocks.glb`, resolve, undefined, reject);
      }),
      new Promise((resolve) => {
        gltfLoader.load(`${base}/models/echoes/vegetation.glb`, resolve, undefined, () => resolve(null));
      }),
    ])
      .then(([layout, gltf, vegGltf]) => {
        if (cancelled) return;
        setRockCount(layout.rockCount || layout.rocks.length);

        const loadColorTex = (file) => {
          const t = texLoader.load(`${base}/models/echoes/tex/${file}`);
          t.colorSpace = THREE.SRGBColorSpace;
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          return t;
        };
        const loadDataTex = (file) => {
          const t = texLoader.load(`${base}/models/echoes/tex/${file}`);
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          return t;
        };

        const texturedMat = new THREE.MeshStandardMaterial({
          map: loadColorTex('rock_albedo.jpg'),
          normalMap: loadDataTex('rock_normal.jpg'),
          normalScale: new THREE.Vector2(0.75, 0.75),
          roughness: 0.88,
          metalness: 0.04,
          color: 0xffffff,
        });
        const clayMat = new THREE.MeshStandardMaterial({
          color: 0xd9cfc6,
          roughness: 0.82,
          metalness: 0.04,
        });

        const swapList = [];
        const addInstanced = (geom, items, tMat, cMat) => {
          if (!geom || !items.length) return;
          const activeMat = texturedRef.current ? tMat : cMat;
          const im = new THREE.InstancedMesh(geom, activeMat, items.length);
          const dummyMat = new THREE.Matrix4();
          const pos = new THREE.Vector3();
          const quat = new THREE.Quaternion();
          const scl = new THREE.Vector3();
          items.forEach((r, idx) => {
            pos.set(r.pos[0], r.pos[1], r.pos[2]);
            quat.set(r.rot[0], r.rot[1], r.rot[2], r.rot[3]).normalize();
            scl.set(r.scale[0], r.scale[1], r.scale[2]);
            dummyMat.compose(pos, quat, scl);
            im.setMatrixAt(idx, dummyMat);
          });
          im.instanceMatrix.needsUpdate = true;
          scene.add(im);
          swapList.push({ mesh: im, texturedMat: tMat, clayMat: cMat });
        };

        // Extract rock_set_01 & rock_set_03 geometries from GLB
        const geomByType = {};
        gltf.scene.traverse((c) => {
          if (c.isMesh && (c.name === 'rock_set_01' || c.name === 'rock_set_03')) {
            geomByType[c.name] = c.geometry;
          }
        });

        const grouped = { rock_set_01: [], rock_set_03: [] };
        layout.rocks.forEach((r) => {
          if (grouped[r.type]) grouped[r.type].push(r);
        });
        Object.entries(grouped).forEach(([type, list]) => addInstanced(geomByType[type], list, texturedMat, clayMat));

        // Optional vegetation (bushes & cliffside trees) from Unity scene
        const extraMats = [];
        if (vegGltf && Array.isArray(layout.vegetation) && layout.vegetation.length) {
          const vegGeom = {};
          vegGltf.scene.traverse((c) => {
            if (c.isMesh) vegGeom[c.name] = c.geometry;
          });

          const bushes = layout.vegetation.filter((v) => v.type === 'bush_04');
          const trees = layout.vegetation.filter((v) => v.type === 'tree_01');

          const bushMat = new THREE.MeshStandardMaterial({
            map: loadColorTex('bush04_albedo.png'),
            normalMap: loadDataTex('bush04_normal.jpg'),
            normalScale: new THREE.Vector2(0.55, 0.55),
            alphaTest: 0.35,
            side: THREE.DoubleSide,
            roughness: 0.84,
            metalness: 0.02,
          });
          const bushClay = new THREE.MeshStandardMaterial({
            map: bushMat.map,
            alphaTest: 0.35,
            side: THREE.DoubleSide,
            color: 0xc5cbb8,
            roughness: 0.84,
          });

          const barkMat = new THREE.MeshStandardMaterial({
            map: loadColorTex('bark_albedo.jpg'),
            normalMap: loadDataTex('bark_normal.jpg'),
            normalScale: new THREE.Vector2(0.7, 0.7),
            roughness: 0.9,
            metalness: 0.02,
          });
          const barkClay = new THREE.MeshStandardMaterial({
            color: 0xbcb2a6,
            roughness: 0.86,
          });

          const leafMat = new THREE.MeshStandardMaterial({
            map: loadColorTex('leaf_albedo.png'),
            normalMap: loadDataTex('leaf_normal.jpg'),
            normalScale: new THREE.Vector2(0.45, 0.45),
            alphaTest: 0.35,
            side: THREE.DoubleSide,
            roughness: 0.78,
            metalness: 0.02,
          });
          const leafClay = new THREE.MeshStandardMaterial({
            map: leafMat.map,
            alphaTest: 0.35,
            side: THREE.DoubleSide,
            color: 0xc8cebc,
            roughness: 0.82,
          });

          extraMats.push(bushMat, bushClay, barkMat, barkClay, leafMat, leafClay);
          addInstanced(vegGeom.bush_04, bushes, bushMat, bushClay);
          addInstanced(vegGeom.tree_01_bark, trees, barkMat, barkClay);
          addInstanced(vegGeom.tree_01_leaves, trees, leafMat, leafClay);
        }

        meshSwapsRef.current = swapList;

        // Waterbase cylindrical pool matching Forest.unity transform & tint
        const wb = layout.waterbase;
        const poolGeo = new THREE.CylinderGeometry(0.5 * wb.scale[0], 0.5 * wb.scale[2], 2.0 * wb.scale[1], 48);
        const poolMat = new THREE.MeshPhysicalMaterial({
          color: wb.color || '#89aebd',
          roughness: 0.18,
          metalness: 0.05,
          transparent: true,
          opacity: 0.84,
          clearcoat: 0.85,
          clearcoatRoughness: 0.15,
        });
        const poolMesh = new THREE.Mesh(poolGeo, poolMat);
        poolMesh.position.set(wb.pos[0], wb.pos[1], wb.pos[2]);
        scene.add(poolMesh);

        // WF water live particle system matching Forest.unity ParticleSystem 551496405
        const em = layout.emitter;
        const count = em.maxParticles || 240;
        const positions = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        const alphas = new Float32Array(count);
        const rots = new Float32Array(count);

        const particles = Array.from({ length: count }, (_, idx) => ({
          age: (idx / count) * em.lifetime,
          x: 0,
          y: 0,
          z: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          baseSize: 18,
          rot: Math.random() * Math.PI * 2,
          rotSpd: (Math.random() - 0.5) * 1.4,
          bounced: false,
        }));

        const respawn = (p, startAge = 0) => {
          const angle = Math.random() * Math.PI * 2;
          const rad = Math.sqrt(Math.random()) * em.radius;
          p.x = em.pos[0];
          p.y = em.pos[1] + Math.sin(angle) * rad * 0.45;
          p.z = em.pos[2] + Math.cos(angle) * rad;
          const spd = em.speedMin + Math.random() * (em.speedMax - em.speedMin);
          p.vx = em.dir[0] * spd + (Math.random() - 0.5) * 2.2;
          p.vy = (Math.random() - 0.5) * 1.4;
          p.vz = em.dir[2] * spd + (Math.random() - 0.5) * 2.4;
          p.baseSize = em.sizeMin + Math.random() * (em.sizeMax - em.sizeMin);
          p.rot = Math.random() * Math.PI * 2;
          p.age = startAge;
          p.bounced = false;
        };

        const stepParticle = (p, dt) => {
          p.age += dt;
          if (p.age >= em.lifetime) {
            respawn(p, p.age % em.lifetime);
          }
          p.vy -= em.gravity * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.z += p.vz * dt;
          p.rot += p.rotSpd * dt;

          // Pool collision & splash bounce matching CollisionModule dampen 0.1
          if (p.y <= em.poolSurfaceY + 1.2) {
            p.y = em.poolSurfaceY + 1.2;
            if (!p.bounced) {
              p.vy = Math.abs(p.vy) * 0.22 + 1.8;
              p.vx *= 0.45;
              p.vz += (Math.random() - 0.5) * 6.5;
              p.bounced = true;
            } else {
              p.vy *= 0.8;
            }
          }
        };

        particles.forEach((p, idx) => {
          respawn(p, 0);
          const steps = Math.floor(((idx % 60) / 60) * 130);
          for (let s = 0; s < steps; s += 1) stepParticle(p, 0.02);
        });

        const pGeom = new THREE.BufferGeometry();
        pGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        pGeom.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
        pGeom.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
        pGeom.setAttribute('aRot', new THREE.BufferAttribute(rots, 1));

        const spriteTex = texLoader.load(`${base}/models/echoes/waterfall-particle.png`);
        spriteTex.colorSpace = THREE.SRGBColorSpace;
        const pMat = new THREE.ShaderMaterial({
          vertexShader: PARTICLE_VERT,
          fragmentShader: PARTICLE_FRAG,
          uniforms: {
            uMap: { value: spriteTex },
            uPixelRatio: { value: dpr },
            uScale: { value: 360.0 },
          },
          transparent: true,
          depthWrite: false,
        });
        const points = new THREE.Points(pGeom, pMat);
        points.frustumCulled = false;
        scene.add(points);

        setStatus('ready');

        let lastTime = performance.now();
        const animate = (now) => {
          raf = requestAnimationFrame(animate);
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;

          if (flowingRef.current) {
            for (let i = 0; i < count; i += 1) {
              const p = particles[i];
              stepParticle(p, dt);
              const t = p.age / em.lifetime;
              const fadeIn = Math.min(1, t / 0.14);
              const fadeOut = Math.max(0, 1 - Math.max(0, t - 0.58) / 0.42);
              positions[i * 3] = p.x;
              positions[i * 3 + 1] = p.y;
              positions[i * 3 + 2] = p.z;
              sizes[i] = p.baseSize * (0.65 + 0.55 * t);
              alphas[i] = 0.72 * fadeIn * fadeOut;
              rots[i] = p.rot;
            }
            pGeom.attributes.position.needsUpdate = true;
            pGeom.attributes.aSize.needsUpdate = true;
            pGeom.attributes.aAlpha.needsUpdate = true;
            pGeom.attributes.aRot.needsUpdate = true;
          }

          controls.update();
          renderer.render(scene, camera);
        };
        raf = requestAnimationFrame(animate);

        const onResize = () => {
          const nw = container.clientWidth || w;
          const nh = container.clientHeight || h;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        };
        window.addEventListener('resize', onResize);

        return () => {
          window.removeEventListener('resize', onResize);
          pGeom.dispose();
          pMat.dispose();
          poolGeo.dispose();
          poolMat.dispose();
          texturedMat.dispose();
          clayMat.dispose();
          extraMats.forEach((m) => m.dispose());
        };
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  const resetView = () => {
    const cam = camRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.copy(initialCamRef.current.pos);
    ctrl.target.copy(initialCamRef.current.target);
    ctrl.update();
  };

  return (
    <div className="stl-box" aria-label={`Interactive Level 1 waterfall 3D scene for ${title}`}>
      <div className="stl-box__head">
        <div>
          <span className="eyebrow">Interactive scene</span>
          <h3>Waterfall Cascade ({rockCount} Rocks &amp; Particles)</h3>
        </div>
        <div className="stl-box__actions">
          <button
            type="button"
            className={`pill ${textured ? 'is-on' : ''}`}
            onClick={() => setTextured((t) => !t)}
          >
            {textured ? 'Textures: On' : 'Textures: Off'}
          </button>
          <button
            type="button"
            className={`pill ${flowing ? 'is-on' : ''}`}
            onClick={() => setFlowing((f) => !f)}
          >
            {flowing ? 'Particles: Flowing' : 'Particles: Paused'}
          </button>
          <button
            type="button"
            className={`pill ${autoRotate ? 'is-on' : ''}`}
            onClick={() => setAutoRotate((a) => !a)}
          >
            {autoRotate ? 'Auto rotate' : 'Paused'}
          </button>
          <button type="button" className="pill" onClick={resetView}>
            Reset view
          </button>
        </div>
      </div>

      <div className="stl-stage stl-stage--twilight">
        <div ref={mountRef} className="glb-canvas" aria-label={`Interactive waterfall model for ${title}`} />
        {status === 'loading' && <div className="stl-stage__status">Loading Level 1 waterfall…</div>}
        {status === 'error' && <div className="stl-stage__status">Could not load waterfall scene.</div>}
        <p className="stl-stage__hint stl-stage__hint--light">Drag to rotate · Scroll to zoom</p>
      </div>
    </div>
  );
}
