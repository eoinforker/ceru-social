// Shared helpers for every picture. Pages set window.ready to a promise when they need time.
const K = (() => {
  const W = innerWidth, H = innerHeight;
  const kind = W / H > 1.2 ? "wide" : H / W > 1.5 ? "story" : H / W > 1.1 ? "tall" : "square";
  document.documentElement.classList.add(kind);
  const CREW = ["A1","B1","D1","E1","F1","G1","H1","H2","I1","J1","K2","L2","M1","N1","O1","P3","Q1","R3","S2","T1"];
  const mark = (color = "currentColor", nose = "#ff8a4c") => `<svg viewBox="2 4 60 56" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 22 L16 10 L8 26.8 V30 L32 54 L56 30 V26.8 L48 10 L40 22" stroke="${color}" stroke-width="8"/><path d="M18.8 29.6 q3.2 3 6.4 0 M38.8 29.6 q3.2 3 6.4 0" stroke="${color}" stroke-width="4"/><path d="M28.8 40.8 H35.2 L32 45 Z" fill="${nose}" stroke="${nose}" stroke-width="2.8"/></svg>`;
  document.querySelectorAll("[data-lockup]").forEach((el) => { el.classList.add("lockup"); el.innerHTML = `${mark(el.dataset.lockup || "currentColor")}<span>ceruden</span>`; });
  document.querySelectorAll("[data-mark]").forEach((el) => { el.innerHTML = mark(el.dataset.mark || "currentColor"); });

  const TONES = {
    sky: [[0.016, 0.25, 0.4], [0.05, 0.5, 0.75], [0.3, 0.8, 1]],
    deep: [[0.01, 0.1, 0.17], [0.03, 0.27, 0.41], [0.16, 0.6, 0.84]],
    ember: [[0.4, 0.1, 0.03], [0.78, 0.29, 0.1], [1, 0.58, 0.3]],
    dusk: [[0.14, 0.1, 0.38], [0.36, 0.29, 0.74], [0.7, 0.62, 1]],
    gold: [[0.66, 0.38, 0.04], [0.92, 0.64, 0.14], [1, 0.88, 0.5]],
    pine: [[0.02, 0.2, 0.13], [0.07, 0.42, 0.27], [0.42, 0.82, 0.58]],
    rose: [[0.34, 0.07, 0.2], [0.68, 0.19, 0.4], [1, 0.58, 0.72]],
    night: [[0.022, 0.04, 0.06], [0.05, 0.1, 0.16], [0.18, 0.4, 0.58]],
    cream: [[0.72, 0.68, 0.59], [0.92, 0.89, 0.82], [1, 0.99, 0.95]],
  };
  const VERT = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  // Height map in, lit plaster out: a slope light, a soft cast shadow and a glint.
  const FRAG = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 r,l;uniform float dep,rad,amb;uniform vec3 lo,mid,hi;
float h(vec2 u){return texture2D(t,u).r;}
float n(vec2 u){return fract(sin(dot(u,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 u=vec2(v.x,1.-v.y);vec2 e=1.5/r;vec2 px=u*r;float m=max(r.x,r.y);
float a=h(u);vec2 g=vec2(h(u+vec2(e.x,0.))-h(u-vec2(e.x,0.)),h(u+vec2(0.,e.y))-h(u-vec2(0.,e.y)));
vec3 N=normalize(vec3(-g*dep*3.,1.));
vec2 d=(l*r-px);float dist=length(d)/m;
vec3 L=normalize(vec3(d/m,.42));
float lamp=exp(-dist*dist*rad);
float occ=0.;vec2 dir=normalize(d);
for(int i=1;i<26;i++){float s=float(i)*m*.0011*(1.+n(px)*.25);float lift=h(u+dir*s/r)-a-float(i)*.036;occ=max(occ,lift*(1.-float(i)/30.));}
float dif=max(dot(N,L),0.)/max(L.z,.35);
float spec=pow(max(dot(N,normalize(L+vec3(0.,0.,1.))),0.),36.);
vec3 c=mix(lo,mid,smoothstep(1.25,.05,dist*1.15));
c=mix(c,hi,lamp*.6);
c*=amb+(1.-amb)*dif;c*=1.-clamp(occ*1.25,0.,.55);
c+=mix(hi,vec3(1.),.55)*spec*min(length(g)*6.,1.)*(.12+lamp*.5);
c+=a*.03;c+=(n(px)-.5)*.02;gl_FragColor=vec4(c,1.);}`;
  const relief = (el, o = {}) => {
    const S = o.scale || 2, w = Math.round((el.clientWidth || W) * S), h = Math.round((el.clientHeight || H) * S);
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h; canvas.className = "fill";
    const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, alpha: false });
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { throw new Error(gl.getShaderInfoLog(s)); }
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) { gl.texParameteri(gl.TEXTURE_2D, k, val); }
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d");
    x.fillStyle = "#000"; x.fillRect(0, 0, w, h); x.lineJoin = x.lineCap = "round";
    const size = (o.size || 190) * S, bevel = (o.bevel || (o.size || 190) * 0.055) * S, steps = 18;
    const text = o.text || "ceruden", lead = o.lead || 0.96;
    x.font = `${size}px "Ani Display"`;
    const word = x.measureText(`${text} `).width;
    const rows = (paint) => {
      for (let row = 0; row * size * lead < h + size; row += 1) {
        for (let left = -((row * 0.37 + (o.shift || 0)) % 1) * word; left < w; left += word) { paint(left, (row + 0.72) * size * lead); }
      }
    };
    for (let i = steps; i >= 0; i -= 1) {
      const q = 1 - i / (steps + 1), shade = Math.round(255 * Math.sin(q * Math.PI / 2) * (o.height || 1));
      x.strokeStyle = x.fillStyle = `rgb(${shade},${shade},${shade})`;
      x.lineWidth = (i / steps) * bevel;
      if (o.draw) { o.draw(x, i > 0, S, w, h); } else { rows((a, b) => (i ? x.strokeText(text, a, b) : x.fillText(text, a, b))); }
    }
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, c);
    gl.viewport(0, 0, w, h);
    const U = (k) => gl.getUniformLocation(prog, k);
    const tone = typeof o.tone === "string" ? TONES[o.tone] : o.tone || TONES.sky;
    ["lo", "mid", "hi"].forEach((k, i) => gl.uniform3f(U(k), ...tone[i]));
    gl.uniform2f(U("r"), w, h); gl.uniform1f(U("dep"), o.depth || 1.5); gl.uniform1f(U("rad"), o.falloff || 4.5); gl.uniform1f(U("amb"), o.ambient || 0.5);
    const light = (lx, ly) => { gl.uniform2f(U("l"), lx, ly); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    light(...(o.lamp || [0.78, 0.2]));
    el.prepend(canvas);
    return { canvas, light };
  };
  const fonts = () => Promise.all(['100px "Ani Display"', '430 100px "Newsreader"', '400 30px "Geist"', '600 30px "Geist"', '400 30px "Geist Mono"'].map((f) => document.fonts.load(f)));
  const images = () => Promise.all([...document.images].map((i) => i.decode().catch(() => { throw new Error(`missing ${i.src}`); })));
  return { W, H, kind, CREW, mark, relief, fonts, images, TONES, animal: (id) => `../assets/animals/${id}.webp`, pickMark: (id) => `../assets/marks/${id}.webp`, shape: (id) => `../assets/shapes/${id}.webp`, agent: (id) => `../assets/agents/${id}` };
})();
