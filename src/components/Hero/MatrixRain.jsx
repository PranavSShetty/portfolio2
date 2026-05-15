import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function MatrixRain() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const w = mount.clientWidth;
    const h = mount.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 1000);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Canvas texture for matrix rain
    const canvas = document.createElement('canvas');
    const cols = Math.floor(w / 14);
    const rows = Math.floor(h / 14);
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const drops = Array.from({ length: cols }, () => Math.random() * -rows);
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';

    const texture = new THREE.CanvasTexture(canvas);
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 0.9 });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    let animId;
    const draw = () => {
      ctx.fillStyle = 'rgba(5,5,5,0.055)';
      ctx.fillRect(0, 0, w, h);

      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * 14;
        const yPx = y * 14;

        // Lead character bright
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold 12px JetBrains Mono, monospace`;
        ctx.fillText(char, x, yPx);

        // Trail
        ctx.fillStyle = '#00ff41';
        ctx.font = `12px JetBrains Mono, monospace`;
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, yPx - 14);
        ctx.fillStyle = 'rgba(0,255,65,0.5)';
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, yPx - 28);
        ctx.fillStyle = 'rgba(0,255,65,0.2)';
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, yPx - 42);

        drops[i]++;
        if (yPx > h && Math.random() > 0.975) drops[i] = 0;
      });

      texture.needsUpdate = true;
      renderer.render(scene, camera);
      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      const nw = mount.clientWidth;
      const nh = mount.clientHeight;
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        opacity: 0.35,
      }}
    />
  );
}
