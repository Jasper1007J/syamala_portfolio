import {
  WebGLRenderer,
  Scene,
  OrthographicCamera,
  Mesh,
  CircleGeometry,
  ShaderMaterial,
  Vector2,
} from "three";

// Render only on input. The CSS disc is also the fallback for devices without WebGL.
export function mountDisc(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const size = Math.min(640, Math.ceil(host.offsetWidth * devicePixelRatio));
  renderer.setSize(size, size, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 5);
  camera.position.z = 2;
  const light = new Vector2(0.5, 0.72);
  const geometry = new CircleGeometry(1, 160);
  const material = new ShaderMaterial({
    uniforms: { light: { value: light } },
    vertexShader: `varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vUv; uniform vec2 light;
      void main(){
        float a=smoothstep(.0,.82,distance(vUv,light));
        float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5);
        gl_FragColor=vec4(mix(vec3(.95,.11,.19),vec3(.40,.005,.06),a)+.025*(grain-.5),1.);
      }`,
  });
  scene.add(new Mesh(geometry, material));
  host.append(canvas);
  let frame = 0;
  function draw() {
    frame = 0;
    renderer.render(scene, camera);
  }
  function point(e: PointerEvent) {
    light.set(
      0.32 + (0.36 * e.clientX) / innerWidth,
      0.85 - (0.36 * e.clientY) / innerHeight,
    );
    if (!frame) frame = requestAnimationFrame(draw);
  }
  draw();
  host.parentElement?.addEventListener("pointermove", point);
  return () => {
    host.parentElement?.removeEventListener("pointermove", point);
    cancelAnimationFrame(frame);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
