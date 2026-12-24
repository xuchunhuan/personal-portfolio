// Project the portrait onto a relief mesh. All landmarks refer to the
// 1254px square ponytail portrait, with the origin in its upper left.
const vertex = `#version 300 es
precision highp float;
out vec2 uv;
uniform vec2 turn;
uniform float breath, wink;
float bump(vec2 p,vec2 center,vec2 radius) {
  vec2 d=(p-center)/radius;
  return exp(-dot(d,d));
}
void main(){
  int cell=gl_VertexID/6;
  int i=gl_VertexID%6;
  vec2 corner=vec2(i==1||i==4||i==5?1:0,i==2||i==3||i==5?1:0);
  uv=(vec2(cell%96,cell/96)+corner)/96.;
  vec2 p=uv*1254.;
  float z=380.*bump(p,vec2(682,760),vec2(460,550))
         +80.*bump(p,vec2(689,920),vec2(125,135))
         -130.*bump(p,vec2(153,705),vec2(178,450))-135.;
  p.y-=wink*(8.*bump(p,vec2(864,846),vec2(98,55))+6.*bump(p,vec2(830,989),vec2(55,55)));
  vec3 v=vec3(p-vec2(627,750),z);
  vec2 a=turn*vec2(.265,.17);
  v.xz=mat2(cos(a.x),-sin(a.x),sin(a.x),cos(a.x))*v.xz;
  v.yz=mat2(cos(a.y),-sin(a.y),sin(a.y),cos(a.y))*v.yz;
  float roll=turn.x*.031-wink*.032+breath*.004;
  v.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*v.xy;
  v.xy*=1.+breath*.003;
  v.y+=123.-breath*7.;
  gl_Position=vec4(v.xy*vec2(1.,-1.)/(627.*1.12),0.,1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D portrait;
uniform vec2 gaze, lids;

// Cubic interpolation along the upper and lower lash contours.
vec2 contour(float x,bool right){
  vec2 leftEye[7]=vec2[7](vec2(795,795),vec2(778,814),vec2(771,821),vec2(772,825),vec2(780,826),vec2(799,828),vec2(834,834));
  vec2 rightEye[7]=vec2[7](vec2(813,813),vec2(766,798),vec2(744,791),vec2(733,785),vec2(728,778),vec2(728,765),vec2(738,738));
  float t=clamp(x,0.,1.)*6.;
  int j=min(5,int(t));
  float f=t-float(j);
  vec2 b=right?rightEye[j]:leftEye[j],c=right?rightEye[j+1]:leftEye[j+1];
  vec2 a=j==0?2.*b-c:(right?rightEye[j-1]:leftEye[j-1]);
  vec2 d=j==5?2.*c-b:(right?rightEye[j+2]:leftEye[j+2]);
  return b+.5*f*((c-a)+f*(2.*a-5.*b+4.*c-d+f*(3.*(b-c)+d-a)));
}
void main(){
  vec2 p=uv*1254.;
  bool right=p.x>678.;
  float x=(p.x-(right?750.:430.))/(right?157.:170.);
  float lash=0.;
  float blink=right?lids.y:lids.x;
  if(x>0.&&x<1.&&p.y>645.&&p.y<900.){
    vec2 edge=contour(x,right);
    float h=edge.y-edge.x;
    float upper=edge.x+h*.85*blink;
    float lower=edge.y-h*.15*blink;
    // Seal the lash line in the last part of a blink.
    float seal=smoothstep(.8,1.,blink)*smoothstep(0.,.1,min(x,1.-x));
    lash=seal*(1.-smoothstep(1.5,4.5,abs(p.y-upper)));
    if(p.y<=upper){
      // Carry the original eyelashes with the lid, tapering to the brow.
      p.y-=(h*.85*blink+seal*2.)*smoothstep(edge.x-72.,upper-12.,p.y);
    }else if(p.y>=lower){
      p.y+=(h*.15*blink+seal*2.)*(1.-smoothstep(lower+3.,edge.y+48.,p.y));
    }else{
      float eyeMask=smoothstep(0.,.18,min(x,1.-x))*smoothstep(0.,6.,min(p.y-upper,lower-p.y));
      float dx=gaze.x*24.*eyeMask;
      vec2 shifted=contour(x-dx/(right?157.:170.),right);
      float y=(p.y-edge.x)/max(h,1.);
      float dy=eyeMask*(gaze.y*9.+gaze.x*(right?3.:-3.));
      p.x-=dx;
      p.y=mix(p.y,clamp(mix(shifted.x,shifted.y,y)-dy,shifted.x+.5,shifted.y-.5),eyeMask);
    }
  }
  color=texture(portrait,p/1254.);
  color.rgb=mix(color.rgb,vec3(.14,.049,.056),lash);
}`;

export function createFace(canvas, image) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
  });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR,
  );
  const uniforms = Object.fromEntries(
    ["turn", "breath", "gaze", "lids", "wink"].map((k) => [
      k,
      gl.getUniformLocation(program, k),
    ]),
  );
  return {
    draw(x, y, tx, ty, breath, blink, wink) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.turn, tx, ty);
      gl.uniform2f(uniforms.gaze, x, y);
      gl.uniform1f(uniforms.breath, breath);
      gl.uniform2f(uniforms.lids, blink, Math.max(blink, wink));
      gl.uniform1f(uniforms.wink, wink);
      gl.drawArrays(gl.TRIANGLES, 0, 96 * 96 * 6);
    },
    dispose() {
      gl.deleteTexture(tex);
      gl.deleteProgram(program);
    },
  };
}
