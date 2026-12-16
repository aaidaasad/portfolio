import { useEffect, useRef, useState } from 'react';

function parseSTL(buffer) {
  const view = new DataView(buffer);
  const text = new TextDecoder().decode(buffer.slice(0, 80));
  const isBinary =
    !text.trimStart().startsWith('solid') ||
    (buffer.byteLength >= 84 && 84 + view.getUint32(80, true) * 50 === buffer.byteLength);

  if (isBinary) {
    const count = view.getUint32(80, true);
    const positions = new Float32Array(count * 9);
    for (let i = 0; i < count; i++) {
      const off = 84 + i * 50 + 12;
      const base = i * 9;
      for (let k = 0; k < 9; k++) {
        positions[base + k] = view.getFloat32(off + k * 4, true);
      }
    }
    return positions;
  }

  const body = new TextDecoder().decode(buffer);
  const verts = [];
  const re = /vertex\s+([-+]?\d*\.?\d+(?:[eE][-+]?\d+)?)\s+([-+]?\d*\.?\d+(?:[eE][-+]?\d+)?)\s+([-+]?\d*\.?\d+(?:[eE][-+]?\d+)?)/g;
  let m;
  while ((m = re.exec(body)) !== null) {
    verts.push(parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]));
  }
  return new Float32Array(verts);
}

function computeSmoothNormals(positions) {
  const nVerts = positions.length / 3;
  const normals = new Float32Array(positions.length);
  const accum = new Map();
  const keys = new Array(nVerts);

  for (let i = 0; i < positions.length; i += 9) {
    const ax = positions[i], ay = positions[i + 1], az = positions[i + 2];
    const bx = positions[i + 3], by = positions[i + 4], bz = positions[i + 5];
    const cx = positions[i + 6], cy = positions[i + 7], cz = positions[i + 8];
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    const vx = cx - ax, vy = cy - ay, vz = cz - az;
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;

    for (let v = 0; v < 3; v++) {
      const vi = i / 3 + v;
      const x = positions[i + v * 3];
      const y = positions[i + v * 3 + 1];
      const z = positions[i + v * 3 + 2];
      const k = `${Math.round(x * 100)}_${Math.round(y * 100)}_${Math.round(z * 100)}`;
      keys[vi] = k;
      let acc = accum.get(k);
      if (!acc) {
        acc = [0, 0, 0];
        accum.set(k, acc);
      }
      acc[0] += nx;
      acc[1] += ny;
      acc[2] += nz;
    }
  }

  for (let vi = 0; vi < nVerts; vi++) {
    const acc = accum.get(keys[vi]);
    const len = Math.hypot(acc[0], acc[1], acc[2]) || 1;
    normals[vi * 3] = acc[0] / len;
    normals[vi * 3 + 1] = acc[1] / len;
    normals[vi * 3 + 2] = acc[2] / len;
  }
  return normals;
}

function mat4Perspective(fov, aspect, near, far) {
  const f = 1 / Math.tan(fov / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function mat4ModelView(yaw, pitch, dist) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  return new Float32Array([
    cy, sy * sp, -sy * cp, 0,
    0, cp, sp, 0,
    sy, -cy * sp, cy * cp, 0,
    0, 0, -dist, 1,
  ]);
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ];
}

const VS = `
  attribute vec3 aPos;
  attribute vec3 aNorm;
  uniform mat4 uProj;
  uniform mat4 uMv;
  varying vec3 vNorm;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = uMv * vec4(aPos, 1.0);
    vViewPos = -mvPos.xyz;
    vNorm = mat3(uMv) * aNorm;
    gl_Position = uProj * mvPos;
  }
`;

const FS = `
  precision mediump float;
  varying vec3 vNorm;
  varying vec3 vViewPos;
  uniform vec3 uColor;
  uniform vec3 uEmissive;
  uniform float uRim;
  void main() {
    vec3 n = normalize(vNorm);
    if (!gl_FrontFacing) n = -n;
    vec3 v = normalize(vViewPos);
    vec3 l1 = normalize(vec3(0.55, 0.8, 0.65));
    vec3 l2 = normalize(vec3(-0.7, -0.25, 0.45));
    vec3 l3 = normalize(vec3(0.0, 0.3, -0.9));

    float d1 = max(dot(n, l1), 0.0);
    float d2 = max(dot(n, l2), 0.0);
    float d3 = max(dot(n, l3), 0.0);
    vec3 h1 = normalize(l1 + v);
    float spec = pow(max(dot(n, h1), 0.0), 34.0) * 0.22;
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.4) * uRim;

    float rimGlow = 0.65 + 0.35 * (1.0 - max(dot(n, v), 0.0));
    vec3 lit = uColor * (0.34 + 0.62 * d1 + 0.22 * d2 + 0.14 * d3) + vec3(spec) + uEmissive * rimGlow + uColor * fresnel;
    gl_FragColor = vec4(lit, 1.0);
  }
`;

