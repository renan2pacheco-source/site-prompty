var ue=Object.defineProperty;var he=(t,a,s)=>a in t?ue(t,a,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[a]=s;var l=(t,a,s)=>he(t,typeof a!="symbol"?a+"":a,s);import{h as pe,i as me,r as p,p as Ae,j as e,m as F,c as R,A as fe,I as ge,W as xe,L as ve}from"./index-BWzDIeT8.js";import{B as Be}from"./BorderBeam-DMWKc-Qh.js";import{T as M,u as we}from"./useDocumentTitle-Ba5lQYxi.js";import{T as N}from"./TextReveal-DD1XDPjx.js";function O(){!pe.current&&me();const[t]=p.useState(Ae.current);return t}const Ee=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,$=1920*1080*4;let be=class{constructor(a,s,i,r,o=0,n=0,c=2,u=$,h=[]){l(this,"parentElement");l(this,"canvasElement");l(this,"gl");l(this,"program",null);l(this,"uniformLocations",{});l(this,"fragmentShader");l(this,"rafId",null);l(this,"lastRenderTime",0);l(this,"currentFrame",0);l(this,"speed",0);l(this,"currentSpeed",0);l(this,"providedUniforms");l(this,"mipmaps",[]);l(this,"hasBeenDisposed",!1);l(this,"resolutionChanged",!0);l(this,"textures",new Map);l(this,"minPixelRatio");l(this,"maxPixelCount");l(this,"isSafari",Re());l(this,"uniformCache",{});l(this,"textureUnitMap",new Map);l(this,"ownerDocument");l(this,"initProgram",()=>{const a=Ce(this.gl,Ee,this.fragmentShader);a&&(this.program=a)});l(this,"setupPositionAttribute",()=>{const a=this.gl.getAttribLocation(this.program,"a_position"),s=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,s);const i=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(i),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(a),this.gl.vertexAttribPointer(a,2,this.gl.FLOAT,!1,0,0)});l(this,"setupUniforms",()=>{const a={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([s,i])=>{if(a[s]=this.gl.getUniformLocation(this.program,s),i instanceof HTMLImageElement){const r=`${s}AspectRatio`;a[r]=this.gl.getUniformLocation(this.program,r)}}),this.uniformLocations=a});l(this,"renderScale",1);l(this,"parentWidth",0);l(this,"parentHeight",0);l(this,"parentDevicePixelWidth",0);l(this,"parentDevicePixelHeight",0);l(this,"devicePixelsSupported",!1);l(this,"resizeObserver",null);l(this,"setupResizeObserver",()=>{this.resizeObserver=new ResizeObserver(([a])=>{var s;if(a!=null&&a.borderBoxSize[0]){const i=(s=a.devicePixelContentBoxSize)==null?void 0:s[0];i!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=i.inlineSize,this.parentDevicePixelHeight=i.blockSize),this.parentWidth=a.borderBoxSize[0].inlineSize,this.parentHeight=a.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)});l(this,"handleVisualViewportChange",()=>{var a;(a=this.resizeObserver)==null||a.disconnect(),this.setupResizeObserver()});l(this,"handleResize",()=>{let a=0,s=0;const i=Math.max(1,window.devicePixelRatio),r=(visualViewport==null?void 0:visualViewport.scale)??1;if(this.devicePixelsSupported){const m=Math.max(1,this.minPixelRatio/i);a=this.parentDevicePixelWidth*m*r,s=this.parentDevicePixelHeight*m*r}else{let m=Math.max(i,this.minPixelRatio)*r;if(this.isSafari){const A=Ie(this.ownerDocument);m*=Math.max(1,A)}a=Math.round(this.parentWidth)*m,s=Math.round(this.parentHeight)*m}const o=Math.sqrt(this.maxPixelCount)/Math.sqrt(a*s),n=Math.min(1,o),c=Math.round(a*n),u=Math.round(s*n),h=c/Math.round(this.parentWidth);(this.canvasElement.width!==c||this.canvasElement.height!==u||this.renderScale!==h)&&(this.renderScale=h,this.canvasElement.width=c,this.canvasElement.height=u,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))});l(this,"render",a=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn("Tried to render before program or gl was initialized");return}const s=a-this.lastRenderTime;this.lastRenderTime=a,this.currentSpeed!==0&&(this.currentFrame+=s*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed!==0?this.requestRender():this.rafId=null});l(this,"requestRender",()=>{this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)});l(this,"setTextureUniform",(a,s)=>{if(!s.complete||s.naturalWidth===0)throw new Error(`Paper Shaders: image for uniform ${a} must be fully loaded`);const i=this.textures.get(a);i&&this.gl.deleteTexture(i),this.textureUnitMap.has(a)||this.textureUnitMap.set(a,this.textureUnitMap.size);const r=this.textureUnitMap.get(a);this.gl.activeTexture(this.gl.TEXTURE0+r);const o=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s),this.mipmaps.includes(a)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));const n=this.gl.getError();if(n!==this.gl.NO_ERROR||o===null){console.error("Paper Shaders: WebGL error when uploading texture:",n);return}this.textures.set(a,o);const c=this.uniformLocations[a];if(c){this.gl.uniform1i(c,r);const u=`${a}AspectRatio`,h=this.uniformLocations[u];if(h){const m=s.naturalWidth/s.naturalHeight;this.gl.uniform1f(h,m)}}});l(this,"areUniformValuesEqual",(a,s)=>a===s?!0:Array.isArray(a)&&Array.isArray(s)&&a.length===s.length?a.every((i,r)=>this.areUniformValuesEqual(i,s[r])):!1);l(this,"setUniformValues",a=>{this.gl.useProgram(this.program),Object.entries(a).forEach(([s,i])=>{let r=i;if(i instanceof HTMLImageElement&&(r=`${i.src.slice(0,200)}|${i.naturalWidth}x${i.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[s],r))return;this.uniformCache[s]=r;const o=this.uniformLocations[s];if(!o){console.warn(`Uniform location for ${s} not found`);return}if(i instanceof HTMLImageElement)this.setTextureUniform(s,i);else if(Array.isArray(i)){let n=null,c=null;if(i[0]!==void 0&&Array.isArray(i[0])){const u=i[0].length;if(i.every(h=>h.length===u))n=i.flat(),c=u;else{console.warn(`All child arrays must be the same length for ${s}`);return}}else n=i,c=n.length;switch(c){case 2:this.gl.uniform2fv(o,n);break;case 3:this.gl.uniform3fv(o,n);break;case 4:this.gl.uniform4fv(o,n);break;case 9:this.gl.uniformMatrix3fv(o,!1,n);break;case 16:this.gl.uniformMatrix4fv(o,!1,n);break;default:console.warn(`Unsupported uniform array length: ${c}`)}}else typeof i=="number"?this.gl.uniform1f(o,i):typeof i=="boolean"?this.gl.uniform1i(o,i?1:0):console.warn(`Unsupported uniform type for ${s}: ${typeof i}`)})});l(this,"getCurrentFrame",()=>this.currentFrame);l(this,"setFrame",a=>{this.currentFrame=a,this.lastRenderTime=performance.now(),this.render(performance.now())});l(this,"setSpeed",(a=1)=>{this.speed=a,this.setCurrentSpeed(this.ownerDocument.hidden?0:a)});l(this,"setCurrentSpeed",a=>{this.currentSpeed=a,this.rafId===null&&a!==0&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),this.rafId!==null&&a===0&&(cancelAnimationFrame(this.rafId),this.rafId=null)});l(this,"setMaxPixelCount",(a=$)=>{this.maxPixelCount=a,this.handleResize()});l(this,"setMinPixelRatio",(a=2)=>{this.minPixelRatio=a,this.handleResize()});l(this,"setUniforms",a=>{this.setUniformValues(a),this.providedUniforms={...this.providedUniforms,...a},this.render(performance.now())});l(this,"handleDocumentVisibilityChange",()=>{this.setCurrentSpeed(this.ownerDocument.hidden?0:this.speed)});l(this,"dispose",()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(a=>{this.gl.deleteTexture(a)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),visualViewport==null||visualViewport.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount});if((a==null?void 0:a.nodeType)===1)this.parentElement=a;else throw new Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=a.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){const x=this.ownerDocument.createElement("style");x.innerHTML=Se,x.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(x)}const m=this.ownerDocument.createElement("canvas");this.canvasElement=m,this.parentElement.prepend(m),this.fragmentShader=s,this.providedUniforms=i,this.mipmaps=h,this.currentFrame=n,this.minPixelRatio=c,this.maxPixelCount=u;const A=m.getContext("webgl2",r);if(!A)throw new Error("Paper Shaders: WebGL is not supported in this browser");this.gl=A,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport==null||visualViewport.addEventListener("resize",this.handleVisualViewportChange),this.setSpeed(o),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}};function ee(t,a,s){const i=t.createShader(a);return i?(t.shaderSource(i,s),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:(console.error("An error occurred compiling the shaders: "+t.getShaderInfoLog(i)),t.deleteShader(i),null)):null}function Ce(t,a,s){const i=t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT),r=i?i.precision:null;r&&r<23&&(a=a.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),s=s.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));const o=ee(t,t.VERTEX_SHADER,a),n=ee(t,t.FRAGMENT_SHADER,s);if(!o||!n)return null;const c=t.createProgram();return c?(t.attachShader(c,o),t.attachShader(c,n),t.linkProgram(c),t.getProgramParameter(c,t.LINK_STATUS)?(t.detachShader(c,o),t.detachShader(c,n),t.deleteShader(o),t.deleteShader(n),c):(console.error("Unable to initialize the shader program: "+t.getProgramInfoLog(c)),t.deleteProgram(c),t.deleteShader(o),t.deleteShader(n),null)):null}const Se=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;function Re(){const t=navigator.userAgent.toLowerCase();return t.includes("safari")&&!t.includes("chrome")&&!t.includes("android")}function Ie(t){const a=(visualViewport==null?void 0:visualViewport.scale)??1,s=(visualViewport==null?void 0:visualViewport.width)??window.innerWidth,i=window.innerWidth-t.documentElement.clientWidth,r=a*s+i,o=outerWidth/r,n=Math.round(100*o);return n%5===0?n/100:n===33?1/3:n===67?2/3:n===133?4/3:o}const Qe={fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},Me={none:0,contain:1,cover:2},ye=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,je=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,Ne=`
  float hash11(float p) {
    p = fract(p * 0.3183099) + 0.1;
    p *= p + 19.19;
    return fract(p * p);
  }
`,Ue=`
  float randomR(vec2 p) {
    vec2 uv = floor(p) / 100. + .5;
    return texture(u_noiseTexture, fract(uv)).r;
  }
`,De=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`,te={maxColorCount:7},Fe=`#version 300 es
precision lowp float;

uniform mediump float u_time;
uniform mediump vec2 u_resolution;
uniform mediump float u_pixelRatio;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${te.maxColorCount}];
uniform float u_colorsCount;
uniform float u_softness;
uniform float u_intensity;
uniform float u_noise;
uniform float u_shape;

uniform mediump float u_originX;
uniform mediump float u_originY;
uniform mediump float u_worldWidth;
uniform mediump float u_worldHeight;
uniform mediump float u_fit;

uniform mediump float u_scale;
uniform mediump float u_rotation;
uniform mediump float u_offsetX;
uniform mediump float u_offsetY;

in vec2 v_objectUV;
in vec2 v_patternUV;
in vec2 v_objectBoxSize;
in vec2 v_patternBoxSize;

out vec4 fragColor;

${ye}
${De}
${je}
${Ue}

float valueNoiseR(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}
vec4 fbmR(vec2 n0, vec2 n1, vec2 n2, vec2 n3) {
  float amplitude = 0.2;
  vec4 total = vec4(0.);
  for (int i = 0; i < 3; i++) {
    n0 = rotate(n0, 0.3);
    n1 = rotate(n1, 0.3);
    n2 = rotate(n2, 0.3);
    n3 = rotate(n3, 0.3);
    total.x += valueNoiseR(n0) * amplitude;
    total.y += valueNoiseR(n1) * amplitude;
    total.z += valueNoiseR(n2) * amplitude;
    total.z += valueNoiseR(n3) * amplitude;
    n0 *= 1.99;
    n1 *= 1.99;
    n2 *= 1.99;
    n3 *= 1.99;
    amplitude *= 0.6;
  }
  return total;
}

${Ne}

vec2 truchet(vec2 uv, float idx){
  idx = fract(((idx - .5) * 2.));
  if (idx > 0.75) {
    uv = vec2(1.0) - uv;
  } else if (idx > 0.5) {
    uv = vec2(1.0 - uv.x, uv.y);
  } else if (idx > 0.25) {
    uv = 1.0 - vec2(1.0 - uv.x, uv.y);
  }
  return uv;
}

void main() {

  const float firstFrameOffset = 7.;
  float t = .1 * (u_time + firstFrameOffset);

  vec2 shape_uv = vec2(0.);
  vec2 grain_uv = vec2(0.);

  float r = u_rotation * PI / 180.;
  float cr = cos(r);
  float sr = sin(r);
  mat2 graphicRotation = mat2(cr, sr, -sr, cr);
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  if (u_shape > 3.5) {
    shape_uv = v_objectUV;
    grain_uv = shape_uv;

    // apply inverse transform to grain_uv so it respects the originXY
    grain_uv = transpose(graphicRotation) * grain_uv;
    grain_uv *= u_scale;
    grain_uv -= graphicOffset;
    grain_uv *= v_objectBoxSize;
    grain_uv *= .7;
  } else {
    shape_uv = .5 * v_patternUV;
    grain_uv = 100. * v_patternUV;

    // apply inverse transform to grain_uv so it respects the originXY
    grain_uv = transpose(graphicRotation) * grain_uv;
    grain_uv *= u_scale;
    if (u_fit > 0.) {
      vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
      givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
      float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
      vec2 patternBoxGivenSize = vec2(
      (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
      (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
      );
      patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;
      float patternBoxNoFitBoxWidth = patternBoxRatio * min(patternBoxGivenSize.x / patternBoxRatio, patternBoxGivenSize.y);
      grain_uv /= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
    }
    vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;
    grain_uv -= graphicOffset / patternBoxScale;
    grain_uv *= 1.6;
  }


  float shape = 0.;

  if (u_shape < 1.5) {
    // Sine wave

    float wave = cos(.5 * shape_uv.x - 4. * t) * sin(1.5 * shape_uv.x + 2. * t) * (.75 + .25 * cos(6. * t));
    shape = 1. - smoothstep(-1., 1., shape_uv.y + wave);

  } else if (u_shape < 2.5) {
    // Grid (dots)

    float stripeIdx = floor(2. * shape_uv.x / TWO_PI);
    float rand = hash11(stripeIdx * 100.);
    rand = sign(rand - .5) * pow(4. * abs(rand), .3);
    shape = sin(shape_uv.x) * cos(shape_uv.y - 5. * rand * t);
    shape = pow(abs(shape), 4.);

  } else if (u_shape < 3.5) {
    // Truchet pattern

    float n2 = valueNoiseR(shape_uv * .4 - 3.75 * t);
    shape_uv.x += 10.;
    shape_uv *= .6;

    vec2 tile = truchet(fract(shape_uv), randomR(floor(shape_uv)));

    float distance1 = length(tile);
    float distance2 = length(tile - vec2(1.));

    n2 -= .5;
    n2 *= .1;
    shape = smoothstep(.2, .55, distance1 + n2) * (1. - smoothstep(.45, .8, distance1 - n2));
    shape += smoothstep(.2, .55, distance2 + n2) * (1. - smoothstep(.45, .8, distance2 - n2));

    shape = pow(shape, 1.5);

  } else if (u_shape < 4.5) {
    // Corners

    shape_uv *= .6;
    vec2 outer = vec2(.5);

    vec2 bl = smoothstep(vec2(0.), outer, shape_uv + vec2(.1 + .1 * sin(3. * t), .2 - .1 * sin(5.25 * t)));
    vec2 tr = smoothstep(vec2(0.), outer, 1. - shape_uv);
    shape = 1. - bl.x * bl.y * tr.x * tr.y;

    shape_uv = -shape_uv;
    bl = smoothstep(vec2(0.), outer, shape_uv + vec2(.1 + .1 * sin(3. * t), .2 - .1 * cos(5.25 * t)));
    tr = smoothstep(vec2(0.), outer, 1. - shape_uv);
    shape -= bl.x * bl.y * tr.x * tr.y;

    shape = 1. - smoothstep(0., 1., shape);

  } else if (u_shape < 5.5) {
    // Ripple

    shape_uv *= 2.;
    float dist = length(.4 * shape_uv);
    float waves = sin(pow(dist, 1.2) * 5. - 3. * t) * .5 + .5;
    shape = waves;

  } else if (u_shape < 6.5) {
    // Blob

    t *= 2.;

    vec2 f1_traj = .25 * vec2(1.3 * sin(t), .2 + 1.3 * cos(.6 * t + 4.));
    vec2 f2_traj = .2 * vec2(1.2 * sin(-t), 1.3 * sin(1.6 * t));
    vec2 f3_traj = .25 * vec2(1.7 * cos(-.6 * t), cos(-1.6 * t));
    vec2 f4_traj = .3 * vec2(1.4 * cos(.8 * t), 1.2 * sin(-.6 * t - 3.));

    shape = .5 * pow(1. - clamp(0., 1., length(shape_uv + f1_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f2_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f3_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f4_traj)), 5.);

    shape = smoothstep(.0, .9, shape);
    float edge = smoothstep(.25, .3, shape);
    shape = mix(.0, shape, edge);

  } else {
    // Sphere

    shape_uv *= 2.;
    float d = 1. - pow(length(shape_uv), 2.);
    vec3 pos = vec3(shape_uv, sqrt(max(d, 0.)));
    vec3 lightPos = normalize(vec3(cos(1.5 * t), .8, sin(1.25 * t)));
    shape = .5 + .5 * dot(lightPos, pos);
    shape *= step(0., d);
  }

  float baseNoise = snoise(grain_uv * .5);
  vec4 fbmVals = fbmR(
  .002 * grain_uv + 10.,
  .003 * grain_uv,
  .001 * grain_uv,
  rotate(.4 * grain_uv, 2.)
  );
  float grainDist = baseNoise * snoise(grain_uv * .2) - fbmVals.x - fbmVals.y;
  float rawNoise = .75 * baseNoise - fbmVals.w - fbmVals.z;
  float noise = clamp(rawNoise, 0., 1.);

  shape += u_intensity * 2. / u_colorsCount * (grainDist + .5);
  shape += u_noise * 10. / u_colorsCount * noise;

  float aa = fwidth(shape);

  shape = clamp(shape - .5 / u_colorsCount, 0., 1.);
  float totalShape = smoothstep(0., u_softness + 2. * aa, clamp(shape * u_colorsCount, 0., 1.));
  float mixer = shape * (u_colorsCount - 1.);

  int cntStop = int(u_colorsCount) - 1;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${te.maxColorCount}; i++) {
    if (i > cntStop) break;

    float localT = clamp(mixer - float(i - 1), 0., 1.);
    localT = smoothstep(.5 - .5 * u_softness - aa, .5 + .5 * u_softness + aa, localT);

    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  vec3 color = gradient.rgb * totalShape;
  float opacity = gradient.a * totalShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  fragColor = vec4(color, opacity);
}
`,Ve={wave:1,dots:2,truchet:3,corners:4,ripple:5,blob:6,sphere:7};function ae(t){if(Array.isArray(t))return t.length===4?t:t.length===3?[...t,1]:L;if(typeof t!="string")return L;let a,s,i,r=1;if(t.startsWith("#"))[a,s,i,r]=Ge(t);else if(t.startsWith("rgb"))[a,s,i,r]=Te(t);else if(t.startsWith("hsl"))[a,s,i,r]=We(ke(t));else return console.error("Unsupported color format",t),L;return[W(a,0,1),W(s,0,1),W(i,0,1),W(r,0,1)]}function Ge(t){t=t.replace(/^#/,""),t.length===3&&(t=t.split("").map(o=>o+o).join("")),t.length===6&&(t=t+"ff");const a=parseInt(t.slice(0,2),16)/255,s=parseInt(t.slice(2,4),16)/255,i=parseInt(t.slice(4,6),16)/255,r=parseInt(t.slice(6,8),16)/255;return[a,s,i,r]}function Te(t){const a=t.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return a?[parseInt(a[1]??"0")/255,parseInt(a[2]??"0")/255,parseInt(a[3]??"0")/255,a[4]===void 0?1:parseFloat(a[4])]:[0,0,0,1]}function ke(t){const a=t.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return a?[parseInt(a[1]??"0"),parseInt(a[2]??"0"),parseInt(a[3]??"0"),a[4]===void 0?1:parseFloat(a[4])]:[0,0,0,1]}function We(t){const[a,s,i,r]=t,o=a/360,n=s/100,c=i/100;let u,h,m;if(s===0)u=h=m=c;else{const A=(d,f,g)=>(g<0&&(g+=1),g>1&&(g-=1),g<.16666666666666666?d+(f-d)*6*g:g<.5?f:g<.6666666666666666?d+(f-d)*(.6666666666666666-g)*6:d),x=c<.5?c*(1+n):c+n-c*n,v=2*c-x;u=A(v,x,o+1/3),h=A(v,x,o),m=A(v,x,o-1/3)}return[u,h,m,r]}const W=(t,a,s)=>Math.min(Math.max(t,a),s),L=[0,0,0,1];function Pe(){if(typeof window>"u")return;const t=new Image;return t.src=He,t}const He="data:image/png;base64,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",Le="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function ze(t){const a=p.useRef(void 0),s=p.useCallback(i=>{const r=t.map(o=>{if(o!=null){if(typeof o=="function"){const n=o,c=n(i);return typeof c=="function"?c:()=>{n(null)}}return o.current=i,()=>{o.current=null}}});return()=>{r.forEach(o=>o==null?void 0:o())}},t);return p.useMemo(()=>t.every(i=>i==null)?null:i=>{a.current&&(a.current(),a.current=void 0),i!=null&&(a.current=s(i))},t)}function se(t){if(t.naturalWidth<1024&&t.naturalHeight<1024){if(t.naturalWidth<1||t.naturalHeight<1)return;const a=t.naturalWidth/t.naturalHeight;t.width=Math.round(a>1?1024*a:1024),t.height=Math.round(a>1?1024:1024/a)}}async function ie(t){const a={},s=[],i=o=>{try{return o.startsWith("/")||new URL(o),!0}catch{return!1}},r=o=>{try{return o.startsWith("/")?!1:new URL(o,window.location.origin).origin!==window.location.origin}catch{return!1}};return Object.entries(t).forEach(([o,n])=>{if(typeof n=="string"){const c=n||Le;if(!i(c)){console.warn(`Uniform "${o}" has invalid URL "${c}". Skipping image loading.`);return}const u=new Promise((h,m)=>{const A=new Image;r(c)&&(A.crossOrigin="anonymous"),A.onload=()=>{se(A),a[o]=A,h()},A.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${c}`),m()},A.src=c});s.push(u)}else n instanceof HTMLImageElement&&se(n),a[o]=n}),await Promise.all(s),a}const ce=p.forwardRef(function({fragmentShader:a,uniforms:s,webGlContextAttributes:i,speed:r=0,frame:o=0,width:n,height:c,minPixelRatio:u,maxPixelCount:h,mipmaps:m,style:A,...x},v){const[d,f]=p.useState(!1),g=p.useRef(null),B=p.useRef(null),y=p.useRef(i);p.useEffect(()=>((async()=>{const b=await ie(s);g.current&&!B.current&&(B.current=new be(g.current,a,b,y.current,r,o,u,h,m),f(!0))})(),()=>{var b;(b=B.current)==null||b.dispose(),B.current=null}),[a]),p.useEffect(()=>{let w=!1;return(async()=>{var Q;const H=await ie(s);w||(Q=B.current)==null||Q.setUniforms(H)})(),()=>{w=!0}},[s,d]),p.useEffect(()=>{var w;(w=B.current)==null||w.setSpeed(r)},[r,d]),p.useEffect(()=>{var w;(w=B.current)==null||w.setMaxPixelCount(h)},[h,d]),p.useEffect(()=>{var w;(w=B.current)==null||w.setMinPixelRatio(u)},[u,d]),p.useEffect(()=>{var w;(w=B.current)==null||w.setFrame(o)},[o,d]);const I=ze([g,v]);return e.jsx("div",{ref:I,style:n!==void 0||c!==void 0?{width:typeof n=="string"&&isNaN(+n)===!1?+n:n,height:typeof c=="string"&&isNaN(+c)===!1?+c:c,...A}:A,...x})});ce.displayName="ShaderMount";const E={params:{...Qe,speed:1,frame:0,colorBack:"#000000",colors:["#7300ff","#eba8ff","#00bfff","#2a00ff"],softness:.5,intensity:.5,noise:.25,shape:"corners"}},Oe=p.memo(function({speed:a=E.params.speed,frame:s=E.params.frame,colorBack:i=E.params.colorBack,colors:r=E.params.colors,softness:o=E.params.softness,intensity:n=E.params.intensity,noise:c=E.params.noise,shape:u=E.params.shape,fit:h=E.params.fit,scale:m=E.params.scale,rotation:A=E.params.rotation,originX:x=E.params.originX,originY:v=E.params.originY,offsetX:d=E.params.offsetX,offsetY:f=E.params.offsetY,worldWidth:g=E.params.worldWidth,worldHeight:B=E.params.worldHeight,...y}){const I={u_colorBack:ae(i),u_colors:r.map(ae),u_colorsCount:r.length,u_softness:o,u_intensity:n,u_noise:c,u_shape:Ve[u],u_noiseTexture:Pe(),u_fit:Me[h],u_scale:m,u_rotation:A,u_offsetX:d,u_offsetY:f,u_originX:x,u_originY:v,u_worldWidth:g,u_worldHeight:B};return e.jsx(ce,{...y,speed:a,frame:s,fragmentShader:Fe,uniforms:I})}),Ye=["hsl(210, 72%, 7%)","hsl(205, 82%, 18%)","hsl(193, 95%, 58%)"];function Je({className:t,style:a}){return e.jsx("div",{className:t,style:{position:"absolute",inset:0,zIndex:-1,...a},children:e.jsx(Oe,{style:{height:"100%",width:"100%"},colorBack:"hsl(0, 0%, 0%)",softness:.82,intensity:.62,noise:.08,shape:"corners",offsetX:.05,offsetY:-.08,scale:1.18,rotation:18,speed:.55,colors:Ye})})}function Ke({children:t,borderSize:a=2,borderRadius:s=30,neonColors:i={firstColor:"#9feaff",secondColor:"#7c5cff"},className:r="",style:o,...n}){const c={"--neon-border-size":`${a}px`,"--neon-radius":`${s}px`,"--neon-inner-radius":`${Math.max(s-a,0)}px`,"--neon-first-color":i.firstColor,"--neon-second-color":i.secondColor,...o};return e.jsx("div",{className:`neon-gradient-card ${r}`.trim(),style:c,...n,children:e.jsx("div",{className:"neon-gradient-card-inner liquid-glass-enhanced",children:t})})}function z({color:t="#7c5cff",opacity:a=.45,scale:s=1,style:i,className:r=""}){const o={"--plasma-color":t,"--plasma-opacity":a,"--plasma-scale":s,...i};return e.jsx("div",{className:`plasma-stage ${r}`.trim(),style:o,"aria-hidden":"true"})}const oe=[.22,1,.36,1];function _e(){var t;return typeof window>"u"?!1:((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches)??!1}function Ze({steps:t}){const a=p.useRef(null),[s,i]=p.useState(0),o=O()??_e();p.useEffect(()=>{const u=a.current;if(!u)return;const h=()=>i(u.offsetWidth);h();const m=new ResizeObserver(h);return m.observe(u),()=>m.disconnect()},[]);const n=p.useMemo(()=>o?0:1.4,[o]),c=p.useMemo(()=>o?0:.2,[o]);return e.jsxs("div",{className:"process-timeline",children:[e.jsxs("div",{className:"process-track",ref:a,children:[e.jsxs("svg",{className:"process-track-line",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:[e.jsx("line",{x1:"0",y1:"50",x2:"100",y2:"50",className:"process-track-line-bg"}),e.jsx(F.line,{x1:"0",y1:"50",x2:"100",y2:"50",className:"process-track-line-fill",initial:{pathLength:o?1:0},whileInView:{pathLength:1},viewport:{once:!0,margin:"-10% 0px"},transition:{duration:n,ease:"easeInOut",delay:c}})]}),t.map(([u],h)=>e.jsxs(F.div,{className:"process-track-node",initial:o?!1:{opacity:0,scale:.4,rotate:-30},whileInView:{opacity:1,scale:1,rotate:0},viewport:{once:!0,margin:"-10% 0px"},transition:{duration:.55,ease:oe,delay:.2+h*.12},children:[e.jsx("span",{className:"process-track-node-dot","aria-hidden":"true"}),e.jsx("span",{className:"process-track-node-num",children:u})]},u))]}),e.jsx("div",{className:"process-grid",style:{"--track-w":`${s}px`},children:t.map(([u,h,m],A)=>e.jsxs(F.article,{className:"process-item glass-border",initial:o?!1:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-10% 0px"},transition:{duration:.7,ease:oe,delay:.6+A*.12},whileHover:o?void 0:{y:-8,scale:1.015},children:[!o&&e.jsx(Be,{duration:8,delay:A*2,size:120,borderWidth:1.2,colorFrom:"#9feaff",colorTo:"#7c5cff"}),e.jsx("span",{className:"process-item-num",children:u}),e.jsx("h3",{children:h}),e.jsx("p",{children:m})]},h))})]})}function re({children:t,className:a="",...s}){const i=`magic-button rainbow-button ${a}`.trim();if("href"in s&&s.href){const{href:o,...n}=s;return e.jsx("a",{className:i,href:o,...n,children:e.jsx("span",{children:t})})}const r=s;return e.jsx("button",{className:i,type:"button",...r,children:e.jsx("span",{children:t})})}const V=433,G=882,U=21.25,D=19.25,Y=389.5,J=843.5,P=55.75,qe=U/V*100,Xe=D/G*100,$e=Y/V*100,et=J/G*100,tt=P/Y*100,at=P/J*100;function st({src:t,videoSrc:a,videoAutoPlay:s=!0,className:i="",style:r,overlay:o,...n}){const c=!!a,u=c||!!t,h={left:`${qe}%`,top:`${Xe}%`,width:`${$e}%`,height:`${et}%`,borderRadius:`${tt}% / ${at}%`};return e.jsxs("div",{className:`iphone-frame ${i}`.trim(),style:{aspectRatio:`${V}/${G}`,...r},...n,children:[c&&e.jsxs("div",{className:"iphone-screen-media",style:h,children:[e.jsx("video",{src:a,autoPlay:s,loop:!0,muted:!0,playsInline:!0,preload:"metadata"}),o]}),!c&&t&&e.jsxs("div",{className:"iphone-screen-media",style:h,children:[e.jsx("img",{src:t,alt:""}),o]}),!u&&o&&e.jsx("div",{className:"iphone-screen-media",style:h,children:o}),e.jsxs("svg",{viewBox:`0 0 ${V} ${G}`,fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[e.jsxs("g",{mask:u||o?"url(#screenPunch)":void 0,children:[e.jsx("path",{d:"M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z",fill:"#404040"}),e.jsx("path",{d:"M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z",fill:"#404040"}),e.jsx("path",{d:"M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z",fill:"#404040"}),e.jsx("path",{d:"M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z",fill:"#404040"}),e.jsx("path",{d:"M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z",fill:"#404040"}),e.jsx("path",{d:"M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 808 6 74Z",fill:"#191919"})]}),e.jsx("path",{opacity:"0.5",d:"M174 5H258V5.5C258 6.60457 257.105 7.5 256 7.5H176C174.895 7.5 174 6.60457 174 5.5V5Z",fill:"#404040"}),e.jsx("path",{d:`M${U} 75C${U} 44.2101 46.2101 ${D} 77 ${D}H355C385.79 ${D} 410.75 44.2101 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.2101 862.75 ${U} 837.79 ${U} 807V75Z`,fill:"#404040",stroke:"#404040",strokeWidth:"0.5",mask:u||o?"url(#screenPunch)":void 0}),e.jsx("path",{d:"M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z",fill:"#191919"}),e.jsx("path",{d:"M249 48.5C249 42.701 253.701 38 259.5 38C265.299 38 270 42.701 270 48.5C270 54.299 265.299 59 259.5 59C253.701 59 249 54.299 249 48.5Z",fill:"#191919"}),e.jsx("path",{d:"M254 48.5C254 45.4624 256.462 43 259.5 43C262.538 43 265 45.4624 265 48.5C265 51.5376 262.538 54 259.5 54C256.462 54 254 51.5376 254 48.5Z",fill:"#404040"}),e.jsx("defs",{children:e.jsxs("mask",{id:"screenPunch",maskUnits:"userSpaceOnUse",children:[e.jsx("rect",{x:"0",y:"0",width:V,height:G,fill:"white"}),e.jsx("rect",{x:U,y:D,width:Y,height:J,rx:P,ry:P,fill:"black"})]})})]})]})}const it=R(e.jsx("path",{d:"M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2m0 15-5-2.18L7 18V6c0-.55.45-1 1-1h8c.55 0 1 .45 1 1z"}),"BookmarkBorderRounded"),ot=R(e.jsx("path",{d:"M20 4v12H5.17L4 17.17V4zm0-2H4c-1.1 0-2 .9-2 2v15.59c0 .89 1.08 1.34 1.71.71L6 18h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2"}),"ChatBubbleOutlineRounded"),rt=R(e.jsx("path",{d:"M19.66 3.99c-2.64-1.8-5.9-.96-7.66 1.1-1.76-2.06-5.02-2.91-7.66-1.1-1.4.96-2.28 2.58-2.34 4.29-.14 3.88 3.3 6.99 8.55 11.76l.1.09c.76.69 1.93.69 2.69-.01l.11-.1c5.25-4.76 8.68-7.87 8.55-11.75-.06-1.7-.94-3.32-2.34-4.28M12.1 18.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"}),"FavoriteBorderRounded"),nt=R(e.jsx("path",{d:"M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2"}),"MoreHorizRounded"),ct=R(e.jsx("path",{d:"m3.4 20.4 17.45-7.48c.81-.35.81-1.49 0-1.84L3.4 3.6c-.66-.29-1.39.2-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91"}),"SendRounded");function lt({slide:t}){const a={"--case-accent":t.accent},s=t.handle??"nucleo.digital",i=t.postLabel??t.topTag,r=t.caption??t.headline,o=t.stats??"1.2k curtidas",n=t.phoneImage??t.image;return e.jsxs("div",{className:"case-overlay case-overlay--instagram",style:a,"aria-hidden":"true",children:[e.jsxs("header",{className:"case-insta-topbar",children:[e.jsxs("div",{className:"case-insta-profile",children:[e.jsx("span",{className:"case-insta-avatar",children:"ND"}),e.jsxs("span",{className:"case-insta-profile-copy",children:[e.jsxs("strong",{children:["@",s]}),e.jsx("span",{children:i})]})]}),e.jsx("button",{className:"case-insta-icon-button",type:"button",tabIndex:-1,"aria-label":"Mais opções",children:e.jsx(nt,{fontSize:"inherit"})})]}),e.jsx("figure",{className:"case-insta-post",children:e.jsx("img",{className:"case-insta-media",src:n,alt:""})}),e.jsxs("footer",{className:"case-insta-footer",children:[e.jsxs("div",{className:"case-insta-actions",children:[e.jsxs("span",{className:"case-insta-action-group",children:[e.jsx("button",{className:"case-insta-icon-button",type:"button",tabIndex:-1,"aria-label":"Curtir",children:e.jsx(rt,{fontSize:"inherit"})}),e.jsx("button",{className:"case-insta-icon-button",type:"button",tabIndex:-1,"aria-label":"Comentar",children:e.jsx(ot,{fontSize:"inherit"})}),e.jsx("button",{className:"case-insta-icon-button",type:"button",tabIndex:-1,"aria-label":"Enviar",children:e.jsx(ct,{fontSize:"inherit"})})]}),e.jsx("button",{className:"case-insta-icon-button",type:"button",tabIndex:-1,"aria-label":"Salvar",children:e.jsx(it,{fontSize:"inherit"})})]}),e.jsx("p",{className:"case-insta-stats",children:o}),e.jsxs("p",{className:"case-insta-caption",children:[e.jsxs("strong",{children:["@",s]})," ",r]})]})]})}const dt=3500,ut=[.22,1,.36,1];function ht({slides:t}){const a=p.useRef(null),s=p.useRef(null),i=p.useRef(null),r=p.useRef(null),[o,n]=p.useState(0),[c,u]=p.useState(!1),[h,m]=p.useState(!1),A=O(),x=t[o]??t[0],v=d=>{n(f=>(f+d+t.length)%t.length)};return p.useEffect(()=>{const d=a.current;if(!d)return;if(typeof IntersectionObserver>"u"){m(!0);return}const f=new IntersectionObserver(([g])=>m(g.isIntersecting&&g.intersectionRatio>=.2),{threshold:[0,.2,.6]});return f.observe(d),()=>f.disconnect()},[]),p.useEffect(()=>{if(s.current!==null&&(window.clearInterval(s.current),s.current=null),!(A||c||!h||t.length<=1))return s.current=window.setInterval(()=>{n(d=>(d+1)%t.length)},dt),()=>{s.current!==null&&(window.clearInterval(s.current),s.current=null)}},[c,h,A,t.length]),p.useEffect(()=>{!h||typeof window>"u"||t.forEach(d=>{const f=new Image;f.src=d.phoneImage??d.image})},[h,t]),p.useEffect(()=>()=>{i.current!==null&&window.clearTimeout(i.current)},[]),x?e.jsxs("div",{ref:a,className:"case-showcase",onMouseEnter:()=>u(!0),onMouseLeave:()=>u(!1),onFocus:()=>u(!0),onBlur:()=>u(!1),onWheel:d=>{t.length<=1||Math.abs(d.deltaY)<30||(d.preventDefault(),i.current===null&&(v(d.deltaY>0?1:-1),i.current=window.setTimeout(()=>{i.current=null},620)))},onTouchStart:d=>{var f;r.current=((f=d.touches[0])==null?void 0:f.clientY)??null},onTouchEnd:d=>{var B;if(r.current===null||t.length<=1)return;const f=((B=d.changedTouches[0])==null?void 0:B.clientY)??r.current,g=r.current-f;r.current=null,Math.abs(g)>34&&v(g>0?1:-1)},onKeyDown:d=>{(d.key==="ArrowDown"||d.key==="PageDown")&&(d.preventDefault(),v(1)),(d.key==="ArrowUp"||d.key==="PageUp")&&(d.preventDefault(),v(-1))},tabIndex:0,"aria-label":"Feed social dentro do celular",children:[e.jsx("div",{className:"case-showcase-glow","aria-hidden":"true"}),e.jsx("div",{className:"case-phone-stage",children:e.jsx(st,{className:"case-iphone",overlay:e.jsx(fe,{initial:!1,children:e.jsx(F.div,{className:"case-screen-slide",initial:A?!1:{opacity:0,y:96,scale:.985,filter:"blur(10px)"},animate:{opacity:1,y:0,scale:1,filter:"blur(0px)"},exit:A?void 0:{opacity:0,y:-96,scale:1.015,filter:"blur(8px)"},transition:{duration:.78,ease:ut},children:e.jsx(lt,{slide:x})},x.id)})})}),e.jsxs("div",{className:"case-showcase-meta","aria-hidden":"true",children:[e.jsxs("span",{className:"case-showcase-count",children:["0",o+1," / 0",t.length]}),e.jsx("span",{className:"case-showcase-name",children:x.postLabel??x.brand})]}),e.jsx("div",{className:"case-showcase-dots","aria-label":"Cases exibidos no celular",children:t.map((d,f)=>e.jsx("button",{type:"button",className:f===o?"case-showcase-dot case-showcase-dot--active":"case-showcase-dot","aria-label":`Mostrar post ${d.postLabel??d.brand}`,"aria-pressed":f===o,onClick:()=>n(f)},d.id))})]}):null}function pt({children:t,shimmerColor:a="#9feaff",shimmerSize:s="1px",borderRadius:i="999px",shimmerDuration:r="3.2s",background:o="rgba(5, 5, 5, 0.96)",className:n="",...c}){const u={"--shimmer-color":a,"--shimmer-size":s,"--shimmer-radius":i,"--shimmer-speed":r,"--shimmer-bg":o},h=`magic-button shimmer-button ${n}`.trim(),m=e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"shimmer-button-spark","aria-hidden":"true"}),e.jsx("span",{className:"shimmer-button-content",children:t})]});if("href"in c&&c.href){const{href:x,...v}=c;return e.jsx("a",{className:h,href:x,style:u,...v,children:m})}const A=c;return e.jsx("button",{className:h,type:"button",style:u,...A,children:m})}const mt=R(e.jsx("path",{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M8 17c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1s1 .45 1 1v3c0 .55-.45 1-1 1m4 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m0-5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m4 5c-.55 0-1-.45-1-1V8c0-.55.45-1 1-1s1 .45 1 1v8c0 .55-.45 1-1 1"}),"AnalyticsRounded"),At=R(e.jsx("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"}),"LanguageRounded"),ft=R(e.jsx("path",{d:"M12 2c-4.2 0-8 3.22-8 8.2 0 3.18 2.45 6.92 7.34 11.23.38.33.95.33 1.33 0C17.55 17.12 20 13.38 20 10.2 20 5.22 16.2 2 12 2m0 10c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2"}),"LocationOnRounded");function S({className:t="",containerRef:a,fromRef:s,toRef:i,curvature:r=0,reverse:o=!1,duration:n=5,delay:c=0,pathColor:u="gray",pathWidth:h=2,pathOpacity:m=.2,gradientStartColor:A="#ffaa40",gradientStopColor:x="#9c40ff",startXOffset:v=0,startYOffset:d=0,endXOffset:f=0,endYOffset:g=0}){const B=p.useId(),y=O(),[I,w]=p.useState(""),[b,H]=p.useState({width:0,height:0}),Q=o?{x1:["90%","-10%"],x2:["100%","0%"],y1:["0%","0%"],y2:["0%","0%"]}:{x1:["10%","110%"],x2:["0%","100%"],y1:["0%","0%"],y2:["0%","0%"]};return p.useEffect(()=>{const K=()=>{if(!a.current||!s.current||!i.current)return;const j=a.current.getBoundingClientRect(),T=s.current.getBoundingClientRect(),k=i.current.getBoundingClientRect();H({width:j.width,height:j.height});const Z=T.left-j.left+T.width/2+v,q=T.top-j.top+T.height/2+d,X=k.left-j.left+k.width/2+f,le=k.top-j.top+k.height/2+g,de=q-r;w(`M ${Z},${q} Q ${(Z+X)/2},${de} ${X},${le}`)},_=new ResizeObserver(K);return a.current&&_.observe(a.current),K(),()=>_.disconnect()},[a,r,f,g,s,v,d,i]),!I||b.width===0||b.height===0?null:e.jsxs("svg",{fill:"none",width:b.width,height:b.height,xmlns:"http://www.w3.org/2000/svg",className:`animated-beam ${t}`.trim(),viewBox:`0 0 ${b.width} ${b.height}`,"aria-hidden":"true",children:[e.jsx("path",{d:I,stroke:u,strokeWidth:h,strokeOpacity:m,strokeLinecap:"round"}),e.jsx("path",{d:I,strokeWidth:h,stroke:`url(#${B})`,strokeOpacity:"1",strokeLinecap:"round"}),e.jsx("defs",{children:e.jsxs(F.linearGradient,{id:B,gradientUnits:"userSpaceOnUse",initial:{x1:"0%",x2:"0%",y1:"0%",y2:"0%"},animate:y?{x1:"0%",x2:"100%",y1:"0%",y2:"0%"}:{x1:Q.x1,x2:Q.x2,y1:Q.y1,y2:Q.y2},transition:{delay:c,duration:n,ease:[.16,1,.3,1],repeat:y?0:1/0},children:[e.jsx("stop",{stopColor:A,stopOpacity:"0"}),e.jsx("stop",{offset:"18%",stopColor:A}),e.jsx("stop",{offset:"52%",stopColor:x}),e.jsx("stop",{offset:"100%",stopColor:x,stopOpacity:"0"})]})})]})}function gt(){const t=p.useRef(null),a=p.useRef(null),s=p.useRef(null),i=p.useRef(null),r=p.useRef(null),o=p.useRef(null);return e.jsxs("div",{className:"sistemas-wrap",children:[e.jsxs("header",{className:"sistemas-header","data-reveal":!0,children:[e.jsx("p",{className:"section-label",children:"Operação Integrada"}),e.jsx(N,{children:"Canais conectados para sua marca responder no tempo certo."})]}),e.jsx(M,{as:"p",by:"word",animation:"fadeIn",delay:.5,duration:.45,className:"sistemas-complement",highlightWords:["Site","Instagram","Google Maps","WhatsApp","CRM"],children:"Site, Instagram, Google Maps, WhatsApp e CRM trabalhando juntos para transformar atenção em conversa e conversa em oportunidade."}),e.jsxs("div",{className:"sistemas-stage operation-stage","data-reveal":!0,children:[e.jsx(z,{color:"#9feaff",opacity:.55,scale:1.25,className:"sistemas-plasma"}),e.jsx(z,{color:"#7c5cff",opacity:.45,scale:1.15,className:"sistemas-plasma sistemas-plasma--b"}),e.jsxs("div",{className:"beam-demo",ref:t,"aria-label":"Integração entre canais digitais",children:[e.jsx("div",{className:"beam-outer beam-outer--tl",ref:a,"aria-label":"Site",children:e.jsx(At,{})}),e.jsx("div",{className:"beam-outer beam-outer--tr",ref:s,"aria-label":"Instagram",children:e.jsx(ge,{})}),e.jsx("div",{className:"beam-outer beam-outer--bl",ref:i,"aria-label":"Google Maps",children:e.jsx(ft,{})}),e.jsx("div",{className:"beam-outer beam-outer--br",ref:r,"aria-label":"WhatsApp",children:e.jsx(xe,{})}),e.jsx("div",{className:"beam-center",ref:o,"aria-label":"Dashboard",children:e.jsx(mt,{})}),e.jsx(S,{containerRef:t,fromRef:a,toRef:o,curvature:-40,gradientStartColor:"#ffaa40",gradientStopColor:"#9c40ff",duration:4}),e.jsx(S,{containerRef:t,fromRef:s,toRef:o,curvature:40,gradientStartColor:"#ffaa40",gradientStopColor:"#9c40ff",duration:5}),e.jsx(S,{containerRef:t,fromRef:i,toRef:o,curvature:-40,gradientStartColor:"#ffaa40",gradientStopColor:"#9c40ff",duration:4.5}),e.jsx(S,{containerRef:t,fromRef:r,toRef:o,curvature:40,gradientStartColor:"#ffaa40",gradientStopColor:"#9c40ff",duration:5.5}),e.jsx(S,{containerRef:t,fromRef:a,toRef:s,pathOpacity:.08,pathWidth:1,gradientStartColor:"#9feaff",gradientStopColor:"#7c5cff",duration:6}),e.jsx(S,{containerRef:t,fromRef:s,toRef:r,pathOpacity:.08,pathWidth:1,gradientStartColor:"#7c5cff",gradientStopColor:"#ffaa40",duration:6.5}),e.jsx(S,{containerRef:t,fromRef:r,toRef:i,pathOpacity:.08,pathWidth:1,gradientStartColor:"#ffaa40",gradientStopColor:"#7c5cff",duration:5.5}),e.jsx(S,{containerRef:t,fromRef:i,toRef:a,pathOpacity:.08,pathWidth:1,gradientStartColor:"#7c5cff",gradientStopColor:"#9feaff",duration:7})]})]})]})}const C="/site-2-nucleo/",xt=[["01","Imersão","Entramos no seu contexto: oferta, cliente, percepção atual e o que precisa ser comunicado."],["02","Arquitetura","Organizamos mensagem, jornada e pontos de conversa antes de desenhar qualquer tela."],["03","Construção","Construímos a presença premium com você do lado, validando o que faz sentido."],["04","Operação","Acompanhamos a operação ao vivo e ajustamos o que precisa para ela continuar funcionando."]],ne=[{id:"imob",image:`${C}cases/01-imob.webp`,brand:"Residere",brandShort:"Residere",headline:"Viver acima do padrão, vender acima do ticket.",ctaLabel:"Agendar visita",phoneImage:`${C}social-feed/strategy.webp`,handle:"nucleo.digital",caption:"Estratégia visual para fazer a marca parar de ser só mais uma no feed.",postLabel:"Estratégia",stats:"2.8k curtidas",accent:"#9feaff",navIcon:"home",topTag:"Imobiliário",category:"Websites modernos",serviceLabel:"Websites modernos",miniHeadline:"Sites que vendem antes da primeira conversa.",primaryAction:"Ver landing",secondaryAction:"Briefing",logoSrc:`${C}logos/residere-mark.png`,brandDisplay:"Residere",heroFont:"realestate",buttonStyle:"realestate",tone:"webstudio"},{id:"food",image:`${C}cases/02-food.webp`,brand:"Bom Burger",brandShort:"Bom Burger",headline:"Bons momentos, sempre — do cardápio ao delivery.",ctaLabel:"Reservar mesa",phoneImage:`${C}social-feed/attention.webp`,handle:"nucleo.digital",caption:"Design que prende atenção antes da pessoa decidir continuar rolando.",postLabel:"Atenção",stats:"3.4k curtidas",accent:"#f5a623",navIcon:"fork",topTag:"Gastronomia",category:"Identidade visual",serviceLabel:"Identidade visual",miniHeadline:"Burger artesanal com marca de respeito.",primaryAction:"Ver cardápio",secondaryAction:"Delivery",logoSrc:`${C}logos/bom-burger-mark.png`,brandDisplay:"Bom Burger",heroFont:"burger",buttonStyle:"burger",tone:"brandpack"},{id:"fit",image:`${C}cases/03-fit.webp`,brand:"Vértice",brandShort:"Vértice",headline:"Disciplina, foco, constância. Resultados reais.",ctaLabel:"Matricule-se",phoneImage:`${C}social-feed/communication.webp`,handle:"nucleo.digital",caption:"Negócio bom também precisa comunicar bem. Visual é presença de marca.",postLabel:"Comunicação",stats:"1.9k curtidas",accent:"#a78bfa",navIcon:"dumbbell",topTag:"Fitness",category:"Social media kit",serviceLabel:"Social media kit",miniHeadline:"Treino forte. Presença mais forte ainda.",primaryAction:"Começar treino",secondaryAction:"Planos",logoSrc:`${C}logos/vertice-mark.png`,brandDisplay:"Vértice",heroFont:"fitness",buttonStyle:"fitness",tone:"socialkit"},{id:"eyes",image:`${C}cases/04-eyes.webp`,brand:"Lente",brandShort:"Lente",headline:"Enxergue o que realmente importa para o seu cliente.",ctaLabel:"Ver coleção",phoneImage:`${C}social-feed/visibility.webp`,handle:"nucleo.digital",caption:"Quem não é visto não é lembrado. Social media precisa ter impacto.",postLabel:"Visibilidade",stats:"4.1k curtidas",accent:"#f8d77b",navIcon:"glasses",topTag:"Eyewear",category:"Campanhas e anúncios",serviceLabel:"Campanhas e anúncios",miniHeadline:"Óculos com precisão, leveza e estilo.",primaryAction:"Ver coleção",secondaryAction:"Consulta",logoSrc:`${C}logos/lente-mark.png`,brandDisplay:"Lente",heroFont:"optical",buttonStyle:"optical",tone:"campaign"}];function St(){return we("Núcleo Digital — Construímos a base para sua empresa ter autoridade no digital"),e.jsxs("div",{className:"page-snap",children:[e.jsxs("section",{className:"hero hero-fade",id:"hero",children:[e.jsx(Je,{}),e.jsx("div",{className:"hero-shade","aria-hidden":"true"}),e.jsxs("div",{className:"container hero-content","data-reveal":!0,children:[e.jsx("p",{className:"hero-kicker",children:"Assessoria de tecnologia para empresas e clínicas premium."}),e.jsxs("h1",{children:["Construímos a base para que sua empresa seja ",e.jsx("span",{className:"destaque",children:"vista"})," e tenha ",e.jsx("span",{className:"destaque",children:"autoridade"})," no mercado digital."]}),e.jsx(M,{as:"p",by:"word",animation:"blurInUp",delay:.4,duration:.5,className:"hero-copy",highlightWords:["presença","operação"],children:"Atuamos como um consultor de negócios, do nosso lado do balcão. Cuidamos de presença, dados e operação para que sua marca seja encontrada, entendida e fechada por quem está pronto para comprar."}),e.jsxs("div",{className:"hero-actions",children:[e.jsx(re,{href:"https://wa.me/5569992114236",target:"_blank",rel:"noreferrer",children:"Agendar diagnóstico"}),e.jsx(pt,{href:"/investimento",children:"Ver planos"})]})]})]}),e.jsx("section",{className:"snap-block is-left home-impact","data-reveal":!0,children:e.jsxs("div",{className:"container snap-grid",children:[e.jsxs("div",{className:"snap-copy",children:[e.jsx("p",{className:"section-label",children:"No mercado atual"}),e.jsx(N,{children:"A maioria das marcas não perde cliente por falta de qualidade — perde por falta de clareza."})]}),e.jsx(M,{as:"p",by:"word",animation:"fadeIn",delay:.6,duration:.4,className:"snap-aside",highlightWords:["compara","confiança","nem","começa"],children:"Antes de comparar preço, o cliente compara confiança. Se a marca não mostra isso nos primeiros segundos, a conversa nem começa."})]})}),e.jsx("section",{className:"snap-block portfolio-section","data-reveal":!0,children:e.jsxs("div",{className:"container portfolio-wrap",children:[e.jsxs("div",{className:"portfolio-head",children:[e.jsx("p",{className:"section-label",children:"Portfólio"}),e.jsx(N,{children:"Selected works para marcas que precisam parecer tão fortes quanto são."}),e.jsx(M,{as:"p",by:"word",animation:"fadeIn",delay:.4,duration:.4,highlightWords:["posicionamento","experiência","conversão"],children:"Projetos conceituais com foco em posicionamento, experiência e conversão — do primeiro impacto visual até o caminho que leva o cliente para a conversa certa."})]}),e.jsx("div",{className:"portfolio-grid",children:ne.map((t,a)=>e.jsx("article",{className:`portfolio-card portfolio-card--${a+1} portfolio-card--${t.tone}`,style:{"--portfolio-accent":t.accent},children:e.jsxs("a",{href:"https://wa.me/5569992114236",target:"_blank",rel:"noreferrer","aria-label":`Conversar sobre um projeto como ${t.brand}`,children:[e.jsxs("div",{className:"portfolio-image-wrap",children:[e.jsx("img",{src:t.image,alt:`Projeto ${t.brand}`,loading:a===0?"eager":"lazy"}),e.jsxs("div",{className:"portfolio-mini-hero","aria-hidden":"true",children:[e.jsxs("header",{className:"portfolio-mini-topbar",children:[e.jsxs("span",{className:"portfolio-mini-brand",children:[e.jsx("img",{className:"portfolio-mini-logo",src:t.logoSrc,alt:""}),t.brandDisplay]}),e.jsx("span",{className:"portfolio-mini-service",children:t.serviceLabel})]}),e.jsxs("div",{className:"portfolio-mini-body",children:[e.jsx("h4",{className:`portfolio-mini-title portfolio-mini-title--${t.heroFont}`,children:t.miniHeadline}),e.jsxs("div",{className:"portfolio-mini-actions",children:[e.jsx("span",{className:`portfolio-mini-button portfolio-mini-button--primary portfolio-mini-button--${t.buttonStyle}`,children:t.primaryAction}),e.jsx("span",{className:`portfolio-mini-button portfolio-mini-button--ghost portfolio-mini-button--${t.buttonStyle}`,children:t.secondaryAction})]})]})]})]}),e.jsxs("div",{className:"portfolio-info",children:[e.jsx("span",{children:t.serviceLabel}),e.jsx("h3",{children:t.brand}),e.jsx("p",{children:t.headline})]})]})},t.id))})]})}),e.jsx("section",{className:"snap-block is-right iphone-support-section","data-reveal":!0,children:e.jsxs("div",{className:"container snap-grid",children:[e.jsx(ht,{slides:ne}),e.jsxs("div",{className:"snap-copy",children:[e.jsx("p",{className:"section-label",children:"Mídias sociais"}),e.jsx(N,{children:"Design que para o scroll e faz a pessoa querer olhar de novo."}),e.jsx(M,{as:"p",by:"word",animation:"fadeIn",delay:.6,duration:.4,className:"snap-aside",highlightWords:["scroll","curiosidade","gatilhos","olhar"],children:"Nas redes, o design precisa parar o scroll. Contraste, ritmo e hierarquia criam curiosidade e fazem a pessoa querer olhar de novo."})]})]})}),e.jsx("section",{className:"snap-block is-left","data-reveal":!0,children:e.jsxs("div",{className:"container snap-grid process-snap-grid",children:[e.jsxs("div",{className:"snap-copy",children:[e.jsx("p",{className:"section-label",children:"Como a gente trabalha"}),e.jsx(N,{children:"Imersão antes de tudo. Construção junto com você. Operação que continua depois."}),e.jsx(M,{as:"p",by:"word",animation:"fadeIn",delay:.6,duration:.4,highlightWords:["ajustar"],children:"Um processo enxuto onde entramos no seu contexto, montamos a estrutura com você do lado e ficamos acompanhando para ajustar o que precisa."})]}),e.jsx(Ze,{steps:xt})]})}),e.jsx("section",{className:"snap-block is-center","data-reveal":!0,children:e.jsx(gt,{})}),e.jsx("section",{className:"snap-block is-center promise-section","data-reveal":!0,children:e.jsx("div",{className:"container promise-wrap",children:e.jsxs("div",{className:"promise-stage",children:[e.jsx(z,{color:"#9feaff",opacity:.5,scale:1.1,mouseInteractive:!1,className:"promise-plasma"}),e.jsxs(Ke,{className:"promise-neon-card",borderRadius:34,children:[e.jsx("p",{className:"section-label",children:"Próximo passo"}),e.jsx(N,{children:"Se a sua marca já é boa, ela precisa parecer impossível de ignorar."}),e.jsx(M,{as:"p",by:"word",animation:"fadeIn",delay:.5,duration:.45,highlightWords:["presença","design","operação","valor"],children:"A Núcleo entra para organizar presença, design e operação digital. Você continua no que sabe fazer melhor: entregar valor ao cliente."}),e.jsxs("div",{className:"hero-actions",children:[e.jsx(re,{href:"https://wa.me/5569992114236",target:"_blank",rel:"noreferrer",children:"Agendar diagnóstico"}),e.jsx(ve,{className:"btn btn-secondary",to:"/solucoes",children:"Ver soluções"})]}),e.jsx("p",{className:"promise-microcopy",children:"Uma conversa objetiva para entender onde sua marca está perdendo atenção, clareza ou oportunidade."})]})]})})})]})}export{St as HomePage};
