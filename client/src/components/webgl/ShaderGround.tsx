import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useEffect } from 'react';
import * as THREE from 'three';

interface ShaderGroundProps {
  intensity?: number;
  speed?: number;
  colorA?: string;
  colorB?: string;
  className?: string;
  reduced?: boolean;
}

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  varying vec3 vPosition;

  uniform float uTime;
  uniform float uIntensity;
  uniform float uSpeed;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uReducedMotion;

  // Hash function for pseudo-random noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  // Smooth noise
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Fractal Brownian Motion
  float fbm(vec2 p, int octaves) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 6; i++) {
      if (i >= octaves) break;
      value += amplitude * noise(p * frequency);
      amplitude *= 0.5;
      frequency *= 2.0;
    }
    return value;
  }

  // Particle field
  float particles(vec2 p, float t) {
    vec2 q = p * 3.0;
    float n = 0.0;

    // Layered particle movement
    n += fbm(q + t * 0.03, 4);
    n += 0.5 * fbm(q * 2.0 - t * 0.05, 3);
    n += 0.25 * fbm(q * 4.0 + t * 0.07, 2);

    // Mouse influence
    vec2 mouseUv = uMouse / uResolution;
    float distToMouse = length(p - mouseUv);
    float mouseInfluence = smoothstep(0.0, 0.3, distToMouse);
    n += (1.0 - mouseInfluence) * 0.3 * sin(t * 2.0 + p.x * 10.0);

    return n;
  }

  void main() {
    if (uReducedMotion > 0.5) {
      // Static fallback for reduced motion
      vec2 uv = vUv;
      float n = fbm(uv * 5.0, 3);
      vec3 color = mix(uColorA, uColorB, n * 0.5 + 0.5);
      gl_FragColor = vec4(color * 0.15, 1.0);
      return;
    }

    vec2 uv = vUv;
    float t = uTime * uSpeed;

    // Base field
    float field = particles(uv, t) * uIntensity;

    // Radial gradient from center
    float radial = 1.0 - smoothstep(0.0, 1.2, length(uv - 0.5) * 2.0);
    field *= radial;

    // Color mix
    vec3 color = mix(uColorA, uColorB, field);

    // Film grain
    float grain = hash(uv * 1000.0 + t * 0.1) - 0.5;
    color += grain * 0.02;

    // Subtle vignette
    float vig = 1.0 - smoothstep(0.3, 1.0, length(uv - 0.5) * 1.5);
    color *= vig;

    // Output with alpha for layering
    gl_FragColor = vec4(color, 0.6);
  }
`;

function ShaderGroundMesh({
  intensity = 1.0,
  speed = 1.0,
  colorA = '#050A09',
  colorB = '#1A0D2E',
  reduced = false
}: ShaderGroundProps & { reduced: boolean }) {
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uIntensity: { value: intensity },
    uSpeed: { value: speed },
    uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uColorA: { value: new THREE.Color(colorA) },
    uColorB: { value: new THREE.Color(colorB) },
    uReducedMotion: { value: reduced ? 1 : 0 },
  }), [intensity, speed, colorA, colorB, reduced]);

  const material = useMemo(() =>
    new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
    }), [uniforms]);

  // @oxlint-disable react-hooks/exhaustive-deps
  // @oxlint-disable react/no-immutable-props
  // Modifying uniforms in useFrame is the correct pattern for Three.js shader animation
  useFrame(({ clock }) => {
    if (!reduced) {
      uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!reduced) {
      const rect = e.currentTarget.getBoundingClientRect();
      uniforms.uMouse.value.set(
        (e.clientX - rect.left) / rect.width,
        1.0 - (e.clientY - rect.top) / rect.height
      );
    }
  };

  const handleResize = () => {
    uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
  };

  // @oxlint-disable-react-hooks/exhaustive-deps
  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  return (
    <mesh onPointerMove={handleMouseMove} geometry={new THREE.PlaneGeometry(2, 2)} material={material} />
  );
}

export function ShaderGround({
  intensity = 1.0,
  speed = 1.0,
  colorA = '#050A09',
  colorB = '#1A0D2E',
  className = '',
  reduced = false
}: ShaderGroundProps) {
  return (
    <Canvas
      className={`fixed inset-0 -z-10 pointer-events-none ${className}`}
      camera={{ position: [0, 0, 1], fov: 50 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      style={{ touchAction: 'none' }}
    >
      <color attach="background" args={['#050A09']} />
      <ShaderGroundMesh
        intensity={intensity}
        speed={speed}
        colorA={colorA}
        colorB={colorB}
        reduced={reduced}
      />
    </Canvas>
  );
}