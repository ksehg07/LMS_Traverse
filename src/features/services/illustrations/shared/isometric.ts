const COS_30 = 0.8660254;
const SIN_30 = 0.5;

export interface IsoPoint2D {
  x: number;
  y: number;
}

export interface IsoPoint3D {
  x: number;
  y: number;
  z: number;
}

export interface IsoProjection {
  originX: number;
  originY: number;
  scale?: number;
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export function isoProject(
  x: number,
  y: number,
  z: number,
  projection: IsoProjection,
): IsoPoint2D {
  const scale = projection.scale ?? 1;
  const sx = projection.originX + (x - y) * COS_30 * scale;
  const sy = projection.originY + (x + y) * SIN_30 * scale - z * scale;

  return {
    x: round(sx),
    y: round(sy),
  };
}

export function pointsToPolygon(points: readonly IsoPoint2D[]): string {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

export function isoPath(
  points: readonly IsoPoint3D[],
  projection: IsoProjection,
  closed = false,
): string {
  if (points.length === 0) {
    return "";
  }

  const mapped = points.map((pt) => isoProject(pt.x, pt.y, pt.z, projection));
  const commands = mapped.map((pt, index) => `${index === 0 ? "M" : "L"} ${pt.x} ${pt.y}`);
  if (closed) {
    commands.push("Z");
  }
  return commands.join(" ");
}

export function isoPlane(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  projection: IsoProjection,
): string {
  return isoPath(
    [
      { x, y, z },
      { x: x + w, y, z },
      { x: x + w, y: y + d, z },
      { x, y: y + d, z },
    ],
    projection,
    true,
  );
}

export interface IsoBoxPaths {
  top: string;
  left: string;
  right: string;
  wireframe: string;
}

export function isoBox(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  projection: IsoProjection,
): IsoBoxPaths {
  const p000 = isoProject(x, y, z, projection);
  const p100 = isoProject(x + w, y, z, projection);
  const p110 = isoProject(x + w, y + d, z, projection);
  const p010 = isoProject(x, y + d, z, projection);

  const p001 = isoProject(x, y, z + h, projection);
  const p101 = isoProject(x + w, y, z + h, projection);
  const p111 = isoProject(x + w, y + d, z + h, projection);
  const p011 = isoProject(x, y + d, z + h, projection);

  const poly = (pts: IsoPoint2D[]) =>
    pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`).join(" ") + " Z";

  return {
    top: poly([p001, p101, p111, p011]),
    left: poly([p010, p110, p111, p011]),
    right: poly([p100, p110, p111, p101]),
    wireframe: [
      `M ${p001.x} ${p001.y} L ${p101.x} ${p101.y} L ${p111.x} ${p111.y} L ${p011.x} ${p011.y} Z`,
      `M ${p011.x} ${p011.y} L ${p010.x} ${p010.y} L ${p110.x} ${p110.y} L ${p111.x} ${p111.y}`,
      `M ${p110.x} ${p110.y} L ${p100.x} ${p100.y} L ${p101.x} ${p101.y}`,
      `M ${p000.x} ${p000.y} L ${p010.x} ${p010.y}`,
      `M ${p000.x} ${p000.y} L ${p100.x} ${p100.y}`,
      `M ${p000.x} ${p000.y} L ${p001.x} ${p001.y}`,
    ].join(" "),
  };
}

export function isoDelta(dx: number, dy: number, dz: number, scale = 1): IsoPoint2D {
  return {
    x: round((dx - dy) * COS_30 * scale),
    y: round((dx + dy) * SIN_30 * scale - dz * scale),
  };
}
