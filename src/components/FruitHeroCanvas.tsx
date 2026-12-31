import { useEffect, useRef, useState } from 'react';
import { IMAGES } from '../data/content';

interface FruitHeroCanvasProps {
  className?: string;
}

const FULLSCREEN_VS = `#version 300 es
  void main() {
    vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
    gl_Position = vec4(p, 0.0, 1.0);
  }
`;

const BG_FS = `#version 300 es
  precision highp float;
  uniform vec2 uRes;
  uniform vec2 uLight;
  out vec4 fragColor;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    uv.y = 1.0 - uv.y;
    vec2 d = (uv - uLight) * vec2(1.05, 1.2);
    float dist = length(d);
    vec3 cream = vec3(0.9725, 0.9451, 0.8902); // #F8F1E3
    vec3 warmEdge = vec3(0.933, 0.894, 0.812);
    vec3 citrusTint = vec3(0.955, 0.916, 0.822);
    vec3 col = mix(citrusTint, cream, smoothstep(0.0, 0.55, dist));
    col = mix(col, warmEdge, smoothstep(0.55, 1.25, dist) * 0.55);
    float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
    fragColor = vec4(clamp(col + dither, 0.0, 1.0), 1.0);
  }
`;

const SHADOW_VS = `#version 300 es
  layout(location = 0) in vec2 aQuad;
  uniform vec2 uRes;
  uniform vec2 uCenter;
  uniform vec2 uRadii;
  out vec2 vLocal;
  void main() {
    vLocal = aQuad;
    vec2 p = uCenter + aQuad * uRadii;
    vec2 clip = (p / uRes) * 2.0 - 1.0;
    clip.y = -clip.y;
    gl_Position = vec4(clip, 0.0, 1.0);
  }
`;

const SHADOW_FS = `#version 300 es
  precision highp float;
  in vec2 vLocal;
  uniform vec3 uColor;
  uniform float uAlpha;
  out vec4 fragColor;
  void main() {
    float d = length(vLocal);
    if (d >= 1.0) discard;
    float a = pow(1.0 - d, 1.85) * uAlpha;
    fragColor = vec4(uColor * a, a);
  }
`;

/* Curved 12x12 mesh for sculptural 3D-feel depth tilt & parallax */
const SCULPT_VS = `#version 300 es
  layout(location = 0) in vec2 aUv;
  uniform vec2 uRes;
  uniform vec2 uPos;
  uniform vec2 uSize;
  uniform vec2 uTilt;
  uniform float uRot;
  uniform float uTime;
  out vec2 vUv;
  out float vShade;

  vec3 rotX(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  }
  vec3 rotY(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  }
  vec3 rotZ(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
  }

  void main() {
    vUv = aUv;
    vec2 c = aUv - 0.5;
    float r2 = dot(c, c);
    float dome = (0.28 - r2) * 0.22 * min(uSize.x, uSize.y);
    float breathe = sin(uTime * 0.9 + aUv.y * 2.8) * 3.5;
    vec3 p = vec3(c.x * uSize.x, c.y * uSize.y, dome + breathe);
    p = rotZ(rotY(rotX(p, uTilt.y), uTilt.x), uRot);
    float persp = 1.0 / max(0.45, 1.0 - p.z / 1600.0);
    vec2 screen = uPos + p.xy * persp;
    vec2 clip = (screen / uRes) * 2.0 - 1.0;
    clip.y = -clip.y;
    gl_Position = vec4(clip, 0.0, 1.0);
    vShade = clamp(1.0 + (c.x * uTilt.x - c.y * uTilt.y) * 0.22, 0.94, 1.06);
  }
`;

/* Seamless studio cream-backdrop blend + soft chroma/edge feathering so fruit pops off #F8F1E3 */
const SCULPT_FS = `#version 300 es
  precision highp float;
  in vec2 vUv;
  in float vShade;
  uniform sampler2D uTex;
  uniform vec3 uKeyColor;
  uniform float uAlpha;
  out vec4 fragColor;

  void main() {
    vec3 col = texture(uTex, vUv).rgb;
    vec3 diff = abs(col - uKeyColor);
    float colorDist = length(diff);
    float chroma = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);

    // Conservative studio-cream removal: only removes near-identical low-chroma studio backdrop pixels
    // so ripe yellow bananas and bright mango highlights stay 100% solid and sharp.
    float bgMask = smoothstep(0.030, 0.092, colorDist + max(0.0, chroma - 0.13) * 0.85);

    // Extra soft feather near image perimeter so rectangular edge never shows
    float edgeX = smoothstep(0.0, 0.10, min(vUv.x, 1.0 - vUv.x));
    float edgeY = smoothstep(0.0, 0.06, min(vUv.y, 1.0 - vUv.y));
    float a = bgMask * edgeX * edgeY * uAlpha;

    // Gentle warm light shift from tilt
    vec3 shaded = clamp(col * vShade, 0.0, 1.0);
    fragColor = vec4(shaded * a, a);
  }
`;

