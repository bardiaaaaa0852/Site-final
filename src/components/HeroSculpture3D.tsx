import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 224, 185, 1)');
    grad.addColorStop(0.28, 'rgba(255, 118, 32, 0.92)');
    grad.addColorStop(0.65, 'rgba(255, 78, 0, 0.28)');
    grad.addColorStop(1, 'rgba(255, 60, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function HeroSculpture3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070708, 0.055);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.2, 8.6);

    // Mandatory studio environment map for metallic/glass PBR realism
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8899b8, 0x261206, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0dc, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const orangeRimLight = new THREE.PointLight(0xff5c00, 28, 22, 1.5);
    orangeRimLight.position.set(-4.2, 2.4, 2.8);
    scene.add(orangeRimLight);

    const bottomEmberLight = new THREE.PointLight(0xff8c2b, 16, 18, 1.6);
    bottomEmberLight.position.set(3.4, -3.1, 1.6);
    scene.add(bottomEmberLight);

    // Composite 3D hero sculpture (8 distinct parts with varied PBR materials)
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const disposables: { dispose: () => void }[] = [envTarget];

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x111115,
      roughness: 0.42,
      metalness: 0.85,
    });
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a2a30,
      roughness: 0.18,
      metalness: 0.96,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
    });
    const orangeAnodizedMat = new THREE.MeshPhysicalMaterial({
      color: 0xff5c00,
      roughness: 0.22,
      metalness: 0.88,
      emissive: 0x7c2200,
      emissiveIntensity: 0.65,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });
    const amberGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xff7b24,
      emissive: 0xff4500,
      emissiveIntensity: 0.85,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: 0xffc38a,
      emissive: 0xff5c00,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.1,
    });
    disposables.push(
      obsidianMat,
      titaniumMat,
      orangeAnodizedMat,
      amberGlassMat,
      innerCoreMat
    );

    // 1. Primary outer beveled obsidian ring
    const outerRingGeo = new THREE.TorusGeometry(2.15, 0.24, 24, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, obsidianMat);
    outerRing.rotation.set(0.45, -0.35, 0.18);
    sculpture.add(outerRing);
    disposables.push(outerRingGeo);

    // 2. Interlocking brushed titanium ring
    const midRingGeo = new THREE.TorusGeometry(1.72, 0.11, 20, 96);
    const midRing = new THREE.Mesh(midRingGeo, titaniumMat);
    midRing.rotation.set(-0.68, 0.55, 0.12);
    sculpture.add(midRing);
    disposables.push(midRingGeo);

    // 3. Vivid orange glowing energy filament torus
    const filamentGeo = new THREE.TorusGeometry(1.42, 0.036, 16, 96);
    const filamentRing = new THREE.Mesh(filamentGeo, orangeAnodizedMat);
    filamentRing.rotation.set(1.15, 0.25, -0.45);
    sculpture.add(filamentRing);
    disposables.push(filamentGeo);

    // 4. Sculptural twisted torus knot ribbon
    const ribbonGeo = new THREE.TorusKnotGeometry(1.08, 0.065, 110, 14, 2, 3);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, amberGlassMat);
    sculpture.add(ribbonMesh);
    disposables.push(ribbonGeo);

    // 5. Faceted central obsidian cage (wireframe + solid accents)
    const coreShellGeo = new THREE.OctahedronGeometry(0.82, 0);
    const coreShellEdges = new THREE.EdgesGeometry(coreShellGeo);
    const coreWireMat = new THREE.LineBasicMaterial({
      color: 0xff8c38,
      transparent: true,
      opacity: 0.72,
    });
    const coreWire = new THREE.LineSegments(coreShellEdges, coreWireMat);
    sculpture.add(coreWire);
    disposables.push(coreShellGeo, coreShellEdges, coreWireMat);

    // 6. Radiant central icosahedron crystal
    const innerCoreGeo = new THREE.IcosahedronGeometry(0.52, 0);
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    sculpture.add(innerCore);
    disposables.push(innerCoreGeo);

    // 7. Three architectural fin blades orbiting the ring
    const finGeo = new THREE.BoxGeometry(0.08, 0.72, 0.22);
    const finGroup = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const fin = new THREE.Mesh(finGeo, i % 2 === 0 ? titaniumMat : orangeAnodizedMat);
      fin.position.set(Math.cos(angle) * 2.52, Math.sin(angle) * 2.52, 0);
      fin.rotation.z = angle + Math.PI / 2;
      finGroup.add(fin);
    }
    finGroup.rotation.set(0.32, 0.42, 0);
    sculpture.add(finGroup);
    disposables.push(finGeo);

    // 8. Orbital orange ember particles
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const baseRadii = new Float32Array(particleCount);
    const baseAngles = new Float32Array(particleCount);
    const baseY = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 5.8;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 6.5;
      baseRadii[i] = r;
      baseAngles[i] = theta;
      baseY[i] = y;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r - 1.2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      map: particleTex,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xff8c38,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleTex, particleMat);

    // Position sculpture nicely depending on viewport width (RTL: text is on right, sculpture left)
    const updateSculptureLayout = (w: number) => {
      if (w >= 1024) {
        sculpture.position.set(-2.35, 0.08, 0);
        sculpture.scale.setScalar(1.0);
      } else if (w >= 640) {
        sculpture.position.set(0, -0.35, -0.8);
        sculpture.scale.setScalar(0.84);
      } else {
        sculpture.position.set(0, -0.15, -1.6);
        sculpture.scale.setScalar(0.76);
      }
    };
    updateSculptureLayout(width);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer and scroll parallax targets
    const pointer = { x: 0, y: 0 };
    const damped = { x: 0, y: 0, scrollY: 0 };
    let targetScroll = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      targetScroll = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      updateSculptureLayout(nw);
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 100);
      }
    };

    const renderFrame = (elapsed: number, delta: number) => {
      damped.x = THREE.MathUtils.damp(damped.x, pointer.x, 3.2, delta);
      damped.y = THREE.MathUtils.damp(damped.y, pointer.y, 3.2, delta);
      damped.scrollY = THREE.MathUtils.damp(damped.scrollY, targetScroll, 4.0, delta);

      // Gentle cinematic sculpture choreography
      outerRing.rotation.x = 0.45 + elapsed * 0.14 + damped.y * 0.25;
      outerRing.rotation.y = -0.35 + elapsed * 0.22 + damped.x * 0.3;

      midRing.rotation.x = -0.68 - elapsed * 0.2;
      midRing.rotation.y = 0.55 + elapsed * 0.16;

      filamentRing.rotation.z = -0.45 + elapsed * 0.38;
      filamentRing.rotation.x = 1.15 + Math.sin(elapsed * 0.6) * 0.22;

      ribbonMesh.rotation.y = elapsed * 0.26;
      ribbonMesh.rotation.x = elapsed * 0.12;

      coreWire.rotation.y = -elapsed * 0.32;
      coreWire.rotation.z = elapsed * 0.18;

      innerCore.rotation.x = elapsed * 0.4;
      innerCore.rotation.y = elapsed * 0.5;
      const corePulse = 1 + Math.sin(elapsed * 1.8) * 0.06;
      innerCore.scale.setScalar(corePulse);

      finGroup.rotation.z = elapsed * 0.09;
      finGroup.rotation.y = 0.42 + damped.x * 0.18;

      sculpture.position.y =
        (window.innerWidth >= 1024 ? 0.08 : -0.2) +
        Math.sin(elapsed * 0.7) * 0.18 -
        damped.scrollY * 1.25;
      sculpture.rotation.y = damped.x * 0.22 + damped.scrollY * 0.85;
      sculpture.rotation.x = -damped.y * 0.14;

      // Subtle camera float
      camera.position.x = damped.x * 0.38;
      camera.position.y = 0.2 + damped.y * 0.24 - damped.scrollY * 0.55;
      camera.lookAt(window.innerWidth >= 1024 ? -1.4 : 0, 0, 0);

      // Rotate particles gracefully
      particles.rotation.y = elapsed * 0.045;
      particles.position.y = -damped.scrollY * 0.7;

      // Warm rim light subtle sweep
      orangeRimLight.position.x = -4.2 + Math.sin(elapsed * 0.45) * 1.2;
      orangeRimLight.position.y = 2.4 + Math.cos(elapsed * 0.35) * 0.9;

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame(0.6, 0.016);
    } else {
      const tick = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();
        renderFrame(elapsed, delta);
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = window.requestAnimationFrame(tick);
        }
      };
      tick();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/4 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff5c00]/22 blur-[120px]" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
