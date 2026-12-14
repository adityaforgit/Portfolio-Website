const vertexSource = `
  attribute vec3 position;
  attribute vec3 normal;
  attribute float groove;
  uniform vec2 tilt;
  uniform float aspect;
  varying vec3 surfaceNormal;
  varying vec3 surfacePosition;
  varying float strand;

  vec3 rotate(vec3 p) {
    float sy = sin(tilt.y), cy = cos(tilt.y);
    float sx = sin(tilt.x), cx = cos(tilt.x);
    p = vec3(cy * p.x + sy * p.z, p.y, cy * p.z - sy * p.x);
    return vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
  }

  void main() {
    vec3 p = rotate(position);
    float scale = 0.72 / (1.0 - p.z * 0.13);
    surfacePosition = p;
    surfaceNormal = rotate(normal);
    strand = groove;
    gl_Position = vec4(p.x * scale / aspect, p.y * scale + 0.025, -p.z * 0.42, 1.0);
  }
`;

const fragmentSource = `
  precision mediump float;
  varying vec3 surfaceNormal;
  varying vec3 surfacePosition;
  varying float strand;

  void main() {
    vec3 n = normalize(surfaceNormal);
    vec3 key = normalize(vec3(-0.45, 0.70, 0.60));
    vec3 fill = normalize(vec3(0.75, -0.25, 0.34));
    vec3 eye = normalize(vec3(0.0, 0.0, 4.0) - surfacePosition);
    float diffuse = max(dot(n, key), 0.0);
    float silk = pow(max(dot(n, normalize(key + eye)), 0.0), 22.0);
    float rim = pow(1.0 - max(dot(n, eye), 0.0), 3.0);
    vec3 base = mix(vec3(0.125, 0.032, 0.32), vec3(0.49, 0.205, 0.88), diffuse);
    base += vec3(0.16, 0.08, 0.35) * max(dot(n, fill), 0.0);
    base += vec3(0.47, 0.38, 0.62) * silk + vec3(0.14, 0.085, 0.31) * rim;
    gl_FragColor = vec4(base * (0.67 + strand * 0.33), 1.0);
  }
`;

function center(angle) {
  const radius = 0.79 + 0.27 * Math.sin(3 * angle);
  return [
    radius * Math.cos(2 * angle),
    radius * Math.sin(2 * angle),
    0.30 * Math.cos(3 * angle),
  ];
}

function cross([ax, ay, az], [bx, by, bz]) {
  return [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
}

function unit(vector) {
  const length = Math.hypot(...vector);
  return vector.map((value) => value / length);
}

function knotMesh() {
  const segments = 210;
  const sides = 126;
  const vertices = new Float32Array((segments + 1) * (sides + 1) * 7);
  const indices = new Uint16Array(segments * sides * 6);
  let vertexOffset = 0;
  let indexOffset = 0;

  for (let step = 0; step <= segments; step++) {
    const angle = step * 2 * Math.PI / segments;
    const point = center(angle);
    const before = center(angle - 0.001);
    const after = center(angle + 0.001);
    const tangent = unit(after.map((value, axis) => value - before[axis]));
    const side = unit(cross(tangent, [0, 0, 1]));
    const up = cross(tangent, side);

    for (let face = 0; face <= sides; face++) {
      const turn = face * 2 * Math.PI / sides;
      const strand = 0.5 + 0.5 * Math.cos(turn * 18);
      const radius = 0.184 + 0.012 * strand;
      const cos = Math.cos(turn);
      const sin = Math.sin(turn);

      for (let axis = 0; axis < 3; axis++) {
        const normal = cos * side[axis] + sin * up[axis];
        vertices[vertexOffset + axis] = point[axis] + radius * normal;
        vertices[vertexOffset + 3 + axis] = normal;
      }
      vertices[vertexOffset + 6] = strand;
      vertexOffset += 7;

      if (step < segments && face < sides) {
        const start = step * (sides + 1) + face;
        const next = start + sides + 1;
        indices.set([start, next, start + 1, next, next + 1, start + 1], indexOffset);
        indexOffset += 6;
      }
    }
  }

  return { vertices, indices };
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export function createKnotRenderer(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return null;

  const program = gl.createProgram();
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (program && vertex && fragment) {
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
  }
  if (vertex) gl.deleteShader(vertex);
  if (fragment) gl.deleteShader(fragment);
  if (!program || !vertex || !fragment || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (program) gl.deleteProgram(program);
    return null;
  }

  const { vertices, indices } = knotMesh();
  const vertexBuffer = gl.createBuffer();
  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  for (const [name, size, offset] of [['position', 3, 0], ['normal', 3, 12], ['groove', 1, 24]]) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 28, offset);
  }

  const aspect = gl.getUniformLocation(program, 'aspect');
  const tilt = gl.getUniformLocation(program, 'tilt');

  return {
    draw(x, y) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(tilt, x, y);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    },
    resize(width, height) {
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(aspect, width / height);
    },
    dispose() {
      gl.deleteBuffer(vertexBuffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteProgram(program);
    },
  };
}
