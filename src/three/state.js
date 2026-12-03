// Mutable state shared between the DOM (scroll, trade picker) and the 3D scene.
// Kept outside React so updates never trigger re-renders.
export const sceneState = {
  scroll: 0, // hero scroll progress 0..1
  focusKind: null, // which material to bring forward after a trade is picked
  focusUntil: 0,
  wake: () => {}, // set by the scene: asks for a frame when idle
};

export const KIND_FOR_SERVICE = {
  Electrical: 'wireCoil',
  Plumbing: 'elbow',
  Painting: 'paintTin',
  'AC Services': 'copperCoil',
  'CCTV Installation': 'cctv',
  'Home Materials': 'switchPlate',
  'Railing Works': 'screw',
  'Interior Designing': 'switchPlate',
  'Tiles & Flooring': 'tile',
  'Gypsum & False Ceilings': 'channel',
};

export function focusService(name) {
  sceneState.focusKind = KIND_FOR_SERVICE[name] ?? null;
  sceneState.focusUntil = performance.now() + 2200;
  sceneState.wake();
}

// Decide once whether 3D is worth running on this device.
export function canUse3D() {
  try {
    if (new URLSearchParams(location.search).has('no3d')) return false;
    if (new URLSearchParams(location.search).has('force3d')) return true;
    if (navigator.connection?.saveData) return false;
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) || probe.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(gpu);
  } catch {
    return false;
  }
}
