/**
 * Sculptural organic liquid-glass raymarched SDF shader.
 * Renders smoked translucent lavender-obsidian glass with multi-lobe organic deformation,
 * subtle chromatic Fresnel dispersion, curved softbox studio reflection ribbons,
 * gentle viscous droplets, an expanding ring transition from the preloader into the hero,
 * and hash dithering to prevent 8-bit gradient banding.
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
  uniform float uMorph;     // 0 = active liquid morph, 1 = calm hero centerpiece
  uniform float uScroll;    // 0..1 hero scroll pullback
  uniform float uIntro;     // 1 during intro, 0 once settled in hero
  uniform float uQuality;   // 1.0 desktop, 0.65 mobile (fewer steps)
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

  float organicUndulation(vec3 p, float t, float energy) {
    float w1 = sin(p.x * 1.65 + t * 0.62) * cos(p.y * 1.48 - t * 0.48);
    float w2 = sin((p.y + p.z) * 2.15 - t * 0.42) * cos(p.x * 1.2 + t * 0.35) * 0.55;
    float w3 = sin((p.z - p.x) * 2.8 + t * 0.31) * 0.22;
    return (w1 + w2 + w3) * mix(0.075, 0.145, energy);
  }

  float mapScene(vec3 p) {
    float t = uTime;
    float morphCalm = smoothstep(0.45, 0.88, uMorph);
    // Keep noticeable, graceful organic sculptural motion even after settling into the hero
    float energy = mix(1.0, 0.56, morphCalm);

    float scale = mix(1.0, 1.15, smoothstep(0.55, 1.0, uMorph)) * (1.0 - uScroll * 0.22);
    vec3 shift = vec3(uPointer.x * 0.22, uPointer.y * 0.15 + uScroll * 0.26, -uScroll * 1.35);
    vec3 q = (p - shift) / scale;

    // Slow graceful asymmetric rotation
    float ry = t * 0.14;
    float cy = cos(ry), sy = sin(ry);
    q.xz = mat2(cy, -sy, sy, cy) * q.xz;

    float rx = sin(t * 0.11) * 0.22 + uPointer.y * 0.16;
    float cx = cos(rx), sx = sin(rx);
    q.yz = mat2(cx, -sx, sx, cx) * q.yz;

    // Asymmetric tilted core so silhouette reads sculptural, never a basic sphere
    vec3 coreP = q;
    float stretch = sin(t * 0.44) * 0.11 * energy;
    coreP.x *= 0.92 + stretch;
    coreP.y *= 1.04 - stretch * 0.7;
    coreP.z *= 1.08;

    float d = sdSphere(coreP, 0.94) + organicUndulation(coreP, t, energy);

    // Sculptural merging lobes creating real viscous silhouettes in both intro and hero
    float spread = mix(1.0, 0.72, morphCalm);
    vec3 p1 = vec3(sin(t * 0.48) * 0.56, 0.62 + sin(t * 0.62) * 0.18, cos(t * 0.42) * 0.36) * spread;
    vec3 p2 = vec3(cos(t * 0.41 + 1.9) * 0.78, -0.44 + cos(t * 0.51) * 0.16, sin(t * 0.37) * 0.44) * spread;
    vec3 p3 = vec3(-0.68 + sin(t * 0.34) * 0.22, 0.12 + sin(t * 0.56) * 0.3, 0.36) * spread;
    vec3 p4 = vec3(0.54 + cos(t * 0.39) * 0.22, -0.18 + sin(t * 0.45) * 0.2, -0.42) * spread;
    vec3 pPtr = vec3(uPointer.x * 0.85, uPointer.y * 0.68, 0.3);

    float k = mix(0.68, 0.62, morphCalm);
    d = smin(d, sdSphere(q - p1, mix(0.48, 0.44, morphCalm)), k);
    d = smin(d, sdSphere(q - p2, mix(0.54, 0.48, morphCalm)), k);
    d = smin(d, sdSphere(q - p3, mix(0.46, 0.42, morphCalm)), k);
    d = smin(d, sdSphere(q - p4, mix(0.42, 0.38, morphCalm)), k);
    d = smin(d, sdSphere(q - pPtr, 0.28), 0.64);

    // Two delicate floating glass micro-droplets
    vec3 tiny1 = vec3(sin(t * 0.42) * 0.34 + 0.18, 1.38 + sin(t * 0.68) * 0.12, 0.2);
    vec3 tiny2 = vec3(-0.42 + cos(t * 0.36) * 0.18, 1.12 + cos(t * 0.54) * 0.1, -0.15);
    d = min(d, sdSphere(q - tiny1, 0.056));
    d = min(d, sdSphere(q - tiny2, 0.04));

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

    // Velvety deep indigo-midnight backdrop (#0C002E) with restrained plum halo
    vec3 bgOuter = toLinear(vec3(0.047, 0.000, 0.180));
    vec3 bgGlow  = toLinear(vec3(0.155, 0.052, 0.275));
    float auraRad = smoothstep(1.68, 0.08, length(screen * vec2(0.75, 0.92)));
    vec3 bg = mix(bgOuter, bgGlow, auraRad * 0.72);

    // Expanding luminous transition ring as preloader finishes into hero
    float ringPhase = smoothstep(0.72, 1.0, uMorph);
    float ringEnv = smoothstep(0.72, 0.86, uMorph) * (1.0 - smoothstep(0.95, 1.0, uMorph));
    if (ringEnv > 0.002) {
      float ringR = mix(0.56, 2.25, ringPhase);
      float rdLine = abs(length(screen) - ringR);
      float glow = exp(-rdLine * 22.0) * ringEnv;
      float ang = fract(atan(screen.y, screen.x) / 6.2831853 + 0.5 + uTime * 0.08);
      vec3 rCol = mix(toLinear(vec3(1.0, 0.09, 0.27)), toLinear(vec3(0.94, 0.0, 0.55)), smoothstep(0.0, 0.5, ang));
      rCol = mix(rCol, toLinear(vec3(0.57, 0.0, 1.0)), smoothstep(0.45, 1.0, ang));
      bg += rCol * glow * 0.92;
    }

    vec3 ro = vec3(0.0, 0.0, 4.45);
    vec3 rd = normalize(vec3(screen * 0.58, -1.0));

    float b = dot(ro, rd);
    float c = dot(ro, ro) - 2.45 * 2.45;
    float h = b * b - c;
    vec3 color = bg;

    if (h >= 0.0) {
      float tMin = max(0.0, -b - sqrt(h));
      float tMax = -b + sqrt(h);
      float t = tMin;
      float hit = 0.0;
      float minDist = 100.0;
      int maxSteps = uQuality > 0.8 ? 50 : 34;

      for (int i = 0; i < 50; i++) {
        if (i >= maxSteps) break;
        vec3 p = ro + rd * t;
        float dist = mapScene(p);
        minDist = min(minDist, dist);
        if (dist < 0.0038) {
          hit = 1.0;
          break;
        }
        t += max(dist * 0.9, 0.018);
        if (t > tMax) break;
      }

      if (hit > 0.5) {
        vec3 p = ro + rd * t;
        vec3 N = calcNormal(p);
        vec3 V = -rd;
        vec3 R = reflect(rd, N);

        float ndotv = max(dot(N, V), 0.0);
        float fresnel = pow(1.0 - ndotv, 2.3);
        float fresnelSharp = pow(1.0 - ndotv, 5.2);

        // Studio softbox lighting
        vec3 L1 = normalize(vec3(0.75, 0.88, 0.85));
        vec3 L2 = normalize(vec3(-0.88, 0.28, 0.52));
        vec3 L3 = normalize(vec3(0.15, -0.9, 0.45));

        float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 46.0);
        float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 26.0);
        float wrap = 0.5 + 0.5 * dot(N, L1);

        // Curved studio reflection ribbons mimicking real blown glass
        float ribbonA = smoothstep(0.45, 0.92, sin(R.y * 3.1 + R.x * 1.9 + uTime * 0.14));
        float ribbonB = smoothstep(0.55, 0.95, cos(R.x * 2.7 - R.y * 1.5 - uTime * 0.11));

        // Subtle chromatic dispersion along grazing edges
        vec3 dispRim = vec3(
          pow(1.0 - ndotv, 2.05) * 0.65,
          pow(1.0 - ndotv, 2.45) * 0.42,
          pow(1.0 - ndotv, 2.95) * 0.85
        );

        vec3 glassCore  = toLinear(vec3(0.16, 0.09, 0.26));
        vec3 glassBlush = toLinear(vec3(0.42, 0.19, 0.36));
        vec3 glassRim   = toLinear(vec3(0.78, 0.66, 0.90));

        vec3 glass = mix(glassCore, glassBlush, smoothstep(0.18, 0.92, ndotv) * 0.62);
        glass *= 0.62 + 0.44 * wrap;
        glass += max(dot(N, L3), 0.0) * toLinear(vec3(0.32, 0.10, 0.40)) * 0.36;
        glass += glassRim * fresnel * 0.46;
        glass += dispRim * 0.18;
        glass += toLinear(vec3(0.96, 0.93, 1.0)) * (spec1 * 0.42 + spec2 * 0.2 + fresnelSharp * 0.26);
        glass += toLinear(vec3(0.92, 0.86, 1.0)) * (ribbonA * 0.12 + ribbonB * 0.08) * (0.25 + 0.75 * fresnel);

        // Keep glass sculpted yet calm behind the headline so text stays razor readable
        float heroDim = mix(0.48, 0.92, uIntro);
        float edgeAA = smoothstep(0.0, 0.055, ndotv);
        float blend = clamp(edgeAA * (0.86 + fresnel * 0.14) * heroDim * (1.0 - uScroll * 0.6), 0.0, 1.0);
        color = mix(bg, glass, blend);
      } else {
        float feather = exp(-max(minDist, 0.0) * 14.0) * mix(0.09, 0.14, uIntro) * (1.0 - uScroll * 0.6);
        color += toLinear(vec3(0.54, 0.34, 0.72)) * feather;
      }
    }

    float dither = (hash21(gl_FragCoord.xy + fract(uTime) * 19.0) - 0.5) / 255.0;
    color = max(vec3(0.0), color + dither * 0.012);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
