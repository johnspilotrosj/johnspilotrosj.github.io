// ShaderGradient (shadergradient.co) behind the hero: a slow "lake at dusk" water plane.
// React, three and react-three-fiber resolve through the import map in index.html.

export async function mountGradient(el) {
  if (!el) return;
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return;
  if (navigator.connection && navigator.connection.saveData) return;

  const [React, ReactDOM, SG] = await Promise.all([
    import('react'),
    import('react-dom/client'),
    import('@shadergradient/react'),
  ]);
  const h = React.createElement;
  const { ShaderGradientCanvas, ShaderGradient } = SG;

  const small = matchMedia('(max-width: 720px)').matches;

  ReactDOM.createRoot(el).render(
    h(ShaderGradientCanvas, {
      style: { position: 'absolute', inset: 0 },
      pixelDensity: small ? 1 : Math.min(window.devicePixelRatio || 1, 1.25),
      fov: 45,
      pointerEvents: 'none',
      lazyLoad: false,
    },
      h(ShaderGradient, {
        control: 'props',
        animate: 'on',
        type: 'waterPlane',
        uTime: 8,
        uSpeed: 0.14,
        uStrength: 1.7,
        uDensity: 1.35,
        uFrequency: 0,
        uAmplitude: 0,
        positionX: 0,
        positionY: 0,
        positionZ: 0,
        rotationX: 50,
        rotationY: 0,
        rotationZ: -60,
        color1: '#2f6f82',
        color2: '#123642',
        color3: '#b98c47',
        reflection: 0.1,
        wireframe: false,
        shader: 'defaults',
        cAzimuthAngle: 180,
        cPolarAngle: 80,
        cDistance: 2.8,
        cameraZoom: 9.1,
        lightType: '3d',
        brightness: 1.15,
        envPreset: 'city',
        grain: small ? 'off' : 'on',
      })
    )
  );

  // Fade the WebGL layer in once its canvas has drawn a couple of frames.
  const ready = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    setTimeout(() => el.classList.add('is-ready'), 350);
  }));
  if (el.querySelector('canvas')) ready();
  else {
    const mo = new MutationObserver(() => {
      if (el.querySelector('canvas')) { mo.disconnect(); ready(); }
    });
    mo.observe(el, { childList: true, subtree: true });
  }
}
