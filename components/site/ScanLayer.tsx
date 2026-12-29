"use client";

import { useEffect, useRef, useState } from "react";

// Shade the actual frame. The source stays visible while the GPU is idle or unavailable.
const fragment = `
precision highp float;
uniform sampler2D frame;
uniform vec2 size, crop;
uniform float sweep, fade;
float luma(vec2 p) {
  return dot(texture2D(frame, p).rgb, vec3(.2126,.7152,.0722));
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  float scan = (px.x + (px.y-size.y*.5)*.11)/size.x - sweep;
  float amount = .94 * fade * (1. - smoothstep(.02,.37,abs(scan+.07)));
  if (amount < .003) discard;
  vec2 uv = (px/size-.5)*crop+.5;
  vec2 d = 1.65*crop/size;
  vec2 gradient = vec2(luma(uv+d*vec2(1,0))-luma(uv-d*vec2(1,0)),
                       luma(uv+d*vec2(0,1))-luma(uv-d*vec2(0,1)));
  float edge = smoothstep(.045,.32,length(gradient));
  vec2 grid = mod(px,5.)-2.5;
  float dots = 1.-smoothstep(.35,1.6,length(grid));
  float beam = 1.-smoothstep(.0,2.2,abs(scan)*size.x);
  vec3 orange = vec3(1.,.46,.16);
  vec3 ice = vec3(.63,.88,1.);
  vec3 base = texture2D(frame,uv).rgb;
  vec3 color = mix(base,vec3(.012,.066,.12),.88);
  color += ice*(edge*1.12+dots*(.26+.72*luma(uv))) + orange*(1.45*beam+.75*edge*dots+.19*exp(-abs(scan)*60.));
  gl_FragColor = vec4(color, amount * texture2D(frame,uv).a);
}`;

export function ScanLayer({ index }: { index?: number }) {
  const [near,setNear] = useState(false);
  const host = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const parent = host.current?.parentElement;
    if (!parent || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect(); }
    }, {rootMargin:"120px"});
    observer.observe(parent);
    return () => observer.disconnect();
  },[]);
  return near ? <ImageScan index={index}/> : <span ref={host} hidden />;
}

function ImageScan({index}:{index?:number}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const media = host.querySelector("img");
    if (!media) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const program = gl.createProgram()!;
    function attach(type: number, source: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      gl!.attachShader(program, shader);
      gl!.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, "attribute vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }");
    attach(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const uniform = (key: string) => gl.getUniformLocation(program, key);
    const size = uniform("size"), crop = uniform("crop");
    const sweep = uniform("sweep"), fade = uniform("fade");
    let visible = false, uploaded = false, raf = 0, last = 0, start = 0, moved = 0;
    let timer = 0;
    const wake = () => {
      if (!raf && visible && !reduced.matches && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const scroll = () => {
      if (!visible) return;
      moved = performance.now();
      wake();
    };
    function draw(now: number) {
      raf = 0;
      if (!gl || !media || !visible || reduced.matches) return;
      if (now - last < 40) return wake();
      last = now;
      const w = media.naturalWidth;
      const h = media.naturalHeight;
      if (!w) return;
      if (!start) start = now;
      const rect = canvas.getBoundingClientRect();
      const width = Math.min(1280, Math.round(rect.width));
      const height = Math.round(width * rect.height / rect.width);
      if (!width || !height) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      const progress = (innerHeight - rect.top) / (innerHeight + rect.height);
      const travel = (progress - .12) * 3.4;
      const elapsed = now - start;
      const cycle = index === undefined ? 0 : (elapsed - 410 * index) % 9400;
      const line = index !== undefined ? -.42 + cycle/2350*1.94 : travel;
      const intensity = index !== undefined ? 1 : Math.min(1, Math.max(0, 1.35 - (now - moved) / 640));
      const scanning = intensity > 0 && line > -.46 && line < 1.46;
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (scanning) {
        if (!uploaded) {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, media);
          uploaded = true;
        }
        const aspect = width / height / (w / h);
        gl.uniform2f(size, width, height);
        gl.uniform2f(crop, Math.min(1,aspect), Math.min(1,1/aspect));
        gl.uniform1f(sweep, line);
        gl.uniform1f(fade, intensity);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (scanning || (index !== undefined && cycle < 2400)) wake();
      else if (index !== undefined) {
        window.clearTimeout(timer);
        timer = window.setTimeout(wake, 9400 - cycle);
      }
    }
    const sync = () => {
      if (visible && !document.hidden) {
        moved = performance.now();
        wake();
        return;
      }
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(host);
    media.addEventListener("load", wake);
    document.addEventListener("visibilitychange", sync);
    if (index === undefined) window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      observer.disconnect();
      media.removeEventListener("load", wake);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", wake);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [index]);
  return <canvas className="scan-layer" aria-hidden="true" ref={ref} />;
}
