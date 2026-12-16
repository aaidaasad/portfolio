import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

let manifestCache = null;

async function loadManifest() {
  if (manifestCache) return manifestCache;
  const base = process.env.PUBLIC_URL || '';
  const res = await fetch(`${base}/models/soj/manifest.json`);
  if (!res.ok) throw new Error('Could not load 3D model manifest');
  manifestCache = await res.json();
  return manifestCache;
}

export function GlbViewer({ modelId, models, title }) {
  const list = useMemo(
    () => (models && models.length ? models : [{ id: modelId, label: title }]),
    [modelId, models, title]
  );
  const firstId = list[0]?.id;
  const [selectedId, setSelectedId] = useState(firstId);
  const [textured, setTextured] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [status, setStatus] = useState('loading');

  const mountRef = useRef(null);
  const controlsRef = useRef(null);
  const camRef = useRef(null);
  const rootRef = useRef(null);
  const texturedRef = useRef(textured);
  const autoRotateRef = useRef(autoRotate);
  const initialCamRef = useRef({ pos: new THREE.Vector3(2.2, 1.4, 2.5), target: new THREE.Vector3() });

  useEffect(() => {
    setSelectedId(firstId);
  }, [firstId]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    texturedRef.current = textured;
    const root = rootRef.current;
    if (!root) return;
    root.traverse((o) => {
      if (!o.isMesh || !o.userData.texturedMat || !o.userData.clayMat) return;
      o.material = textured ? o.userData.texturedMat : o.userData.clayMat;
    });
  }, [textured]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !selectedId) return undefined;

    let cancelled = false;
    let raf = 0;
    const base = process.env.PUBLIC_URL || '';

    const scene = new THREE.Scene();
    const w = container.clientWidth || 720;
    const h = container.clientHeight || 460;

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.05, 500);
    camRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.6;
    controlsRef.current = controls;

    scene.add(new THREE.AmbientLight(0xfff5ec, 0.95));
    scene.add(new THREE.HemisphereLight(0xfffaf3, 0x5c3a40, 0.85));
    const keyLight = new THREE.DirectionalLight(0xfff6eb, 1.65);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xeae2f2, 0.65);
    fillLight.position.set(-5, 3, -5);
    scene.add(fillLight);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      if (!nw || !nh) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    const texLoader = new THREE.TextureLoader();
    const texCache = new Map();
    const getTex = (file, isColor) => {
      if (!file) return null;
      const key = `${file}:${isColor ? 1 : 0}`;
      if (texCache.has(key)) return texCache.get(key);
      const t = texLoader.load(`${base}/models/soj/tex/${file}`);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      texCache.set(key, t);
      return t;
    };

    const animate = () => {
      if (cancelled) return;
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    setStatus('loading');
    loadManifest()
      .then((manifest) => {
        if (cancelled) return;
        const entry = manifest[selectedId];
        if (!entry) throw new Error('Model not found');

        const loader = new GLTFLoader();
        loader.load(
          `${base}/models/soj/${entry.glb}`,
          (gltf) => {
            if (cancelled) return;
            const grp = gltf.scene;
            const matDefs = entry.materials || {};

            grp.traverse((o) => {
              if (!o.isMesh) return;
              const rawName = o.material?.name || 'default';
              const def = matDefs[rawName] || {};

              const baseColor = def.color
                ? new THREE.Color(def.color[0], def.color[1], def.color[2])
                : new THREE.Color(0xc8bfb5);

              const map = getTex(def.map, true);
              const normalMap = getTex(def.normalMap, false);
              const metalnessMap = getTex(def.metalnessMap, false);
              const aoMap = getTex(def.aoMap, false);

              const isLight = selectedId === 'lightbulb' || selectedId === 'ceiling-light';
              const isGlow = isLight && (rawName === 'light' || rawName === 'lambert2');

              const texMat = new THREE.MeshStandardMaterial({
                color: map ? new THREE.Color(0xffffff) : baseColor,
                map,
                normalMap,
                metalnessMap,
                aoMap,
                roughness: metalnessMap ? 0.55 : 0.72,
                metalness: metalnessMap ? 0.65 : 0.08,
                emissive: isGlow ? new THREE.Color(0xffe7a8) : new THREE.Color(0x000000),
                emissiveIntensity: isGlow ? 0.65 : 0,
                side: THREE.DoubleSide,
              });

              const clayMat = new THREE.MeshStandardMaterial({
                color: new THREE.Color(0xddd4ca),
                roughness: 0.78,
                metalness: 0.04,
                side: THREE.DoubleSide,
              });

              o.userData.texturedMat = texMat;
              o.userData.clayMat = clayMat;
              o.material = texturedRef.current ? texMat : clayMat;
            });

            const box = new THREE.Box3().setFromObject(grp);
            const size = new THREE.Vector3();
            const center = new THREE.Vector3();
            box.getSize(size);
            box.getCenter(center);

            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const scale = 2.2 / maxDim;
            grp.scale.setScalar(scale);
            grp.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

            rootRef.current = grp;
            scene.add(grp);

            const initPos = new THREE.Vector3(2.2, 1.4, 2.5);
            const initTarget = new THREE.Vector3(0, 0, 0);
            initialCamRef.current = { pos: initPos.clone(), target: initTarget.clone() };
            camera.position.copy(initPos);
            controls.target.copy(initTarget);
            controls.update();
            setStatus('ready');
          },
          undefined,
          () => {
            if (!cancelled) setStatus('error');
          }
        );
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      texCache.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [selectedId]);

  const resetView = () => {
    const cam = camRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.copy(initialCamRef.current.pos);
    ctrl.target.copy(initialCamRef.current.target);
    ctrl.update();
  };

  const activeItem = list.find((item) => item.id === selectedId) || list[0];

  return (
    <div className="stl-box" aria-label={`Interactive 3D model of ${activeItem.label || title}`}>
      <div className="stl-box__head">
        <div>
          <span className="eyebrow">Interactive 3D Maya Model</span>
          <h3>{list.length > 1 ? activeItem.label : 'Inspect the geometry in 3D'}</h3>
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

      {list.length > 1 && (
        <div className="glb-switcher" role="tablist" aria-label="Select 3D model">
          {list.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`pill ${selectedId === item.id ? 'is-on' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div className="stl-stage">
        <div ref={mountRef} className="glb-canvas" aria-label={`Interactive 3D model of ${activeItem.label}`} />
        {status === 'loading' && <div className="stl-stage__status">Loading 3D mesh…</div>}
        {status === 'error' && <div className="stl-stage__status">Could not load 3D mesh.</div>}
        <p className="stl-stage__hint">Drag to rotate · Scroll to zoom</p>
      </div>
    </div>
  );
}
