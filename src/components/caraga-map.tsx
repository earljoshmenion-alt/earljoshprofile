import { places, type Place } from "@/content/profile";
import { Reveal } from "./reveal";

// A route diagram of northeastern Mindanao, not a survey map: pins are placed
// by approximate lat/lon on a simple linear projection.
const W = 600;
const H = 520;
const PAD_X = 40;
const PAD_Y = 30;
const LON = [125.25, 126.35] as const;
const LAT = [9.95, 8.85] as const; // north at top

function project(lat: number, lon: number) {
  const x = PAD_X + ((lon - LON[0]) / (LON[1] - LON[0])) * (W - PAD_X * 2);
  const y = PAD_Y + ((LAT[0] - lat) / (LAT[0] - LAT[1])) * (H - PAD_Y * 2);
  return { x: Math.round(x), y: Math.round(y) };
}

// Route drawn south to north, then across to Siargao.
const routeOrder = ["butuan", "kitcharao", "surigao", "siargao"];

function Pin({ place }: { place: Place }) {
  const { x, y } = project(place.lat, place.lon);
  const isProject = place.kind === "project";
  const below = place.labelPlacement === "below";
  const lx = below ? x : x + 18;
  const ly = below ? y + 34 : y + 5;
  const anchor = below ? "middle" : "start";

  return (
    <g>
      <circle cx={x} cy={y} r={15} className={isProject ? "fill-accent/15" : "fill-ink/5"} />
      {isProject ? (
        <circle cx={x} cy={y} r={5.5} className="fill-accent" />
      ) : (
        <circle cx={x} cy={y} r={5} strokeWidth={2} className="fill-canvas stroke-ink" />
      )}
      <text x={lx} y={ly} textAnchor={anchor} fontSize={15} fontWeight={600} className="fill-ink max-sm:hidden">
        {place.name}
      </text>
      <text x={lx} y={ly + 18} textAnchor={anchor} fontSize={11} className="fill-ink-muted font-mono max-sm:hidden">
        {place.note}
      </text>
    </g>
  );
}

// Straight segments over land; the hop across to Siargao arcs upward so the
// line clears the Surigao label and reads as a sea crossing.
function routePath() {
  const pts = routeOrder
    .map((id) => places.find((p) => p.id === id))
    .filter((p): p is Place => Boolean(p))
    .map((p) => ({ ...project(p.lat, p.lon), id: p.id }));
  if (pts.length === 0) return "";

  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    if (b.id === "siargao") {
      const cx = (a.x + b.x) / 2;
      const cy = Math.min(a.y, b.y) - 80;
      d += ` Q ${cx} ${cy} ${b.x} ${b.y}`;
    } else {
      d += ` L ${b.x} ${b.y}`;
    }
  }
  return d;
}

export function CaragaMap() {
  const route = routePath();

  const latLines = [9.5, 9.0].map((lat) => ({ lat, y: project(lat, LON[0]).y }));
  const lonLines = [125.5, 126.0].map((lon) => ({ lon, x: project(LAT[0], lon).x }));

  return (
    <section id="map" aria-labelledby="map-heading" className="border-b border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 id="map-heading" className="font-display text-5xl leading-[0.98] tracking-[-0.01em] text-ink sm:text-6xl">
            Shipped across <em>Caraga</em>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">
            Systems built for businesses, schools and households in Northeastern Mindanao.
          </p>

          <ol className="mt-10 border-t border-line">
            {places.map((place) => (
              <li key={place.id} className="border-b border-line">
                <a href={place.href} className="group flex items-center justify-between gap-4 py-4">
                  <span className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                        place.kind === "project" ? "bg-accent" : "border-2 border-ink"
                      }`}
                    />
                    <span>
                      <span className="block text-base font-semibold text-ink">{place.name}</span>
                      <span className="block text-sm text-ink-muted">{place.note}</span>
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-ink-muted transition-colors group-hover:text-accent">
                    {place.cta} →
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <figure>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-labelledby="map-title map-desc"
              className="h-auto w-full"
            >
              <title id="map-title">Diagram of the Caraga region, Mindanao</title>
              <desc id="map-desc">
                Pins for {places.map((p) => `${p.name} (${p.note})`).join(", ")}.
              </desc>

              <defs>
                <pattern id="map-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="1" className="fill-line-strong" />
                </pattern>
              </defs>
              <rect width={W} height={H} fill="url(#map-dots)" opacity={0.55} />

              {/* Graticule */}
              {latLines.map(({ lat, y }) => (
                <g key={lat}>
                  <line x1={0} x2={W} y1={y} y2={y} strokeDasharray="2 6" className="stroke-line-strong" />
                  <text x={6} y={y - 6} fontSize={10} className="fill-ink-muted font-mono">
                    {lat.toFixed(1)}°N
                  </text>
                </g>
              ))}
              {lonLines.map(({ lon, x }) => (
                <g key={lon}>
                  <line x1={x} x2={x} y1={0} y2={H} strokeDasharray="2 6" className="stroke-line-strong" />
                  <text x={x + 6} y={H - 8} fontSize={10} className="fill-ink-muted font-mono">
                    {lon.toFixed(1)}°E
                  </text>
                </g>
              ))}

              {/* North marker */}
              <g transform={`translate(${W - 34} 30)`} className="fill-ink-muted">
                <path d="M0 -14 L6 4 L0 0 L-6 4 Z" />
                <text y={20} textAnchor="middle" fontSize={10} className="font-mono">
                  N
                </text>
              </g>

              {/* Route */}
              <path
                d={route}
                fill="none"
                strokeWidth={1.5}
                strokeDasharray="5 6"
                strokeLinejoin="round"
                className="stroke-accent"
              />

              {places.map((place) => (
                <Pin key={place.id} place={place} />
              ))}
            </svg>
            <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" /> Project
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border-2 border-ink" aria-hidden="true" /> Hometown
              </span>
              <span>Caraga, Mindanao · diagram, not to scale</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
