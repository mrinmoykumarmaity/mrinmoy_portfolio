/**
 * Subtle vertex/fragment shader for the oversized interactive "MM" monogram
 * rendered in the dark midnight footer. Responds smoothly to pointer position
 * with a liquid ripple and crimson-to-violet sheen.
 */

export const FOOTER_MONOGRAM_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uHover;

  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = distance(uv, uPointer);
    float ripple = sin(dist * 14.0 - uTime * 3.2) * exp(-dist * 3.2) * 0.08 * uHover;
    float drift = sin(uv.x * 4.5 + uTime * 0.6) * cos(uv.y * 3.5 - uTime * 0.45) * 0.015;
    pos.z += ripple + drift;
    vWave = ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const FOOTER_MONOGRAM_FRAGMENT = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uHover;

  varying vec2 vUv;
  varying float vWave;

  void main() {
    float dist = distance(vUv, uPointer);
    vec2 dir = normalize(vUv - uPointer + vec2(0.0001));
    float distort = exp(-dist * 3.8) * 0.022 * uHover * sin(dist * 18.0 - uTime * 3.0);
    vec2 sampleUv = vUv + dir * distort;

    vec4 tex = texture2D(uTexture, sampleUv);
    if (tex.a < 0.02) discard;

    // Subtle crimson -> hot pink -> electric violet tint sweeping across the monogram
    float band = smoothstep(0.0, 1.0, vUv.x * 0.85 + 0.15 * sin(uTime * 0.4 + vUv.y * 2.0));
    vec3 c1 = vec3(1.0, 0.09, 0.27);    // #FF1744
    vec3 c2 = vec3(0.937, 0.0, 0.549);  // #EF008C
    vec3 c3 = vec3(0.573, 0.0, 1.0);    // #9200FF
    vec3 grad = mix(c1, c2, smoothstep(0.0, 0.5, band));
    grad = mix(grad, c3, smoothstep(0.5, 1.0, band));

    float spotlight = exp(-dist * 3.2) * uHover;
    vec3 baseTint = mix(vec3(0.20, 0.14, 0.32), grad, 0.26 + spotlight * 0.65);

    float alpha = tex.a * (0.48 + spotlight * 0.42);
    gl_FragColor = vec4(baseTint, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