/* Real cropped photorealistic fruit accent sprites orbiting softly around the main sculpture */
const ORB_VS = `#version 300 es
  layout(location = 0) in vec2 aQuad;
  uniform vec2 uRes;
  uniform vec2 uPos;
  uniform float uSize;
  uniform float uRot;
  uniform vec4 uUvRect;
  out vec2 vLocal;
  out vec2 vUv;
  void main() {
    vLocal = aQuad;
    vec2 u01 = aQuad * 0.5 + 0.5;
    vUv = mix(uUvRect.xy, uUvRect.zw, u01);
    float c = cos(uRot), s = sin(uRot);
    vec2 p = uPos + vec2(aQuad.x * c - aQuad.y * s, aQuad.x * s + aQuad.y * c) * uSize;
    vec2 clip = (p / uRes) * 2.0 - 1.0;
    clip.y = -clip.y;
    gl_Position = vec4(clip, 0.0, 1.0);
  }
`;

const ORB_FS = `#version 300 es
  precision highp float;
  in vec2 vLocal;
  in vec2 vUv;
  uniform sampler2D uTex;
  uniform vec3 uKeyColor;
  uniform float uAlpha;
  out vec4 fragColor;
  void main() {
    float r = length(vLocal);
    if (r >= 1.0) discard;
    vec3 col = texture(uTex, vUv).rgb;
    float colorDist = length(col - uKeyColor);
    float chroma = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
    float isFruit = smoothstep(0.032, 0.11, colorDist + max(0.0, chroma - 0.11) * 0.75);
    float softDisc = 1.0 - smoothstep(0.45, 0.98, r);
    float a = isFruit * softDisc * uAlpha;
    fragColor = vec4(col * a, a);
  }
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

function createProgram(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compileShader(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compileShader(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  return p;
}

// Hand-picked sub-rectangles inside hero_fruit_sculpture_1798614107295.jpg (real photographic fruit accents)
const DRIFT_ORBS = [
  // Citrus leaf upper-left
  { uv: [0.27, 0.25, 0.43, 0.34], ox: -0.44, oy: -0.26, size: 0.105, depth: 1.5, phase: 0.2, freq: 0.44 },
  // Golden mango upper-right
  { uv: [0.43, 0.08, 0.62, 0.22], ox: 0.39, oy: -0.34, size: 0.115, depth: 1.25, phase: 1.6, freq: 0.36 },
  // Vibrant orange left-mid
  { uv: [0.33, 0.31, 0.48, 0.43], ox: -0.48, oy: 0.12, size: 0.11, depth: 1.7, phase: 2.9, freq: 0.41 },
  // Red apple cheek right-mid
  { uv: [0.41, 0.48, 0.58, 0.61], ox: 0.46, oy: 0.08, size: 0.105, depth: 1.35, phase: 4.1, freq: 0.39 },
  // Ripe strawberry lower-left
  { uv: [0.39, 0.74, 0.49, 0.84], ox: -0.36, oy: 0.35, size: 0.09, depth: 1.85, phase: 5.1, freq: 0.48 },
  // Dark leaf lower-right
  { uv: [0.56, 0.70, 0.69, 0.79], ox: 0.38, oy: 0.32, size: 0.10, depth: 1.5, phase: 0.9, freq: 0.33 },
];

export default function FruitHeroCanvas({ className = '' }: FruitHeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: true,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const bgProg = createProgram(gl, FULLSCREEN_VS, BG_FS);
    const bgRes = gl.getUniformLocation(bgProg, 'uRes');
    const bgLight = gl.getUniformLocation(bgProg, 'uLight');

    const shProg = createProgram(gl, SHADOW_VS, SHADOW_FS);
    const shRes = gl.getUniformLocation(shProg, 'uRes');
    const shCenter = gl.getUniformLocation(shProg, 'uCenter');
    const shRadii = gl.getUniformLocation(shProg, 'uRadii');
    const shColor = gl.getUniformLocation(shProg, 'uColor');
    const shAlpha = gl.getUniformLocation(shProg, 'uAlpha');

    const scProg = createProgram(gl, SCULPT_VS, SCULPT_FS);
    const scRes = gl.getUniformLocation(scProg, 'uRes');
    const scPos = gl.getUniformLocation(scProg, 'uPos');
    const scSize = gl.getUniformLocation(scProg, 'uSize');
    const scTilt = gl.getUniformLocation(scProg, 'uTilt');
    const scRot = gl.getUniformLocation(scProg, 'uRot');
    const scTime = gl.getUniformLocation(scProg, 'uTime');
    const scTex = gl.getUniformLocation(scProg, 'uTex');
    const scKey = gl.getUniformLocation(scProg, 'uKeyColor');
    const scAlpha = gl.getUniformLocation(scProg, 'uAlpha');

    const orbProg = createProgram(gl, ORB_VS, ORB_FS);
    const orbRes = gl.getUniformLocation(orbProg, 'uRes');
    const orbPos = gl.getUniformLocation(orbProg, 'uPos');
    const orbSize = gl.getUniformLocation(orbProg, 'uSize');
    const orbRot = gl.getUniformLocation(orbProg, 'uRot');
    const orbUv = gl.getUniformLocation(orbProg, 'uUvRect');
    const orbTex = gl.getUniformLocation(orbProg, 'uTex');
    const orbKey = gl.getUniformLocation(orbProg, 'uKeyColor');
    const orbAlpha = gl.getUniformLocation(orbProg, 'uAlpha');

    const emptyVao = gl.createVertexArray();

    // Unit quad for shadow & floating orbs
    const quadVao = gl.createVertexArray();
    gl.bindVertexArray(quadVao);
    const qBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, qBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    // Curved 12x12 mesh for sculptural depth warp
    const meshVao = gl.createVertexArray();
    gl.bindVertexArray(meshVao);
    const N = 12;
    const verts: number[] = [];
    const idx: number[] = [];
    for (let y = 0; y <= N; y++) {
      for (let x = 0; x <= N; x++) {
        verts.push(x / N, y / N);
      }
    }
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i0 = y * (N + 1) + x;
        const i1 = i0 + 1;
        const i2 = i0 + (N + 1);
        const i3 = i2 + 1;
        idx.push(i0, i2, i1, i1, i2, i3);
      }
    }
    const mv = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, mv);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const mi = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mi);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null);

    let W = 0;
    let H = 0;
    let dpr = 1;
    let imgAspect = 0.75;
    let texReady = false;
    let keyCol: [number, number, number] = [0.945, 0.902, 0.824];

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([248, 241, 227, 255])
    );

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      // Sample studio background color directly from top-left & top-right corners for exact matte matching
      try {
        const sample = document.createElement('canvas');
        sample.width = 16;
        sample.height = 16;
        const sctx = sample.getContext('2d');
        if (sctx) {
          sctx.drawImage(img, 0, 0, 16, 16);
          const p1 = sctx.getImageData(1, 1, 1, 1).data;
          const p2 = sctx.getImageData(14, 1, 1, 1).data;
          keyCol = [
            ((p1[0] + p2[0]) * 0.5) / 255,
            ((p1[1] + p2[1]) * 0.5) / 255,
            ((p1[2] + p2[2]) * 0.5) / 255,
          ];
        }
      } catch {
        // Keep default warm studio key color
      }
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      texReady = true;
    };
    img.onerror = () => setFallback(true);
    img.src = IMAGES.heroSculpture;

    // Pointer parallax state
    let targetPx = 0;
    let targetPy = 0;
    let curPx = 0;
    let curPy = 0;
    let introAlpha = reduceMotion ? 1 : 0;

    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      targetPy = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    };
    const onPointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const resize = (cw: number, ch: number) => {
      if (cw <= 0 || ch <= 0) return;
      W = cw;
      H = ch;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
    };

    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        resize(e.contentRect.width, e.contentRect.height);
      }
    });
    ro.observe(container);
    resize(container.clientWidth, container.clientHeight);

    let rafId = 0;
    let lastMs = performance.now();
    const startMs = lastMs;

    const render = (ms: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ms - lastMs) / 1000));
      lastMs = ms;
      const t = reduceMotion ? 0 : (ms - startMs) / 1000;

      // Smooth pointer lerp
      const lerp = 1 - Math.exp(-dt * 4.5);
      curPx += (targetPx - curPx) * lerp;
      curPy += (targetPy - curPy) * lerp;

      if (texReady && introAlpha < 1) {
        introAlpha = Math.min(1, introAlpha + dt * 1.35);
      }

      if (W > 0 && H > 0) {
        gl.viewport(0, 0, canvas.width, canvas.height);

        // Background cream glow following pointer softly
        gl.useProgram(bgProg);
        gl.bindVertexArray(emptyVao);
        gl.uniform2f(bgRes, canvas.width, canvas.height);
        const isWide = W >= 900;
        const baseX = isWide ? 0.69 : 0.5;
        const baseY = isWide ? 0.48 : 0.44;
        gl.uniform2f(bgLight, baseX + curPx * 0.05, baseY + curPy * 0.04);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // Compute sculpture framing
        const scH = isWide ? Math.min(H * 0.88, W * 0.62) : Math.min(H * 0.78, W * 1.18);
        const scW = scH * imgAspect;
        const cx = (isWide ? W * 0.71 : W * 0.5) + curPx * (isWide ? 18 : 10);
        const bob = reduceMotion ? 0 : Math.sin(t * 0.75) * 9;
        const cy = (isWide ? H * 0.49 : H * 0.47) + bob + curPy * (isWide ? 14 : 8);

        // Ground shadow shifting opposite to floating height & pointer
        gl.useProgram(shProg);
        gl.bindVertexArray(quadVao);
        gl.uniform2f(shRes, W, H);
        gl.uniform2f(shCenter, cx - curPx * 10, (isWide ? H * 0.895 : H * 0.88) - bob * 0.15);
        const shadowScale = 1 - bob * 0.008;
        gl.uniform2f(shRadii, scW * 0.36 * shadowScale, Math.max(14, scH * 0.038 * shadowScale));
        gl.uniform3f(shColor, 0.22, 0.16, 0.08);
        gl.uniform1f(shAlpha, (texReady ? 0.18 : 0) * introAlpha);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        if (texReady) {
          // Back drifting photographic fruit orbs
          gl.useProgram(orbProg);
          gl.bindVertexArray(quadVao);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.uniform1i(orbTex, 0);
          gl.uniform2f(orbRes, W, H);
          gl.uniform3f(orbKey, keyCol[0], keyCol[1], keyCol[2]);

          for (let i = 0; i < DRIFT_ORBS.length; i++) {
            const o = DRIFT_ORBS[i];
            const driftX = reduceMotion ? 0 : Math.sin(t * o.freq + o.phase) * 14;
            const driftY = reduceMotion ? 0 : Math.cos(t * o.freq * 0.82 + o.phase) * 12;
            const ox = cx + o.ox * scW + driftX + curPx * 24 * o.depth;
            const oy = cy + o.oy * scH + driftY + curPy * 18 * o.depth;
            const rot = reduceMotion ? o.phase * 0.12 : Math.sin(t * o.freq * 0.55 + o.phase) * 0.24;
            const sz = o.size * scH * 0.5;
            gl.uniform2f(orbPos, ox, oy);
            gl.uniform1f(orbSize, sz);
            gl.uniform1f(orbRot, rot);
            gl.uniform4f(orbUv, o.uv[0], o.uv[1], o.uv[2], o.uv[3]);
            gl.uniform1f(orbAlpha, 0.88 * introAlpha);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }

          // Main 3D-tilt curved sculpture
          gl.useProgram(scProg);
          gl.bindVertexArray(meshVao);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.uniform1i(scTex, 0);
          gl.uniform2f(scRes, W, H);
          gl.uniform2f(scPos, cx, cy);
          gl.uniform2f(scSize, scW, scH);
          const sway = reduceMotion ? 0 : Math.sin(t * 0.55) * 0.014;
          gl.uniform2f(scTilt, curPx * 0.16, -curPy * 0.12);
          gl.uniform1f(scRot, sway + curPx * 0.025);
          gl.uniform1f(scTime, t);
          gl.uniform3f(scKey, keyCol[0], keyCol[1], keyCol[2]);
          gl.uniform1f(scAlpha, introAlpha);
          gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      gl.deleteTexture(tex);
      gl.deleteBuffer(qBuf);
      gl.deleteBuffer(mv);
      gl.deleteBuffer(mi);
      gl.deleteVertexArray(emptyVao);
      gl.deleteVertexArray(quadVao);
      gl.deleteVertexArray(meshVao);
      gl.deleteProgram(bgProg);
      gl.deleteProgram(shProg);
      gl.deleteProgram(scProg);
      gl.deleteProgram(orbProg);
    };
  }, []);

  if (fallback) {
    return (
      <div className={`relative w-full h-full flex items-center justify-end pr-6 ${className}`}>
        <img
          src={IMAGES.heroSculpture}
          alt="Artistic arrangement of fresh mangoes, apples, oranges, grapes, bananas, and strawberries"
          className="max-h-[84%] w-auto object-contain select-none"
          draggable={false}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative w-full h-full ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
