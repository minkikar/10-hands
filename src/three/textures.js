import * as THREE from 'three';

// Small procedural textures: enough surface detail to read as physical materials, without shipping any image files.
function make(size, paint, { repeat = 1, color = false } = {}) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  paint(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const rnd = (a, b) => a + Math.random() * (b - a);

// Fine speckle: ceramic, powder-coat, concrete.
export const grain = (repeat = 1) => make(256, (g, s) => {
  g.fillStyle = '#808080'; g.fillRect(0, 0, s, s);
  const img = g.getImageData(0, 0, s, s);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 70;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
  }
  g.putImageData(img, 0, 0);
}, { repeat });

// Brushed metal: long fine streaks.
export const brushed = (repeat = 1) => make(256, (g, s) => {
  g.fillStyle = '#909090'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 900; i++) {
    const v = Math.floor(rnd(100, 190));
    g.strokeStyle = `rgba(${v},${v},${v},${rnd(0.1, 0.35)})`;
    g.lineWidth = rnd(0.5, 1.5);
    const y = Math.random() * s;
    g.beginPath(); g.moveTo(0, y); g.lineTo(s, y + rnd(-1, 1)); g.stroke();
  }
}, { repeat });

// Corrugated card: fibre flecks over a warm base.
export const cardboard = () => make(256, (g, s) => {
  g.fillStyle = '#b08658'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = `rgba(${Math.random() > 0.5 ? '120,86,50' : '210,176,130'},${rnd(0.05, 0.22)})`;
    g.fillRect(Math.random() * s, Math.random() * s, rnd(1, 6), rnd(0.5, 1.2));
  }
}, { color: true });

// Soft round contact shadow (alpha falls off from the centre).
export const blob = () => make(128, (g, s) => {
  const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  r.addColorStop(0, 'rgba(0,0,0,0.85)');
  r.addColorStop(0.45, 'rgba(0,0,0,0.45)');
  r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, s, s);
}, {});
