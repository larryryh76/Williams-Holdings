"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type GlobeCanvasProps = {
  onReady?: () => void;
  onError?: () => void;
};

const DEG = Math.PI / 180;

type City = {
  lat: number;
  lon: number;
  size: number;
  phase: number;
};

const CITIES: City[] = [
  { lat: 51.5072, lon: -0.1276, size: 1, phase: 0.2 }, // London
  { lat: 40.7128, lon: -74.006, size: 0.9, phase: 1.6 }, // New York
  { lat: 6.5244, lon: 3.3792, size: 1.25, phase: 2.4 }, // Lagos
  { lat: 9.0765, lon: 7.3986, size: 0.9, phase: 3.1 }, // Abuja
  { lat: -1.2921, lon: 36.8219, size: 1, phase: 4.3 }, // Nairobi
  { lat: -26.2041, lon: 28.0473, size: 1.05, phase: 5.1 }, // Johannesburg
  { lat: -33.9249, lon: 18.4241, size: 0.9, phase: 0.8 }, // Cape Town
  { lat: 5.6037, lon: -0.187, size: 0.85, phase: 2.9 }, // Accra
  { lat: 25.2048, lon: 55.2708, size: 1, phase: 3.7 }, // Dubai
  { lat: 1.3521, lon: 103.8198, size: 0.95, phase: 1.1 }, // Singapore
  { lat: 19.076, lon: 72.8777, size: 0.8, phase: 5.6 }, // Mumbai
  { lat: 35.6762, lon: 139.6503, size: 0.8, phase: 4.8 }, // Tokyo
  { lat: -23.5505, lon: -46.6333, size: 0.9, phase: 0.4 }, // Sao Paulo
  { lat: 43.6532, lon: -79.3832, size: 0.8, phase: 2.1 }, // Toronto
  { lat: 52.52, lon: 13.405, size: 0.8, phase: 3.4 }, // Berlin
  { lat: -33.8688, lon: 151.2093, size: 0.8, phase: 5.2 }, // Sydney
  { lat: 23.1291, lon: 113.2644, size: 0.75, phase: 1.9 }, // Guangzhou
];

const ROUTES: [City, City][] = [
  [CITIES[0], CITIES[2]],
  [CITIES[1], CITIES[0]],
  [CITIES[4], CITIES[8]],
  [CITIES[6], CITIES[9]],
  [CITIES[5], CITIES[7]],
  [CITIES[13], CITIES[3]],
  [CITIES[8], CITIES[10]],
  [CITIES[12], CITIES[6]],
];

function latLonToVector3(lat: number, lon: number, radius = 1) {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function createLineTexture(renderer: THREE.WebGLRenderer) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.18, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.5, "rgba(210,238,212,0.35)");
    gradient.addColorStop(1, "rgba(210,238,212,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  return texture;
}

