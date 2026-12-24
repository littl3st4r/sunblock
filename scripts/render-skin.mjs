// Turns a 64x64 Minecraft skin into the character of the hero.
//
//   npm run skin -- path/to/skin.png          classic arms (4 px)
//   npm run skin -- path/to/skin.png --slim   slim arms (3 px)
import sharp from "sharp";

const args = process.argv.slice(2);
const slim = args.includes("--slim");
const input = args.find((arg) => !arg.startsWith("--")) ?? "skins/default.png";
const OUTPUT = "public/skin.webp";
// Keep in sync with the width and height in components/component/character.tsx
const WIDTH = 421;
const HEIGHT = 910;

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
if (info.width !== 64 || info.height !== 64) {
  console.error(`${input} is ${info.width}x${info.height}. Use a 64x64 skin.`);
  process.exit(1);
}

const rad = (degrees) => (degrees * Math.PI) / 180;
const PITCH = rad(9);
const BODY_YAW = rad(-24);
const HEAD_YAW = rad(-34);
const SCALE = 60;

const project = ([x, y, z], yaw) => {
  const depth = -x * Math.sin(yaw) + z * Math.cos(yaw);
  return [
    (x * Math.cos(yaw) + z * Math.sin(yaw)) * SCALE,
    -(y * Math.cos(PITCH) - depth * Math.sin(PITCH)) * SCALE,
  ];
};

const polygons = [];
const bounds = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };

// Paints one visible side, texel by texel. `at` maps texture units to space.
const paint = (u, v, w, h, light, yaw, at) => {
  for (let row = 0; row < h; row++) {
    for (let column = 0; column < w; column++) {
      const offset = ((v + row) * 64 + u + column) * 4;
      if (data[offset + 3] < 128) continue;
      const colour = [0, 1, 2].map((channel) =>
        Math.min(255, Math.round(data[offset + channel] * light))
      );
      const points = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) =>
        project(at((column + x) / w, (row + y) / h), yaw)
      );
      for (const [x, y] of points) {
        bounds.left = Math.min(bounds.left, x);
        bounds.right = Math.max(bounds.right, x);
        bounds.top = Math.min(bounds.top, y);
        bounds.bottom = Math.max(bounds.bottom, y);
      }
      polygons.push(
        `<polygon fill="rgb(${colour})" points="${points
          .map((point) => point.map((value) => value.toFixed(1)).join())
          .join(" ")}"/>`
      );
    }
  }
};

// A body part: x and y are its lowest corner, [u, v] its texture origin.
// With negative yaw the camera sees the front, the player's left and the top.
const part = ({ x, y, size: [w, h, d], uv, overlay, yaw = BODY_YAW, grow = 0.25 }) => {
  for (const [origin, g] of [[uv, 0], [overlay, grow]]) {
    const [u, v] = origin;
    const x0 = x - g, x1 = x + w + g;
    const y0 = y - g, y1 = y + h + g;
    const z0 = -d / 2 - g, z1 = d / 2 + g;
    const mix = (from, to, t) => from + (to - from) * t;
    paint(u + d, v, w, d, 1.08, yaw, (s, t) => [mix(x0, x1, s), y1, mix(z0, z1, t)]);
    paint(u + d + w, v + d, d, h, 0.74, yaw, (s, t) => [x1, mix(y1, y0, t), mix(z1, z0, s)]);
    paint(u + d, v + d, w, h, 1, yaw, (s, t) => [mix(x0, x1, s), mix(y1, y0, t), z1]);
  }
};

const arm = slim ? 3 : 4;
// Far to near, so closer parts cover the ones behind them.
part({ x: -4 - arm, y: 12, size: [arm, 12, 4], uv: [40, 16], overlay: [40, 32] });
part({ x: -4, y: 0, size: [4, 12, 4], uv: [0, 16], overlay: [0, 32] });
part({ x: 0, y: 0, size: [4, 12, 4], uv: [16, 48], overlay: [0, 48] });
part({ x: -4, y: 12, size: [8, 12, 4], uv: [16, 16], overlay: [16, 32] });
part({ x: 4, y: 12, size: [arm, 12, 4], uv: [32, 48], overlay: [48, 48] });
part({ x: -4, y: 24, size: [8, 8, 8], uv: [0, 0], overlay: [32, 0], yaw: HEAD_YAW, grow: 0.5 });

const width = bounds.right - bounds.left;
const height = bounds.bottom - bounds.top;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${bounds.left} ${bounds.top} ${width} ${height}" shape-rendering="crispEdges">${polygons.join("")}</svg>`;

await sharp(Buffer.from(svg), { unlimited: true })
  .resize(WIDTH, HEIGHT, {
    fit: "contain",
    position: "bottom",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .webp({ quality: 90 })
  .toFile(OUTPUT);

console.log(`${input} -> ${OUTPUT}`);
