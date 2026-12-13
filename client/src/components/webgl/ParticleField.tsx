import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo } from 'react';
import * as THREE from 'three';

interface ParticleFieldProps {
  count?: number;
  colorA?: string;
  colorB?: string;
  accent?: string;
  speed?: number;
  size?: number;
  className?: string;
  reduced?: boolean;
}

const vertexShader = `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aPhase;
  attribute float aSpeed;

  varying vec3 vColor;
  varying float vAlpha;

  uniform float uTime;
  uniform float uSpeed;
  uniform float uSize;
  uniform float uReducedMotion;

  void main() {
    vColor = aColor;

    vec3 pos = position;

    if (uReducedMotion < 0.5) {
      float t = uTime * uSpeed * aSpeed;
      pos.x += sin(t + aPhase) * 0.15;
      pos.y += cos(t * 0.7 + aPhase) * 0.1;
      pos.z += sin(t * 1.3 + aPhase) * 0.08;
    }

    vAlpha = aSize;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * uSize * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
    gl_FragColor = vec4(vColor, alpha * 0.6);
  }
`;

function ParticleFieldMesh({
  count = 2000,
  _colorA = '#050A09',
  _colorB = '#0A1F16',
  _accent = '#1FD1A5',
  speed = 1.0,
  size = 1.0,
  reduced = false
}: ParticleFieldProps & { reduced: boolean }) {
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const radius = Math.pow(Math.random(), 0.5) * 1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      sizes[i] = 0.3 + Math.random() * 0.7;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.5 + Math.random() * 1.5;

      const t = Math.random();
      const useAccent = Math.random() < 0.08;
      if (useAccent) {
        colors[i * 3] = 0.12;
        colors[i * 3 + 1] = 0.82;
        colors[i * 3 + 2] = 0.65;
      } else if (t < 0.5) {
        colors[i * 3] = 0.02;
        colors[i * 3 + 1] = 0.12;
        colors[i * 3 + 2] = 0.09;
      } else {
        colors[i * 3] = 0.04;
        colors[i * 3 + 1] = 0.18;
        colors[i * 3 + 2] = 0.14;
      }
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));

    return geo;
  }, [count]);

  const material = useMemo(() =>
    new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uSpeed: { value: speed },
        uSize: { value: size },
        uReducedMotion: { value: reduced ? 1 : 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    }), [speed, size, reduced]);

  useFrame(({ clock }) => {
    if (!reduced) {
      material.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return <points geometry={geometry} material={material} />;
}

export function ParticleField({
  count = 2000,
  colorA = '#050A09',
  colorB = '#0A1F16',
  accent = '#1FD1A5',
  speed = 1.0,
  size = 1.0,
  className = '',
  reduced = false
}: ParticleFieldProps) {
  return (
    <Canvas
      className={`fixed inset-0 -z-10 pointer-events-none ${className}`}
      camera={{ position: [0, 0, 3], fov: 45 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      style={{ touchAction: 'none' }}
    >
      <color attach="background" args={['#050A09']} />
      <ParticleFieldMesh
        count={count}
        colorA={colorA}
        colorB={colorB}
        accent={accent}
        speed={speed}
        size={size}
        reduced={reduced}
      />
    </Canvas>
  );
}