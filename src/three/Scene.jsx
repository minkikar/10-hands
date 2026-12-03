import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Part, LAYOUT, FOOT } from './objects.jsx';
import { blob, grain } from './textures.js';
import { sceneState } from './state.js';
import { reduced, finePointer } from '../lib/whatsapp.js';

// A pool of light on the work surface: bright under the still-life, falling away into the page background.
function useFloorTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, '#1d2d4a');
    grad.addColorStop(0.14, '#142138');
    grad.addColorStop(0.32, '#0c1527');
    grad.addColorStop(0.6, '#08101e');
    grad.addColorStop(1, '#070d18');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

const FORCE = new URLSearchParams(location.search).has('force3d');
const floorGrain = grain(46);
const clamp01 = (x) => Math.min(Math.max(x, 0), 1);
const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.7;
    pmrem.dispose();
    return () => { scene.environment = null; env.dispose(); };
  }, [gl, scene]);
  return null;
}

function StillLife({ small, onFail }) {
  const { camera, size, gl } = useThree();
  const root = useRef();
  const holders = useRef([]);
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const ndc = useRef(new THREE.Vector2(9, 9));
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const t0 = useRef(performance.now());
  const perf = useRef({ start: 0, frames: 0, last: 0, stage: 0, slow: 0 });
  const look = useMemo(() => new THREE.Vector3(), []);
  const floorMap = useFloorTexture();
  const blobTex = useMemo(() => blob(), []);
  const blobMats = useMemo(() => LAYOUT.map(() => new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: 0.6, toneMapped: false })), [blobTex]);
  const blobs = useRef([]);
  const sc = useRef(0); // smoothed scroll progress
  const tap = useRef({ until: 0 });
  useEffect(() => () => { blobTex.dispose(); blobMats.forEach((m) => m.dispose()); }, [blobTex, blobMats]);
  useEffect(() => () => floorMap.dispose(), [floorMap]);

  const items = useMemo(() => LAYOUT.map(([kind, x, z, yaw, rest, color, tilt = 0, roll = 0], i) => ({
    kind, x, z, yaw, rest, color, tilt, roll, hover: 0, delay: 0.2 + i * 0.07,
  })), []);

  useEffect(() => {
    root.current.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    const onMove = (e) => {
      const p = pointer.current;
      p.tx = (e.clientX / innerWidth) * 2 - 1;
      p.ty = (e.clientY / innerHeight) * 2 - 1;
      if (finePointer) ndc.current.set(p.tx, -p.ty);
    };
    const onDown = (e) => {
      if (e.pointerType === 'touch') {
        ndc.current.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
        tap.current.until = performance.now() + 1400;
      }
    };
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onDown, { passive: true });
    return () => { removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onDown); };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = (rate) => 1 - Math.exp(-dt * rate); // frame-rate independent easing: inertia, not snapping
    const now = performance.now();
    const age = (now - t0.current) / 1000;

    sc.current += (sceneState.scroll - sc.current) * damp(5);
    const p = sc.current;
    const pt = pointer.current;
    pt.x += (pt.tx - pt.x) * damp(3.2);
    pt.y += (pt.ty - pt.y) * damp(3.2);

    // Camera: starts a little wide and settles in as the headline lands, then circles the still-life with scroll.
    const aspect = size.width / size.height;
    const cx = small ? 3.4 : 3.5;
    const intro = reduced ? 1 : easeOut(age / 2.8);
    // Small screens: the canvas is a short band under the copy, so frame the still-life to fill its width.
    const dist = (small ? Math.min(13, 9.6 / Math.min(aspect, 1.3) + 2) : Math.max(12.5, 17.5 - aspect * 2.4)) * (1 + 0.2 * (1 - intro));
    const drift = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.22) * 0.035;
    const az = -0.18 - 0.16 * (1 - intro) + p * 0.75 + pt.x * 0.12 + drift;
    const el = 0.4 + 0.1 * (1 - intro) + p * 0.28 - pt.y * 0.05;
    camera.position.set(cx + Math.sin(az) * dist, Math.sin(el) * dist, Math.cos(az) * dist * Math.cos(el));
    look.set(small ? cx : cx - 2.6, 0.1, 0.4);
    camera.lookAt(look);

    let hovered = -1;
    if (finePointer || now < tap.current.until) {
      ray.setFromCamera(ndc.current, camera);
      const hit = ray.intersectObjects(holders.current, true)[0];
      let h = hit ? hit.object : null;
      while (h && !holders.current.includes(h)) h = h.parent;
      hovered = h ? holders.current.indexOf(h) : -1;
      if (finePointer) gl.domElement.style.cursor = hovered >= 0 ? 'pointer' : '';
    }

    items.forEach((u, i) => {
      const holder = holders.current[i];
      const picked = i === hovered && (finePointer || now < tap.current.until);
      const focus = picked || (sceneState.focusKind === u.kind && now < sceneState.focusUntil) ? 1 : 0;
      u.hover += (focus - u.hover) * damp(7);
      // Parts are set down from just above the floor with an ease-out, then lift a hand's width when picked.
      const settle = easeOut((age - u.delay) / 1.2);
      const drop = reduced ? 0 : (1 - settle) * 1.4;
      const lift = u.hover * 0.35;
      holder.position.set(u.x, u.rest + drop + lift, u.z);
      holder.visible = reduced || age > u.delay;
      // The contact shadow stays on the floor: it widens and fades as its part rises, and arrives as the part lands.
      const b = blobs.current[i];
      if (b) {
        const h = drop + lift;
        b.scale.set(FOOT[u.kind][0] * 1.25 * (1 + h * 0.35), FOOT[u.kind][1] * 1.25 * (1 + h * 0.35), 1);
        blobMats[i].opacity = (reduced ? 1 : settle) * 0.95 / (1 + h * 2.2);
      }
    });

    // Adaptive quality: if the device can't keep up, fall back to the static hero.
    const f = perf.current;
    const end = performance.now();
    if (end - f.last > 250) { f.frames = 0; f.start = end; f.slow = 0; }
    f.last = end;
    if (f.stage < 2 && !reduced) {
      f.frames++;
      f.slow = delta > 0.12 ? f.slow + 1 : 0;
      if (f.slow > 5 && !FORCE) { onFail(); return; }
      const span = end - f.start;
      if (span > 2000) {
        const fps = (f.frames * 1000) / span;
        if (f.stage === 0) {
          if (fps < 45 && gl.getPixelRatio() > 1) gl.setPixelRatio(1);
          f.stage = 1; f.frames = 0; f.start = end;
        } else {
          if (fps < 20 && !FORCE) { onFail(); return; }
          f.stage = 2;
        }
      }
    }
    if (reduced && age < 1.5) state.invalidate();
  });

  const keyRef = useRef();
  const { scene } = useThree();
  useEffect(() => {
    const light = keyRef.current;
    light.target.position.set(3.4, 0, 0.4);
    scene.add(light.target);
    return () => { scene.remove(light.target); };
  }, [scene]);

  const shadowSize = small ? 1024 : 2048;
  return (
    <>
      <hemisphereLight args={[0x9db4e8, 0x1a1208, 0.45]} />
      <spotLight
        ref={keyRef} color={0xffe0bd} intensity={400} distance={0} decay={2} angle={0.52} penumbra={1}
        position={[8.5, 10, 6.5]} castShadow
        shadow-mapSize={[shadowSize, shadowSize]} shadow-bias={-0.0003} shadow-normalBias={0.02} shadow-radius={6} shadow-camera-near={4} shadow-camera-far={30}
      />
      <directionalLight color={0x5f7fd8} intensity={0.8} position={[-6, 3, -5]} />
      <pointLight color={0xf28c28} intensity={14} distance={9} decay={1.8} position={[7.2, 1.6, -3.2]} />
      {/* the floor: a dark slate work surface that fades into the page background */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.4, 0, 0.4]} receiveShadow>
        <circleGeometry args={[34, 64]} />
        <meshStandardMaterial color={0x8e9ab6} map={floorMap} roughnessMap={floorGrain} bumpMap={floorGrain} bumpScale={0.35} roughness={0.9} metalness={0.1} />
      </mesh>
      {items.map((u, i) => (
        <group key={`b${i}`} position={[u.x, 0.004, u.z]} rotation={[0, u.yaw, 0]}>
          <mesh ref={(el) => (blobs.current[i] = el)} rotation={[-Math.PI / 2, 0, 0]} material={blobMats[i]} renderOrder={1}>
            <planeGeometry args={[1, 1]} />
          </mesh>
        </group>
      ))}
      <group ref={root}>
        {items.map((u, i) => (
          <group key={i} ref={(el) => (holders.current[i] = el)} position={[u.x, u.rest, u.z]} rotation={[0, u.yaw, 0]}>
            <group rotation={[u.tilt, 0, u.roll]}>
              <Part kind={u.kind} color={u.color} small={small} />
            </group>
          </group>
        ))}
      </group>
    </>
  );
}

export default function Scene({ hero, onFail, onReady }) {
  const small = useMemo(() => matchMedia('(max-width: 56rem)').matches, []);
  const [visible, setVisible] = useState(true);

  // Render only while the hero is on screen and the tab is visible.
  useEffect(() => {
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0 });
    io.observe(hero);
    const vis = () => setVisible((v) => (document.hidden ? false : v));
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [hero]);

  return (
    <Canvas
      className="hero__canvas"
      shadows="soft"
      frameloop={!visible ? 'never' : reduced ? 'demand' : 'always'}
      dpr={[1, small ? 1.5 : 1.75]}
      camera={{ fov: 30, near: 0.1, far: 60, position: [3.5, 4, 12] }}
      gl={{ antialias: !small, powerPreference: 'high-performance' }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(0x070d18, 1);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.0;
        scene.fog = new THREE.Fog(0x070d18, 15, 30);
        onReady();
      }}
    >
      <Environment />
      <StillLife small={small} onFail={onFail} />
    </Canvas>
  );
}
