import { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { brushed, grain, cardboard } from './textures.js';

// Shared materials. Matte, slightly imperfect surfaces: real parts are rarely mirror-glossy.
const brushedMap = brushed(2);
const speck = grain(3);
const card = cardboard();
const M = {
  copper: new THREE.MeshStandardMaterial({ color: 0xb9774a, metalness: 1, roughness: 0.4, roughnessMap: brushedMap, bumpMap: brushedMap, bumpScale: 0.4 }),
  wireRed: new THREE.MeshPhysicalMaterial({ color: 0xb23a25, roughness: 0.58, clearcoat: 0.12, clearcoatRoughness: 0.5, bumpMap: speck, bumpScale: 0.15 }),
  wireBlue: new THREE.MeshPhysicalMaterial({ color: 0x2b52b0, roughness: 0.58, clearcoat: 0.12, clearcoatRoughness: 0.5, bumpMap: speck, bumpScale: 0.15 }),
  pvc: new THREE.MeshPhysicalMaterial({ color: 0xdde1e6, roughness: 0.5, clearcoat: 0.1, clearcoatRoughness: 0.6, bumpMap: speck, bumpScale: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xbfc6cf, metalness: 1, roughness: 0.38, roughnessMap: brushedMap, bumpMap: brushedMap, bumpScale: 0.3 }),
  galv: new THREE.MeshStandardMaterial({ color: 0x929ca9, metalness: 0.9, roughness: 0.5, roughnessMap: brushedMap, bumpMap: brushedMap, bumpScale: 0.5 }),
  orange: new THREE.MeshPhysicalMaterial({ color: 0xd46a1e, roughness: 0.52, clearcoat: 0.2, clearcoatRoughness: 0.45, bumpMap: speck, bumpScale: 0.1 }),
  navy: new THREE.MeshPhysicalMaterial({ color: 0x17243b, roughness: 0.4, clearcoat: 0.5 }),
  tile: new THREE.MeshPhysicalMaterial({ color: 0x66768d, roughness: 0.34, clearcoat: 0.25, clearcoatRoughness: 0.3, bumpMap: speck, bumpScale: 0.25 }),
  lens: new THREE.MeshPhysicalMaterial({ color: 0x0a111d, metalness: 0.2, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05 }),
  card: new THREE.MeshStandardMaterial({ color: 0xffffff, map: card, roughness: 0.92, bumpMap: card, bumpScale: 0.6 }),
  tape: new THREE.MeshStandardMaterial({ color: 0xcfa874, roughness: 0.4 }),
};

class Helix extends THREE.Curve {
  constructor(radius, height, turns) {
    super();
    Object.assign(this, { radius, height, turns });
  }
  getPoint(t, target = new THREE.Vector3()) {
    const a = t * Math.PI * 2 * this.turns;
    return target.set(Math.cos(a) * this.radius, (t - 0.5) * this.height, Math.sin(a) * this.radius);
  }
}

function channelGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.3, 0); shape.lineTo(0.3, 0); shape.lineTo(0.3, 0.32); shape.lineTo(0.25, 0.32); shape.lineTo(0.25, 0.05);
  shape.lineTo(-0.25, 0.05); shape.lineTo(-0.25, 0.32); shape.lineTo(-0.3, 0.32); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.7, bevelEnabled: false });
  geo.center();
  return geo;
}

