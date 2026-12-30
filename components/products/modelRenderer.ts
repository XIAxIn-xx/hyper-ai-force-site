// Packed GLB geometry. Each 16-byte vertex stores signed XYZ, normal, RGB
// (or decal UV and texture index) and roughness. Indices follow as uint32.
const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 material;
uniform vec4 camera;
out vec3 n;
out vec4 paint;
vec3 rotate(vec3 p) {
  float a=camera.x,b=camera.y;
  vec3 q=vec3(cos(a)*p.x-sin(a)*p.z,p.y,sin(a)*p.x+cos(a)*p.z);
  return vec3(q.x,cos(b)*q.y-sin(b)*q.z,sin(b)*q.y+cos(b)*q.z);
}
void main(){
  vec3 p=rotate(position);
  gl_Position=vec4(p.xy*camera.zw,-p.z*.95,1.);
  n=rotate(normal);
  paint=material;
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 n;
in vec4 paint;
uniform sampler2D logo,brand;
out vec4 pixel;
void main(){
  vec3 N=normalize(n);
  vec3 base=paint.rgb;
  float r=paint.a;
  if(r<.001){
    vec4 ink=base.b<.5?texture(logo,base.xy):texture(brand,base.xy);
    if(ink.a<.45) discard;
    base=ink.rgb;
    r=.55;
  }
  vec3 L=normalize(vec3(-.55,.85,.7));
  vec3 V=vec3(0.,0.,1.);
  float key=max(dot(N,L),0.);
  float rim=pow(1.-abs(N.z),3.);
  float spec=pow(max(dot(N,normalize(L+V)),0.),mix(120.,8.,r));
  vec3 R=reflect(-V,N);
  float strip=smoothstep(.72,.86,R.y)*(1.-smoothstep(.91,.97,R.y));
  vec3 color=base*(.61+.58*key+.19*N.y)
    +vec3(.79,.9,1.)*(rim*.23+.34*spec*(1.-r)+strip*.21*(1.-r));
  pixel=vec4(color,1.);
}`;

async function asset(name: string, signal: AbortSignal) {
  const response = await fetch("/models/" + name, { signal });
  if (!response.ok || !response.body) throw Error(name);
  return response;
}

export async function createRenderer(canvas: HTMLCanvasElement, name: string, signal: AbortSignal) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl || !window.DecompressionStream) throw Error("WebGL2 unavailable");
  signal.addEventListener("abort", () => gl.getExtension("WEBGL_lose_context")?.loseContext(), { once: true });
  const [data, ...images] = await Promise.all([
    asset(name + ".bin", signal).then(res => new Response(res.body!.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),
    ...[0, 1].map(async i => name === "sphere" || name === "platform" ? null : createImageBitmap(await (await asset("decal" + i + ".png", signal)).blob()))
  ] as const);
  signal.throwIfAborted();
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program) || "Shader error");
  gl.useProgram(program);
  images.forEach((image, i) => {
    if (!image) return;
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(gl.getUniformLocation(program, i ? "brand" : "logo"), i);
    image.close();
  });
  const end = 4 + new Uint32Array(data, 0, 1)[0] * 16;
  const indices = new Uint32Array(data, end);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(data, 4, end - 4), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  [gl.SHORT, gl.BYTE, gl.UNSIGNED_BYTE].forEach((type, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, i === 2 ? 4 : 3, type, true, 16, [0, 6, 9][i]);
  });
  gl.enable(gl.DEPTH_TEST);
  const camera = gl.getUniformLocation(program, "camera");
  const count = indices.length;
  return (yaw: number, pitch: number, zoom: number) => {
    const ratio = Math.min(devicePixelRatio, 2, 1600 / canvas.clientWidth);
    const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const size = Math.min(w, h) * zoom * (name === "sphere" ? .8 : 1.02);
    gl.uniform4f(camera, yaw, pitch, size / w, size / h);
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
  };
}
