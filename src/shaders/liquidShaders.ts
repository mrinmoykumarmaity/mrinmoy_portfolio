/**
 * Raymarched SDF liquid-glass shader inspired by arg.software:
 * Smoked translucent lavender-obsidian glass with soft warm-plum subsurface glow,
 * smooth-unioned (smin) viscous droplets, glossy curved studio reflections,
 * subtle luminous ring transition into the hero, and hash dithering to prevent banding.
 * All colors are authored in sRGB-intuitive values and converted to linear cleanly
 * before Three.js tone mapping / sRGB output encoding.
 */

export const RAYMARCH_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const RAYMARCH_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uMorph;     // 0 = active liquid morph, 1 = calm settled hero centerpiece
  uniform float uScroll;    // 0..1 hero scroll pullback
  uniform float uIntro;     // 1 during intro, 0 once settled in hero
  uniform vec2 uResolution;
  uniform vec2 uPointer;

  varying vec2 vUv;

  vec3 toLinear(vec3 srgb) {
    return pow(max(srgb, vec3(0.0)), vec3(2.2));
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float smin(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }

  float sdSphere(vec3 p, float r) {
    return length(p) - r;
  }

  // Soft, fluid organic wave — intentionally low frequency so it reads as glossy liquid, never spiky
  float softWave(vec3 p, float t, float introMix) {
    float freq = mix(1.35, 1.75, introMix);
    float w1 = sin(p.x * freq + t * 0.65) * cos(p.y * (freq * 0.9) - t * 0.52);
    float w2 = sin((p.y + p.z) * (freq * 1.15) - t * 0.45) * 0.5;
    return (w1 + w2) * mix(0.065, 0.14, introMix);
  }

  float mapScene(vec3 p) {
    float t = uTime;
    // During intro (0..0.78) the liquid stretches organically; toward 0.85..1.0 it calms into a silky form
    float morphCalm = smoothstep(0.45, 0.86, uMorph);
    float introEnergy = 1.0 - morphCalm * 0.72;

    float scale = mix(1.0, 1.12, smoothstep(0.6, 1.0, uMorph)) * (1.0 - uScroll * 0.24);
    vec3 shift = vec3(uPointer.x * 0.2, uPointer.y * 0.14 + uScroll * 0.28, -uScroll * 1.35);
    vec3 q = (p - shift) / scale;

    // Slow graceful rotation
    float ry = t * 0.16;
    float cy = cos(ry), sy = sin(ry);
    q.xz = mat2(cy, -sy, sy, cy) * q.xz;

    float rx = sin(t * 0.11) * 0.18 + uPointer.y * 0.14;
    float cx = cos(rx), sx = sin(rx);
    q.yz = mat2(cx, -sx, sx, cx) * q.yz;

    // Smooth ellipsoidal core breathing gently
    vec3 coreP = q;
    float stretch = sin(t * 0.48) * 0.09 * introEnergy;
    coreP.x *= 1.0 + stretch;
    coreP.y *= 1.0 - stretch * 0.85;
    coreP.z *= 1.06;

    float d = sdSphere(coreP, 1.04) + softWave(coreP, t, introEnergy);

    // Smooth-unioned organic lobes / droplets stretching vertically during intro & coalescing
    float lobeSpread = mix(1.0, 0.34, morphCalm);
    vec3 p1 = vec3(sin(t * 0.55) * 0.62, 0.82 + sin(t * 0.7) * 0.22, cos(t * 0.48) * 0.34) * lobeSpread;
    vec3 p2 = vec3(cos(t * 0.46 + 1.8) * 0.86, -0.58 + cos(t * 0.58) * 0.18, sin(t * 0.4) * 0.42) * lobeSpread;
    vec3 p3 = vec3(-0.74 + sin(t * 0.38) * 0.22, -0.25 + sin(t * 0.62) * 0.35, 0.38) * lobeSpread;
    vec3 p4 = vec3(0.45 + cos(t * 0.44) * 0.28, -0.18, -0.42) * lobeSpread;

    // Subtle pointer-following droplet for tactile interaction
    vec3 pPointer = vec3(uPointer.x * 0.9, uPointer.y * 0.72, 0.28);

    float k = mix(0.68, 0.54, morphCalm);
    d = smin(d, sdSphere(q - p1, mix(0.48, 0.34, morphCalm)), k);
    d = smin(d, sdSphere(q - p2, mix(0.56, 0.36, morphCalm)), k);
    d = smin(d, sdSphere(q - p3, mix(0.44, 0.28, morphCalm)), k);
    d = smin(d, sdSphere(q - p4, mix(0.4, 0.26, morphCalm)), k);
    d = smin(d, sdSphere(q - pPointer, 0.26), 0.62);

    // Two tiny detached glossy micro-droplets drifting above during intro
    float dropFade = smoothstep(0.0, 0.15, uMorph) * (1.0 - smoothstep(0.95, 1.0, uMorph) * 0.3);
    if (dropFade > 0.01) {
      vec3 tiny1 = vec3(sin(t * 0.5) * 0.28, 1.48 + sin(t * 0.78) * 0.14, 0.2);
      vec3 tiny2 = vec3(0.32 + cos(t * 0.44) * 0.18, 1.24 + cos(t * 0.62) * 0.1, -0.15);
      d = min(d, sdSphere(q - tiny1, 0.055));
      d = min(d, sdSphere(q - tiny2, 0.042));
    }

    return d * scale;
  }

  vec3 calcNormal(vec3 p) {
    const float eps = 0.003;
    vec2 k = vec2(1.0, -1.0);
    return normalize(
      k.xyy * mapScene(p + k.xyy * eps) +
      k.yyx * mapScene(p + k.yyx * eps) +
      k.yxy * mapScene(p + k.yxy * eps) +
      k.xxx * mapScene(p + k.xxx * eps)
    );
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec2 screen = (vUv - 0.5) * 2.0 * aspect;

    // Velvety deep indigo-midnight backdrop matching #0C002E with subtle plum aura
    vec3 bgOuter = toLinear(vec3(0.047, 0.000, 0.180)); // #0C002E
    vec3 bgGlow  = toLinear(vec3(0.165, 0.055, 0.285)); // #2A0E49
    float auraRad = smoothstep(1.65, 0.08, length(screen * vec2(0.75, 0.9)));
    vec3 bg = mix(bgOuter, bgGlow, auraRad * 0.78);

    // Expanding luminous crimson -> hot pink -> electric violet ring during intro -> hero transition
    float ringPhase = smoothstep(0.72, 1.0, uMorph);
    float ringEnv = smoothstep(0.72, 0.86, uMorph) * (1.0 - smoothstep(0.95, 1.0, uMorph));
    if (ringEnv > 0.002) {
      float ringR = mix(0.55, 2.2, ringPhase);
      float rdLine = abs(length(screen) - ringR);
      float glow = exp(-rdLine * 22.0) * ringEnv;
      float ang = fract(atan(screen.y, screen.x) / 6.2831853 + 0.5 + uTime * 0.08);
      vec3 rCol = mix(toLinear(vec3(1.0, 0.09, 0.27)), toLinear(vec3(0.94, 0.0, 0.55)), smoothstep(0.0, 0.5, ang));
      rCol = mix(rCol, toLinear(vec3(0.57, 0.0, 1.0)), smoothstep(0.45, 1.0, ang));
      bg += rCol * glow * 0.95;
    }

    // Ray setup
    vec3 ro = vec3(0.0, 0.0, 4.45);
    vec3 rd = normalize(vec3(screen * 0.58, -1.0));

    float b = dot(ro, rd);
    float c = dot(ro, ro) - 2.35 * 2.35;
    float h = b * b - c;

    vec3 color = bg;

    // Smooth blend — deep silky obsidian-violet in hero so gradient text pops effortlessly;
    // fuller glossy smoked-lavender glass during the intro.
    if (h >= 0.0) {
      float tMin = max(0.0, -b - sqrt(h));
      float tMax = -b + sqrt(h);
      float t = tMin;
      float hit = 0.0;
      float minDist = 100.0;

      for (int i = 0; i < 52; i++) {
        vec3 p = ro + rd * t;
        float dist = mapScene(p);
        minDist = min(minDist, dist);
        if (dist < 0.0035) {
          hit = 1.0;
          break;
        }
        t += max(dist * 0.9, 0.015);
        if (t > tMax) break;
      }

      if (hit > 0.5) {
        vec3 p = ro + rd * t;
        vec3 N = calcNormal(p);
        vec3 V = -rd;
        vec3 R = reflect(rd, N);

        float ndotv = max(dot(N, V), 0.0);
        float fresnel = pow(1.0 - ndotv, 2.35);
        float fresnelSharp = pow(1.0 - ndotv, 5.0);

        // Soft studio softbox lights (no harsh neon blowout)
        vec3 L1 = normalize(vec3(0.75, 0.85, 0.9));
        vec3 L2 = normalize(vec3(-0.9, 0.25, 0.55));
        vec3 L3 = normalize(vec3(0.2, -0.85, 0.5));

        float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 42.0);
        float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 24.0);
        float wrap = 0.5 + 0.5 * dot(N, L1);

        // Smoked translucent lavender-plum glass interior with warm rose center blush
        vec3 glassCore  = toLinear(vec3(0.18, 0.10, 0.29));
        vec3 glassBlush = toLinear(vec3(0.40, 0.19, 0.34));
        vec3 glassRim   = toLinear(vec3(0.76, 0.64, 0.86));

        vec3 softStrip = smoothstep(0.32, 0.85, R.y * 0.65 + R.x * 0.35) * toLinear(vec3(0.88, 0.84, 0.96));
        vec3 bottomGlow = max(dot(N, L3), 0.0) * toLinear(vec3(0.32, 0.11, 0.40));

        vec3 glass = mix(glassCore, glassBlush, smoothstep(0.15, 0.92, ndotv) * 0.65);
        glass *= 0.62 + 0.42 * wrap;
        glass += bottomGlow * 0.32;
        glass += glassRim * fresnel * 0.5;
        glass += toLinear(vec3(0.95, 0.92, 1.0)) * (spec1 * 0.38 + spec2 * 0.18 + fresnelSharp * 0.24);
        glass += softStrip * (0.12 + 0.24 * fresnel);

        // Restrain hero glass behind typography so pink->violet gradient text reads razor sharp
        float heroDim = mix(0.42, 0.92, uIntro);
        // Anti-alias outer silhouette smoothly by tapering near grazing angle
        float edgeAA = smoothstep(0.0, 0.06, ndotv);
        float blend = clamp(edgeAA * (0.86 + fresnel * 0.14) * heroDim * (1.0 - uScroll * 0.6), 0.0, 1.0);
        color = mix(bg, glass, blend);
      } else {
        // Subtle outer optical feather eliminates any hard pixel edge
        float feather = exp(-max(minDist, 0.0) * 16.0) * mix(0.08, 0.14, uIntro) * (1.0 - uScroll * 0.6);
        color += toLinear(vec3(0.55, 0.35, 0.72)) * feather;
      }
    }

    // Subtle dither to keep dark indigo gradients completely smooth
    float dither = (hash21(gl_FragCoord.xy + fract(uTime) * 19.0) - 0.5) / 255.0;
    color = max(vec3(0.0), color + dither * 0.012);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