// Each part is a real home-trade material: wire, pipe fitting, paint tin, switch, tile, camera, gypsum channel, screw.
export function Part({ kind, color, small }) {
  const r = (n) => Math.max(8, Math.round(n * (small ? 0.6 : 1)));
  const geo = useMemo(() => {
    const g = {};
    switch (kind) {
      case 'wireCoil': g.coil = new THREE.TubeGeometry(new Helix(0.55, 0.62, 7), r(260), 0.055, r(10)); break;
      case 'copperCoil': g.coil = new THREE.TubeGeometry(new Helix(0.42, 0.9, 9), r(300), 0.035, r(8)); break;
      case 'elbow':
        g.bend = new THREE.TorusGeometry(0.45, 0.15, r(20), r(36), Math.PI / 2);
        g.cuff = new THREE.CylinderGeometry(0.177, 0.177, 0.28, r(28));
        break;
      case 'paintTin':
        g.body = new THREE.CylinderGeometry(0.42, 0.42, 0.72, r(40));
        g.band = new THREE.CylinderGeometry(0.425, 0.425, 0.42, r(40), 1, true);
        g.lid = new THREE.TorusGeometry(0.4, 0.025, r(10), r(40));
        g.handle = new THREE.TorusGeometry(0.42, 0.012, 6, r(32), Math.PI);
        break;
      case 'switchPlate':
        g.plate = new RoundedBoxGeometry(1.05, 0.95, 0.09, 4, 0.06);
        g.rocker = new RoundedBoxGeometry(0.3, 0.52, 0.08, 3, 0.03);
        break;
      case 'tile': g.tile = new RoundedBoxGeometry(1.15, 1.15, 0.07, 2, 0.02); break;
      case 'cctv':
        g.base = new THREE.CylinderGeometry(0.46, 0.5, 0.12, r(40));
        g.dome = new THREE.SphereGeometry(0.4, r(36), r(18), 0, Math.PI * 2, 0, Math.PI / 2);
        g.eye = new THREE.CylinderGeometry(0.09, 0.09, 0.06, r(20));
        break;
      case 'channel': g.channel = channelGeometry(); break;
      case 'carton':
        g.box = new RoundedBoxGeometry(1.55, 0.9, 1.15, 2, 0.025);
        g.tape = new THREE.BoxGeometry(0.2, 0.012, 1.17);
        g.flap = new THREE.BoxGeometry(1.57, 0.004, 0.018);
        break;
      case 'screw':
        g.head = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 6);
        g.shaft = new THREE.CylinderGeometry(0.035, 0.02, 0.42, 10);
        break;
      default: break;
    }
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, small]);

  switch (kind) {
    case 'wireCoil': return <mesh geometry={geo.coil} material={color === 'blue' ? M.wireBlue : M.wireRed} />;
    case 'copperCoil': return <mesh geometry={geo.coil} material={M.copper} />;
    case 'elbow':
      return (
        <group>
          <mesh geometry={geo.bend} material={M.pvc} />
          <mesh geometry={geo.cuff} material={M.pvc} position={[0.45, -0.13, 0]} />
          <mesh geometry={geo.cuff} material={M.pvc} position={[-0.13, 0.45, 0]} rotation={[0, 0, Math.PI / 2]} />
        </group>
      );
    case 'paintTin':
      return (
        <group>
          <mesh geometry={geo.body} material={M.steel} />
          <mesh geometry={geo.band} material={M.orange} />
          <mesh geometry={geo.lid} material={M.steel} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.36, 0]} />
          <mesh geometry={geo.handle} material={M.galv} position={[0, 0.36, 0]} />
        </group>
      );
    case 'switchPlate':
      return (
        <group>
          <mesh geometry={geo.plate} material={M.pvc} />
          <mesh geometry={geo.rocker} material={M.pvc} position={[-0.2, 0, 0.07]} rotation={[0.08, 0, 0]} />
          <mesh geometry={geo.rocker} material={M.orange} position={[0.2, 0, 0.07]} rotation={[-0.08, 0, 0]} />
        </group>
      );
    case 'tile': return <mesh geometry={geo.tile} material={M.tile} />;
    case 'cctv':
      return (
        <group>
          <mesh geometry={geo.base} material={M.pvc} />
          <mesh geometry={geo.dome} material={M.lens} position={[0, 0.06, 0]} />
          <mesh geometry={geo.eye} material={M.navy} rotation={[Math.PI / 2.6, 0, 0]} position={[0, 0.28, 0.25]} />
        </group>
      );
    case 'channel': return <mesh geometry={geo.channel} material={M.galv} />;
    case 'carton':
      return (
        <group>
          <mesh geometry={geo.box} material={M.card} />
          <mesh geometry={geo.tape} material={M.tape} position={[0, 0.452, 0]} />
          <mesh geometry={geo.flap} material={M.galv} position={[0, 0.452, 0]} />
        </group>
      );
    case 'screw':
      return (
        <group>
          <mesh geometry={geo.head} material={M.steel} />
          <mesh geometry={geo.shaft} material={M.steel} position={[0, -0.24, 0]} />
        </group>
      );
    default: return null;
  }
}

// A still-life of what a job needs, resting on the floor like a delivery just landed.
// [kind, x, z, yaw, rest, colour, tilt, roll]: `rest` is the height of the part's origin above the floor so it sits on it;
// `tilt` lays flat parts down. `FOOT` is the soft contact-shadow footprint [width, depth] per kind.
const FLAT = -Math.PI / 2;
export const LAYOUT = [
  ['carton', 3.15, -1.75, 0.28, 0.45],
  ['paintTin', 2.55, -0.55, 0.4, 0.36],
  ['paintTin', 3.45, -0.95, 2.2, 0.36],
  ['wireCoil', 1.35, 0.35, 0, 0.34, 'red'],
  ['wireCoil', 4.45, 0.0, 0.5, 0.34, 'blue'],
  ['copperCoil', 3.45, 0.75, 0, 0.48],
  ['elbow', 2.1, 1.45, 0.6, 0.18, null, FLAT],
  ['elbow', 4.55, -1.1, -0.5, 0.18, null, FLAT],
  ['switchPlate', 4.75, 1.45, 0.35, 0.055, null, FLAT],
  ['tile', 1.5, -1.0, 0.3, 0.036, null, FLAT],
  ['tile', 1.56, -1.0, 0.52, 0.108, null, FLAT],
  ['cctv', 3.8, 1.85, -0.6, 0.06],
  ['channel', 2.4, 2.35, 1.35, 0.16],
  ['screw', 1.15, 1.6, 0.9, 0.11, null, 0, Math.PI / 2],
  ['screw', 5.0, 0.55, 2.4, 0.11, null, 0, Math.PI / 2],
];
export const FOOT = {
  carton: [2.0, 1.6], paintTin: [1.0, 1.0], wireCoil: [1.5, 1.5], copperCoil: [1.1, 1.1], elbow: [1.5, 1.1],
  switchPlate: [1.35, 1.2], tile: [1.5, 1.5], cctv: [1.15, 1.15], channel: [0.9, 2.1], screw: [0.5, 0.5],
};
