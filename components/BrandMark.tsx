/**
 * Vasper Energy symbol — a V formed by a solar-panel arm (blue), a leaf arm
 * (green) and a gold spark above the apex. Rebuilt as vector from the supplied
 * logo artwork so it stays sharp at every size and keeps a transparent
 * background for navy, ivory and white surfaces.
 *
 * Symbol colours are sampled from the supplied logo and are intentionally
 * brighter than the UI palette, as in the original artwork.
 */

const PANEL_BLUE = "#1C72D2";
const LEAF_GREEN = "#4CA232";
const LEAF_EDGE = "#3E8C2A";
const LEAF_VEIN = "#37822A";
const SPARK_GOLD = "#F5A81E";

const PANEL_CELLS = [0, 1, 2].flatMap((column) =>
  [0, 1, 2, 3, 4, 5, 6].map((row) => ({
    x: column * 22.7 + 0.75,
    y: row * 41.4 + 0.75,
    key: `${column}-${row}`,
  })),
);

export function BrandMark({
  className = "",
  width = 30,
  height = 38,
  title,
}: {
  className?: string;
  width?: number | string;
  height?: number | string;
  title?: string;
}) {
  return (
    <svg
      viewBox="84 52 300 400"
      width={width}
      height={height}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Solar-panel arm of the V */}
      <g transform="translate(99 181) rotate(-20)">
        {PANEL_CELLS.map((cell) => (
          <rect
            key={cell.key}
            x={cell.x}
            y={cell.y}
            width={21.2}
            height={39.9}
            rx={1.5}
            fill={PANEL_BLUE}
          />
        ))}
      </g>

      {/* Leaf arm of the V — meets the panel at a single point */}
      <path
        d="M262 430Q367 326 360 178Q255 282 262 430Z"
        fill={LEAF_GREEN}
        stroke={LEAF_EDGE}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        d="M350 197Q296 306 267 421"
        stroke={LEAF_VEIN}
        strokeWidth={8}
        strokeLinecap="round"
      />

      {/* Gold spark above the apex */}
      <path
        d="M270 66C276 96 288 106 312 111C288 116 276 126 270 156C264 126 252 116 228 111C252 106 264 96 270 66Z"
        fill={SPARK_GOLD}
      />
    </svg>
  );
}
