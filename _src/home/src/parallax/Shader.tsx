import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';

/* Slow navy water with coral light in it. lightType 3d needs no downloaded lighting file. */
export default function Shader() {
  return (
    <ShaderGradientCanvas style={{ position: 'absolute', inset: 0 }} pixelDensity={1} pointerEvents="none" lazyLoad>
      <ShaderGradient control="props" type="waterPlane" animate="on" color1="#ff6b5b" color2="#14213d" color3="#14213d"
        uSpeed={0.12} uStrength={2.6} uDensity={1.3} uFrequency={5.5} uAmplitude={0} grain="off" lightType="3d" brightness={1.1}
        cAzimuthAngle={180} cPolarAngle={95} cDistance={3.4} cameraZoom={1} positionX={0.4} positionY={0.6} positionZ={0} rotationX={0} rotationY={10} rotationZ={50} />
    </ShaderGradientCanvas>
  );
}
