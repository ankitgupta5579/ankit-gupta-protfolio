import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createGlowTexture(inner: string, mid: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.3, mid);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(canvas);
}

export function CosmicBackdrop() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const starTexture = createGlowTexture(
      'rgba(255,255,255,1)',
      'rgba(196,181,253,0.75)'
    );

    // 1. Deep Background Twinkling Starfield (320 stars)
    const bgCount = 320;
    const bgPositions = new Float32Array(bgCount * 3);
    const bgColors = new Float32Array(bgCount * 3);
    const bgPalette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#C4B5FD'),
      new THREE.Color('#7DD3FC'),
      new THREE.Color('#FDE68A'),
    ];

    for (let i = 0; i < bgCount; i++) {
      bgPositions[i * 3] = (Math.random() - 0.5) * 56;
      bgPositions[i * 3 + 1] = (Math.random() - 0.5) * 38;
      bgPositions[i * 3 + 2] = -6 - Math.random() * 24;
      const c = bgPalette[i % bgPalette.length];
      bgColors[i * 3] = c.r;
      bgColors[i * 3 + 1] = c.g;
      bgColors[i * 3 + 2] = c.b;
    }

    const bgGeo = new THREE.BufferGeometry();
    bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));
    bgGeo.setAttribute('color', new THREE.BufferAttribute(bgColors, 3));
    const bgMat = new THREE.PointsMaterial({
      size: 0.24,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const bgStars = new THREE.Points(bgGeo, bgMat);
    scene.add(bgStars);

    // 2. Interactive 3D Constellation Nodes (connect near each other & to cursor)
    const nodeCount = 72;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVel: { vx: number; vy: number; vz: number }[] = [];
    const bounds = { x: 18, y: 11, z: 6 };

    for (let i = 0; i < nodeCount; i++) {
      nodePositions[i * 3] = (Math.random() - 0.5) * bounds.x * 2;
      nodePositions[i * 3 + 1] = (Math.random() - 0.5) * bounds.y * 2;
      nodePositions[i * 3 + 2] = (Math.random() - 0.5) * bounds.z * 2;
      nodeVel.push({
        vx: (Math.random() - 0.5) * 0.014,
        vy: (Math.random() - 0.5) * 0.012,
        vz: (Math.random() - 0.5) * 0.008,
      });
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const nodeMat = new THREE.PointsMaterial({
      size: 0.36,
      map: starTexture,
      color: '#A78BFA',
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    scene.add(nodePoints);

    // Dynamic constellation lines buffer
    const maxSegments = nodeCount * 10 + nodeCount;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const constellationLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(constellationLines);

    // 3. Distant 3D Glowing Ringed Planet Orb in upper-right sky
    const planetGroup = new THREE.Group();
    planetGroup.position.set(11.5, 5.2, -9);

    const planetGeo = new THREE.SphereGeometry(2.3, 48, 48);
    const planetMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uColorInner: { value: new THREE.Color('#312E81') },
        uColorRim: { value: new THREE.Color('#38BDF8') },
        uColorAccent: { value: new THREE.Color('#C084FC') },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        uniform vec3 uColorInner;
        uniform vec3 uColorRim;
        uniform vec3 uColorAccent;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.4);
          float band = smoothstep(-0.6, 0.8, vNormal.y);
          vec3 base = mix(uColorInner, uColorAccent * 0.65, band * 0.55);
          vec3 col = mix(base, uColorRim, fresnel * 0.9);
          gl_FragColor = vec4(col, 0.52 + fresnel * 0.35);
        }
      `,
    });
    const planetMesh = new THREE.Mesh(planetGeo, planetMat);
    planetGroup.add(planetMesh);

    const ringGeo = new THREE.RingGeometry(2.9, 4.3, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#A78BFA',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.35;
    ringMesh.rotation.y = 0.28;
    planetGroup.add(ringMesh);

    const outerRingGeo = new THREE.RingGeometry(4.5, 4.68, 72);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: '#38BDF8',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const outerRingMesh = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRingMesh.rotation.copy(ringMesh.rotation);
    planetGroup.add(outerRingMesh);

    scene.add(planetGroup);

    // 4. Shooting Stars
    const shootingGeo = new THREE.BufferGeometry();
    const shootPos = new Float32Array(6);
    shootingGeo.setAttribute('position', new THREE.BufferAttribute(shootPos, 3));
    const shootingMat = new THREE.LineBasicMaterial({
      color: '#BAE6FD',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const shootingStar = new THREE.Line(shootingGeo, shootingMat);
    scene.add(shootingStar);

    let shootState = {
      active: false,
      x: 0,
      y: 0,
      z: -4,
      vx: -0.45,
      vy: -0.22,
      life: 0,
      nextSpawn: 1.5,
    };

    // Mouse tracking in 3D world space
    const mouseWorld = new THREE.Vector3(999, 999, 0);
    let camTargetX = 0;
    let camTargetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const ndcX = (e.clientX / window.innerWidth) * 2 - 1;
      const ndcY = -(e.clientY / window.innerHeight) * 2 + 1;
      camTargetX = ndcX * 1.1;
      camTargetY = ndcY * 0.7;

      const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
      const dir = vec.sub(camera.position).normalize();
      const dist = -camera.position.z / dir.z;
      mouseWorld.copy(camera.position).add(dir.multiplyScalar(dist));
    };

    const onPointerLeave = () => {
      mouseWorld.set(999, 999, 0);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle camera parallax
      camera.position.x += (camTargetX - camera.position.x) * 0.04;
      camera.position.y += (camTargetY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      // Slow cosmos drift & planet spin
      bgStars.rotation.y = t * 0.012;
      planetMesh.rotation.y = t * 0.12;
      planetGroup.position.y = 5.2 + Math.sin(t * 0.45) * 0.25;

      // Update constellation nodes
      const posAttr = nodeGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < nodeCount; i++) {
        let nx = posAttr.getX(i) + nodeVel[i].vx;
        let ny = posAttr.getY(i) + nodeVel[i].vy;
        let nz = posAttr.getZ(i) + nodeVel[i].vz;

        if (nx > bounds.x || nx < -bounds.x) nodeVel[i].vx *= -1;
        if (ny > bounds.y || ny < -bounds.y) nodeVel[i].vy *= -1;
        if (nz > bounds.z || nz < -bounds.z) nodeVel[i].vz *= -1;

        nx = Math.max(-bounds.x, Math.min(bounds.x, nx));
        ny = Math.max(-bounds.y, Math.min(bounds.y, ny));
        nz = Math.max(-bounds.z, Math.min(bounds.z, nz));

        posAttr.setXYZ(i, nx, ny, nz);
      }
      posAttr.needsUpdate = true;

      // Build constellation line segments
      let segIdx = 0;
      const connectDistSq = 4.6 * 4.6;
      const mouseDistSq = 5.8 * 5.8;

      for (let i = 0; i < nodeCount; i++) {
        const ax = posAttr.getX(i);
        const ay = posAttr.getY(i);
        const az = posAttr.getZ(i);

        // Node-to-node links
        for (let j = i + 1; j < nodeCount; j++) {
          if (segIdx >= maxSegments) break;
          const bx = posAttr.getX(j);
          const by = posAttr.getY(j);
          const bz = posAttr.getZ(j);
          const dSq = (ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2;

          if (dSq < connectDistSq) {
            const alpha = 1 - Math.sqrt(dSq) / 4.6;
            const p = segIdx * 6;
            linePositions[p] = ax;
            linePositions[p + 1] = ay;
            linePositions[p + 2] = az;
            linePositions[p + 3] = bx;
            linePositions[p + 4] = by;
            linePositions[p + 5] = bz;

            lineColors[p] = 0.55 * alpha;
            lineColors[p + 1] = 0.36 * alpha;
            lineColors[p + 2] = 0.96 * alpha;
            lineColors[p + 3] = 0.22 * alpha;
            lineColors[p + 4] = 0.74 * alpha;
            lineColors[p + 5] = 0.98 * alpha;
            segIdx++;
          }
        }

        // Interactive cursor-to-node cyan links
        if (segIdx < maxSegments && mouseWorld.x < 100) {
          const mdSq = (ax - mouseWorld.x) ** 2 + (ay - mouseWorld.y) ** 2;
          if (mdSq < mouseDistSq) {
            const alpha = 1 - Math.sqrt(mdSq) / 5.8;
            const p = segIdx * 6;
            linePositions[p] = ax;
            linePositions[p + 1] = ay;
            linePositions[p + 2] = az;
            linePositions[p + 3] = mouseWorld.x;
            linePositions[p + 4] = mouseWorld.y;
            linePositions[p + 5] = 0;

            lineColors[p] = 0.22 * alpha;
            lineColors[p + 1] = 0.85 * alpha;
            lineColors[p + 2] = 1.0 * alpha;
            lineColors[p + 3] = 0.75 * alpha;
            lineColors[p + 4] = 0.52 * alpha;
            lineColors[p + 5] = 1.0 * alpha;
            segIdx++;
          }
        }
      }

      lineGeo.setDrawRange(0, segIdx * 2);
      (lineGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (lineGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;

      // Update shooting star
      if (!shootState.active && t > shootState.nextSpawn) {
        shootState = {
          active: true,
          x: 6 + Math.random() * 12,
          y: 5 + Math.random() * 5,
          z: -4 - Math.random() * 4,
          vx: -0.42 - Math.random() * 0.2,
          vy: -0.18 - Math.random() * 0.12,
          life: 1.0,
          nextSpawn: t + 3.8 + Math.random() * 4.0,
        };
      }

      if (shootState.active) {
        shootState.x += shootState.vx;
        shootState.y += shootState.vy;
        shootState.life -= 0.025;

        const sAttr = shootingGeo.getAttribute('position') as THREE.BufferAttribute;
        sAttr.setXYZ(0, shootState.x, shootState.y, shootState.z);
        sAttr.setXYZ(
          1,
          shootState.x - shootState.vx * 5.5,
          shootState.y - shootState.vy * 5.5,
          shootState.z
        );
        sAttr.needsUpdate = true;
        shootingMat.opacity = Math.max(0, shootState.life * 0.9);

        if (shootState.life <= 0) {
          shootState.active = false;
          shootingMat.opacity = 0;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      bgGeo.dispose();
      bgMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      planetGeo.dispose();
      planetMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      shootingGeo.dispose();
      shootingMat.dispose();
      starTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060711] no-print"
    >
      {/* Subtle deep-space ambient radial gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 78% 18%, rgba(99, 102, 241, 0.16), transparent 42%), radial-gradient(circle at 18% 72%, rgba(124, 58, 237, 0.14), transparent 45%)',
        }}
      />
      <div ref={mountRef} className="h-full w-full" />
    </div>
  );
}