export function StlViewer({ parts, title, lampMode = false }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    yaw: 0.55,
    pitch: 0.22,
    dist: 2.6,
    drag: null,
    auto: true,
    lit: false,
  });
  const [status, setStatus] = useState('loading');
  const [autoRotate, setAutoRotate] = useState(true);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    stateRef.current.auto = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    stateRef.current.lit = lit;
  }, [lit]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) {
      setStatus('unsupported');
      return undefined;
    }

    let cancelled = false;
    let raf = 0;
    const meshes = [];

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    const aNorm = gl.getAttribLocation(prog, 'aNorm');
    const uProj = gl.getUniformLocation(prog, 'uProj');
    const uMv = gl.getUniformLocation(prog, 'uMv');
    const uColor = gl.getUniformLocation(prog, 'uColor');
    const uEmissive = gl.getUniformLocation(prog, 'uEmissive');
    const uRim = gl.getUniformLocation(prog, 'uRim');

    Promise.all(
      parts.map(async (p) => {
        const res = await fetch(p.url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        const positions = parseSTL(buf);
        const normals = computeSmoothNormals(positions);
        return { ...p, positions, normals };
      })
    )
      .then((loaded) => {
        if (cancelled) return;

        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
        for (const m of loaded) {
          const pos = m.positions;
          for (let i = 0; i < pos.length; i += 3) {
            if (pos[i] < minX) minX = pos[i];
            if (pos[i + 1] < minY) minY = pos[i + 1];
            if (pos[i + 2] < minZ) minZ = pos[i + 2];
            if (pos[i] > maxX) maxX = pos[i];
            if (pos[i + 1] > maxY) maxY = pos[i + 1];
            if (pos[i + 2] > maxZ) maxZ = pos[i + 2];
          }
        }
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2;
        const cz = (minZ + maxZ) / 2;
        const span = Math.max(maxX - minX, maxY - minY, maxZ - minZ) || 1;
        const scale = 1.65 / span;

        for (const m of loaded) {
          const pos = m.positions;
          for (let i = 0; i < pos.length; i += 3) {
            pos[i] = (pos[i] - cx) * scale;
            pos[i + 1] = (pos[i + 1] - cy) * scale;
            pos[i + 2] = (pos[i + 2] - cz) * scale;
          }
          const posBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
          gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);

          const normBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
          gl.bufferData(gl.ARRAY_BUFFER, m.normals, gl.STATIC_DRAW);

          meshes.push({
            posBuf,
            normBuf,
            count: pos.length / 3,
            part: m,
          });
        }

        setStatus('ready');

        let last = performance.now();
        const draw = (now) => {
          if (cancelled) return;
          const dt = Math.min(now - last, 60) / 1000;
          last = now;
          const s = stateRef.current;
          if (s.auto && !s.drag) {
            s.yaw += dt * 0.42;
          }

          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.floor(canvas.clientWidth * dpr);
          const h = Math.floor(canvas.clientHeight * dpr);
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
          }

          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
          gl.enable(gl.DEPTH_TEST);

          const proj = mat4Perspective(0.68, canvas.width / Math.max(1, canvas.height), 0.1, 20);
          const mv = mat4ModelView(s.yaw, s.pitch, s.dist);
          gl.uniformMatrix4fv(uProj, false, proj);
          gl.uniformMatrix4fv(uMv, false, mv);

          for (const mesh of meshes) {
            const p = mesh.part;
            const useLit = lampMode && p.litColor && s.lit;
            const col = hexToRgb(useLit ? p.litColor : p.color);
            const em = hexToRgb(useLit && p.emissive ? p.emissive : '#000000');
            gl.uniform3fv(uColor, col);
            gl.uniform3fv(uEmissive, em);
            gl.uniform1f(uRim, useLit ? 0.35 : 0.14);

            gl.bindBuffer(gl.ARRAY_BUFFER, mesh.posBuf);
            gl.enableVertexAttribArray(aPos);
            gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normBuf);
            gl.enableVertexAttribArray(aNorm);
            gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);

            gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
          }

          raf = requestAnimationFrame(draw);
        };
        raf = requestAnimationFrame(draw);
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      for (const m of meshes) {
        gl.deleteBuffer(m.posBuf);
        gl.deleteBuffer(m.normBuf);
      }
    };
  }, [parts, lampMode]);

  const onDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    stateRef.current.drag = { x: e.clientX, y: e.clientY };
  };
  const onMove = (e) => {
    const d = stateRef.current.drag;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    stateRef.current.yaw += dx * 0.01;
    stateRef.current.pitch = Math.max(-1.25, Math.min(1.25, stateRef.current.pitch + dy * 0.01));
    stateRef.current.drag = { x: e.clientX, y: e.clientY };
  };
  const onUp = () => {
    stateRef.current.drag = null;
  };
  const onWheel = (e) => {
    e.preventDefault();
    stateRef.current.dist = Math.max(1.55, Math.min(4.8, stateRef.current.dist + e.deltaY * 0.0018));
  };
  const resetView = () => {
    stateRef.current.yaw = 0.55;
    stateRef.current.pitch = 0.22;
    stateRef.current.dist = 2.6;
  };

  if (status === 'unsupported' || status === 'error') {
    return null;
  }

  return (
    <div className="stl-box" aria-label={`Interactive 3D model of ${title}`}>
      <div className="stl-box__head">
        <div>
          <span className="eyebrow">Interactive 3D STL Model</span>
          <h3>Inspect the geometry in 3D</h3>
        </div>
        <div className="stl-box__actions">
          {lampMode && (
            <button
              type="button"
              className={`pill ${lit ? 'is-on' : ''}`}
              onClick={() => setLit(!lit)}
            >
              {lit ? 'Warm glow: On' : 'Warm glow: Off'}
            </button>
          )}
          <button
            type="button"
            className={`pill ${autoRotate ? 'is-on' : ''}`}
            onClick={() => setAutoRotate(!autoRotate)}
          >
            {autoRotate ? 'Auto rotate' : 'Paused'}
          </button>
          <button type="button" className="pill" onClick={resetView}>
            Reset view
          </button>
        </div>
      </div>

      <div className="stl-stage">
        <canvas
          ref={canvasRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onWheel={onWheel}
        />
        {status === 'loading' && <div className="stl-stage__status">Loading 3D mesh…</div>}
        <p className="stl-stage__hint">Drag to rotate · Scroll to zoom</p>
      </div>
    </div>
  );
}