export default function GlobeCanvas({ onReady, onError }: GlobeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const onReadyRef = useRef(onReady);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onReadyRef.current = onReady;
    onErrorRef.current = onError;
  }, [onReady, onError]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      onErrorRef.current?.();
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.05, 4.5);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    const root = new THREE.Group();
    root.rotation.x = 0.055;
    root.rotation.y = -1.745;
    scene.add(root);

    const spin = new THREE.Group();
    root.add(spin);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    const blankTexture = new THREE.DataTexture(
      new Uint8Array([0, 0, 0, 0]),
      1,
      1,
      THREE.RGBAFormat,
    );
    blankTexture.needsUpdate = true;

    const sphereMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uLand: { value: blankTexture },
        uLightDirection: { value: new THREE.Vector3(-0.5, 0.55, 0.72).normalize() },
        uOceanDeep: { value: new THREE.Color("#0d1d16") },
        uOceanLight: { value: new THREE.Color("#35543e") },
        uLandDark: { value: new THREE.Color("#0a1510") },
        uLandLight: { value: new THREE.Color("#20362a") },
        uGrid: { value: new THREE.Color("#c3d7bf") },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalW;
        varying vec3 vPositionW;

        void main() {
          vUv = uv;
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vPositionW = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uLand;
        uniform vec3 uLightDirection;
        uniform vec3 uOceanDeep;
        uniform vec3 uOceanLight;
        uniform vec3 uLandDark;
        uniform vec3 uLandLight;
        uniform vec3 uGrid;

        varying vec2 vUv;
        varying vec3 vNormalW;
        varying vec3 vPositionW;

        float gridLine(vec2 uv, vec2 divisions) {
          vec2 coord = uv * divisions;
          vec2 deriv = fwidth(coord);
          vec2 distanceToLine = abs(fract(coord - 0.5) - 0.5) / max(deriv, vec2(0.00001));
          return 1.0 - min(min(distanceToLine.x, distanceToLine.y), 1.0);
        }

        void main() {
          vec3 normal = normalize(vNormalW);
          vec3 viewDirection = normalize(cameraPosition - vPositionW);
          float facing = clamp(dot(normal, viewDirection), 0.0, 1.0);

          vec3 lightDirection = normalize(uLightDirection);
          float diffuse = clamp(dot(normal, lightDirection), 0.0, 1.0);
          float softLight = 0.25 + 0.75 * diffuse;

          float land = texture2D(uLand, vUv).a;
          float landMask = smoothstep(0.2, 0.8, land);

          vec3 oceanColor = mix(uOceanDeep, uOceanLight, smoothstep(0.0, 1.0, softLight * 0.82 + facing * 0.18));
          vec3 landColor = mix(uLandDark, uLandLight, smoothstep(0.02, 0.94, softLight));
          vec3 color = mix(oceanColor, landColor, landMask);

          float grid = gridLine(vUv, vec2(24.0, 12.0));
          color = mix(color, uGrid, grid * (0.08 + facing * 0.08));

          float equator = 1.0 - smoothstep(0.0, fwidth(vUv.y) * 1.3, abs(vUv.y - 0.5));
          color = mix(color, uGrid, equator * 0.045 * facing);

          float rim = pow(1.0 - facing, 2.8);
          color += vec3(0.34, 0.46, 0.35) * rim * 0.27;

          float grain = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453);
          color += (grain - 0.5) * 0.012;

          gl_FragColor = vec4(color, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });
    disposableMaterials.push(sphereMaterial);

    const sphereGeometry = new THREE.SphereGeometry(1, 128, 96);
    disposableGeometries.push(sphereGeometry);
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.renderOrder = 1;
    spin.add(sphere);

    const atmosphereMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color("#b7d0b6") },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.1);
          gl_FragColor = vec4(uColor, 1.0) * intensity * 0.95;
        }
      `,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposableMaterials.push(atmosphereMaterial);

    const atmosphereGeometry = new THREE.SphereGeometry(1.16, 64, 48);
    disposableGeometries.push(atmosphereGeometry);
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    atmosphere.renderOrder = 0;
    root.add(atmosphere);

    // Orbit rings give the globe a deliberately art-directed, orbital frame.
    const ringGroup = new THREE.Group();
    const ringConfigs = [
      { radius: 1.27, tiltX: Math.PI * 0.47, tiltY: 0.24, opacity: 0.16 },
      { radius: 1.4, tiltX: Math.PI * 0.52, tiltY: -0.4, opacity: 0.08 },
    ];

    ringConfigs.forEach((config) => {
      const points: THREE.Vector3[] = [];
      const segments = 220;
      for (let i = 0; i <= segments; i += 1) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(
          new THREE.Vector3(
            Math.cos(angle) * config.radius,
            Math.sin(angle) * config.radius * 0.34,
            Math.sin(angle) * config.radius * 0.9,
          ),
        );
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: "#d6e3cf",
        transparent: true,
        opacity: config.opacity,
        depthWrite: false,
      });
      disposableGeometries.push(geometry);
      disposableMaterials.push(material);
      const ring = new THREE.Line(geometry, material);
      ring.rotation.x = config.tiltX;
      ring.rotation.y = config.tiltY;
      ringGroup.add(ring);
    });
    root.add(ringGroup);

    // Faint dust around the globe.
    const dustCount = 160;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const radius = 1.48 + Math.random() * 1.55;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.82;
      dustPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: "#415c46",
      size: 0.012,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
      depthWrite: false,
    });
    disposableGeometries.push(dustGeometry);
    disposableMaterials.push(dustMaterial);
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dust);

    // Glowing geographic connection points.
    const spriteTexture = createLineTexture(renderer);
    disposableTextures.push(spriteTexture);
    const spriteMaterial = new THREE.SpriteMaterial({
      map: spriteTexture,
      color: "#d9efd6",
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposableMaterials.push(spriteMaterial);

    const nodeSprites: { sprite: THREE.Sprite; baseScale: number; phase: number }[] = [];
    CITIES.forEach((city) => {
      const sprite = new THREE.Sprite(spriteMaterial);
      const position = latLonToVector3(city.lat, city.lon, 1.008);
      sprite.position.copy(position);
      const baseScale = 0.042 * city.size;
      sprite.scale.setScalar(baseScale);
      sprite.userData.phase = city.phase;
      sprite.renderOrder = 3;
      spin.add(sprite);
      nodeSprites.push({ sprite, baseScale, phase: city.phase });
    });

    // Animated great-circle routes.
    const arcMeshes: {
      mesh: THREE.Mesh;
      material: THREE.ShaderMaterial;
      offset: number;
      speed: number;
      color: THREE.Color;
    }[] = [];

    ROUTES.forEach(([from, to], index) => {
      const start = latLonToVector3(from.lat, from.lon, 1.008);
      const end = latLonToVector3(to.lat, to.lon, 1.008);
      const distance = start.distanceTo(end);
      const midpoint = start
        .clone()
        .add(end)
        .normalize()
        .multiplyScalar(1 + Math.min(0.35, distance * 0.27));
      const curve = new THREE.QuadraticBezierCurve3(start, midpoint, end);
      const arcGeometry = new THREE.TubeGeometry(curve, 72, 0.0026, 5, false);
      const color = new THREE.Color(index % 3 === 0 ? "#e9f0df" : "#9fc7a4");
      const arcMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uHead: { value: 0.5 },
          uOpacity: { value: index % 2 === 0 ? 0.7 : 0.5 },
          uColor: { value: color },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uHead;
          uniform float uOpacity;
          uniform vec3 uColor;
          varying vec2 vUv;
          void main() {
            float d = vUv.x;
            float visibleTrail = smoothstep(uHead - 0.38, uHead, d) * step(d, uHead);
            float head = smoothstep(0.045, 0.0, abs(d - uHead));
            float alpha = max(0.07, visibleTrail * 0.9) + head * 0.45;
            if (alpha < 0.01) discard;
            gl_FragColor = vec4(uColor, alpha * uOpacity);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      disposableGeometries.push(arcGeometry);
      disposableMaterials.push(arcMaterial);
      const arc = new THREE.Mesh(arcGeometry, arcMaterial);
      arc.renderOrder = 2;
      spin.add(arc);
      arcMeshes.push({
        mesh: arc,
        material: arcMaterial,
        offset: index * 0.17,
        speed: 0.055 + index * 0.003,
        color,
      });
    });

    // Texture is loaded locally; no third-party runtime requests.
    const textureLoader = new THREE.TextureLoader();
    let textureReady = false;
    const landTexture = textureLoader.load(
      "/textures/earth-land-dark.png",
      (texture) => {
        texture.colorSpace = THREE.NoColorSpace;
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.needsUpdate = true;
        sphereMaterial.uniforms.uLand.value = texture;
        sphereMaterial.needsUpdate = true;
        textureReady = true;
        renderer.render(scene, camera);
        onReadyRef.current?.();
      },
      undefined,
      () => {
        onErrorRef.current?.();
      },
    );
    landTexture.colorSpace = THREE.NoColorSpace;
    disposableTextures.push(landTexture);

    let width = 0;
    let height = 0;
    const setSize = () => {
      const rect = mount.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(setSize);
    resizeObserver.observe(mount);
    setSize();

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let animationFrame = 0;
    let lastTime = performance.now();
    let inView = true;

    const tick = (now: number) => {
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      spin.rotation.y += delta * 0.052;
      spin.rotation.x = 0.015 * Math.sin(now * 0.00012);
      dust.rotation.y -= delta * 0.006;

      camera.position.x += (pointerX * 0.22 - camera.position.x) * 0.022;
      camera.position.y += ((0.05 - pointerY * 0.16) - camera.position.y) * 0.022;
      camera.lookAt(0, 0, 0);

      nodeSprites.forEach((node) => {
        const pulse = 0.82 + Math.sin(now * 0.0022 + node.phase) * 0.18;
        node.sprite.scale.setScalar(node.baseScale * pulse);
      });

      arcMeshes.forEach((arc) => {
        const phase = (now * 0.000001 + arc.offset) % 1;
        arc.material.uniforms.uHead.value = 0.12 + phase * 0.9;
      });

      if (textureReady) {
        renderer.render(scene, camera);
      }
      animationFrame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (animationFrame) return;
      lastTime = performance.now();
      animationFrame = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!animationFrame) return;
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !document.hidden) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(mount);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      disposableGeometries.forEach((geometry) => geometry.dispose());
      disposableMaterials.forEach((material) => material.dispose());
      disposableTextures.forEach((texture) => texture.dispose());
      blankTexture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="relative h-full w-full"
      aria-hidden="true"
      data-globe-canvas=""
    />
  );
}
