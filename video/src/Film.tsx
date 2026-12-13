import React from "react";
import data from "../assets/site.json";
import visit from "../assets/visit.json";
const D: any = data,
  sun = "#ffc328",
  paper = "#faf9f6",
  pi = Math.PI;
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const e = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const at = (
  left: number,
  top: number,
  width?: number,
  height?: number,
): React.CSSProperties => ({ position: "absolute", left, top, width, height });
const html = (__html: string) => ({ __html });
const css =
  D.css +
  `
#mount,.film{width:1920px;height:1080px;overflow:hidden}
.film{position:relative;background:#090909;color:var(--paper);font:16px Inter;isolation:isolate}
.film *,.film *:before,.film *:after{animation:none!important;transition:none!important}
.film .label{font:600 23px/1.3 Consolas,monospace;color:var(--sun);letter-spacing:.1em;text-transform:uppercase}
.film .lead{font:560 93px/1.025 Inter;letter-spacing:-.062em;white-space:pre-line}
.film .word{font:670 132px/1 Display;letter-spacing:-.059em;margin-left:-.045em}
.film .detail{font:440 35px/1.33 Inter;letter-spacing:-.027em;color:#d4d2ce;white-space:pre-line}
.film .label:before{content:'';display:inline-block;height:3px;width:52px;background:var(--sun);vertical-align:middle;margin-right:22px}
.film .relayScreen em{font-size:28px;font-weight:520}
.film .relayScreen small{font-family:Display;font-size:14px}
.film .relayScreen b{font-weight:610}
.film #display .appTabs button{color:#eee}
.film #display .appTabs button[aria-pressed=true]{color:var(--sun)}
.film #display .appAction{flex-shrink:0}
.film .surface{background:radial-gradient(ellipse at 53% 43%,#d3b89026,transparent 60%)}
.film .micro{font:500 21px Consolas;letter-spacing:.08em;text-transform:uppercase}
`;
function Phone({
  x,
  y,
  s = 1,
  turn = 0,
  tilt = 0,
  pitch = 0,
  screen = "main",
  light = 0,
  content,
}: any) {
  const body = D[screen] || screen;
  return (
    <div
      id="rig"
      style={{
        ...at(x - 150 * s, y - 319.5 * s),
        transform: "scale(" + s + ")",
      }}
    >
      <div
        id="rotor"
        style={{
          transform: `rotateZ(${tilt}deg) rotateX(${pitch}deg) rotateY(${turn}deg)`,
        }}
      >
        <div
          style={{ display: "contents" }}
          dangerouslySetInnerHTML={html(D.phone)}
        />
        <div className="front">
          <div id="display">
            {content || (
              <div
                style={{ display: "contents" }}
                dangerouslySetInnerHTML={html(body)}
              />
            )}
          </div>
        </div>
        {light > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 3,
              borderRadius: 42,
              transform: "rotateY(180deg) translateZ(17px)",
              backfaceVisibility: "hidden",
              background:
                "linear-gradient(115deg,transparent 30%,#ffffff90,transparent 65%)",
              backgroundSize: "350% 100%",
              backgroundPosition: 100 - light * 100 + "% 50%",
            }}
          />
        )}
      </div>
    </div>
  );
}
function Copy({
  x = 132,
  y = 300,
  k,
  h,
  d = "",
  size = 93,
  f = 1,
  w = 1000,
}: any) {
  return (
    <div style={{ ...at(x, y + 22 * (1 - f), w), opacity: f }}>
      <div className="label">{k}</div>
      <div className="lead" style={{ fontSize: size, marginTop: 34 }}>
        {h}
        {!h.endsWith("?") && <span style={{ color: sun }}>.</span>}
      </div>
      {d && (
        <div className="detail" style={{ marginTop: 32 }}>
          {d}
        </div>
      )}
    </div>
  );
}
function Brand({ t, end = false, thumb = false, qr = false }: any) {
  const r = end ? 1 : e(t, 7.1, 9.22),
    spin = end ? 0 : e(t, 11.64, 14.76),
    a = thumb ? 1 : end ? e(t, 106.65, 107.6) : e(t, 8.22, 9.15);
  return (
    <>
      {thumb && (
        <Phone x={1263} y={572} s={1.31} tilt={-10} turn={12} screen="main" />
      )}
      <Phone
        x={thumb ? 1570 : end ? 1455 : 1100 + 340 * r - 60 * spin}
        y={thumb ? 516 : end ? 500 : 1325 - 851 * r}
        s={thumb ? 1.33 : end ? 1.24 : 4.1 - 2.92 * r}
        tilt={
          thumb ? 13 : end ? 12 - 3 * e(t, 106.5, 113) : 25 - r * 10 - spin * 21
        }
        turn={end ? 196 - 10 * e(t, 106.3, 113) : 215 - r * 21 - spin * 200}
        pitch={end ? -7 : 12 - 15 * r + 6 * spin}
        light={end ? e(t, 106.5, 110) : e(t, 7, 10.5)}
      />
      <div
        style={{
          ...at(127, thumb ? 317 : qr ? 103 : end ? 247 : 283, 1090),
          opacity: a,
          transform: "translateY(" + (1 - a) * 34 + "px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img width="83" src={D.mark} />
          <div
            className="micro"
            style={{ color: sun, fontWeight: 600, fontSize: 24 }}
          >
            {thumb
              ? "iQOO 16   /   CONCEPT"
              : end
                ? "Designed around iQOO 16"
                : "iQOO 16   /   ANDROID CONCEPT"}
          </div>
        </div>
        <div
          className="word"
          style={{ marginTop: 34, fontSize: thumb ? 136 : 140 }}
        >
          PARALLAX
        </div>
        <div
          className="lead"
          style={{
            fontSize: thumb ? 77 : 76,
            marginTop: 34,
            opacity: end || thumb ? 1 : e(t, 9, 9.75),
          }}
        >
          Beyond the Reach
          <br />
          of Networks<span style={{ color: sun }}>.</span>
        </div>
        {qr && (
          <div
            style={{
              display: "flex",
              gap: 45,
              alignItems: "center",
              marginTop: 44,
              opacity: e(t, 107.14, 107.66),
            }}
          >
            <svg
              width={visit.size * 7}
              height={visit.size * 7}
              viewBox={`0 0 ${visit.size} ${visit.size}`}
              shapeRendering="crispEdges"
            >
              <rect width={visit.size} height={visit.size} fill="#fff" />
              <path fill="#090909" d={visit.d} />
            </svg>
            <div>
              <div className="label">Scan to explore</div>
              <div
                style={{
                  fontWeight: 550,
                  fontSize: 43,
                  letterSpacing: "-.045em",
                  marginTop: 14,
                }}
              >
                {new URL(visit.url).host}
              </div>
              <div
                style={{
                  fontSize: 25,
                  letterSpacing: "-.02em",
                  color: "#d4d2ce",
                  marginTop: 32,
                  lineHeight: 1.35,
                }}
              >
                Concept proposal for
                <br />
                iQOO Builders Cup India Edition 2026
              </div>
            </div>
          </div>
        )}
        {end && !thumb && !qr && (
          <div
            style={{
              fontSize: 28,
              letterSpacing: "-.02em",
              marginTop: 52,
              color: "#d4d2ce",
            }}
          >
            Concept proposal for iQOO Builders Cup India Edition 2026.
          </div>
        )}
      </div>
    </>
  );
}
// Orthographic cutaway. The west corridor, Bay 2, racks, stairs and offices follow plan.svg.
const walls = [
  [0, 88, 418, 88],
  [0, 88, 0, 449],
  [418, 88, 418, 449],
  [0, 449, 418, 449],
  [108, 88, 108, 282],
  [162, 88, 162, 282],
  [342, 88, 342, 282],
  [0, 282, 35, 282],
  [57, 282, 108, 282],
  [162, 282, 223, 282],
  [265, 282, 342, 282],
  [162, 160, 242, 160],
  [264, 160, 342, 160],
  [0, 335, 80, 335],
  [102, 335, 267, 335],
  [289, 335, 418, 335],
  [195, 335, 195, 449],
  [322, 335, 322, 449],
  [0, 190, 48, 190],
  [70, 190, 108, 190],
  [345, 215, 418, 215],
  [0, 400, 44, 400],
  [66, 400, 126, 400],
  [126, 335, 126, 400],
];
function Plan({ t, spatial = false, focus = false }: any) {
  const x0 = spatial ? 1298 : focus ? 1270 : 1285,
    y0 = spatial ? 509 : 531;
  const a =
    ((spatial ? -30 + 8 * e(t, 46, 54) : focus ? -15 : -30 + 6 * e(t, 0, 6)) *
      pi) /
    180;
  const scale = spatial ? 2.02 : focus ? 2.36 : 2.16,
    depth = spatial ? 0.62 + 0.12 * e(t, 46, 55) : 0.54;
  function P(x: number, y: number, z = 0) {
    x -= 210;
    y -= 269;
    return [
      x0 + scale * (x * Math.cos(a) - y * Math.sin(a)),
      y0 + scale * depth * (y * Math.cos(a) + x * Math.sin(a)) - scale * z,
    ];
  }
  const pts = (...a: number[][]) =>
    a.map((p) => P(p[0], p[1], p[2]).join(",")).join(" ");
  function block(
    x: number,
    y: number,
    w: number,
    h: number,
    z: number,
    fill: string,
    line: string,
    base = 0,
  ) {
    const A = [x, y, z],
      B = [x + w, y, z],
      C = [x + w, y + h, z],
      F = [x, y + h, z];
    return (
      <g stroke={line} strokeWidth="1.15" strokeLinejoin="round">
        <polygon
          fill="#191816"
          points={pts(A, F, [x, y + h, base], [x, y, base])}
        />
        <polygon
          fill="url(#sidewall)"
          points={pts(F, C, [x + w, y + h, base], [x, y + h, base])}
        />
        <polygon fill={fill} points={pts(A, B, C, F)} />
      </g>
    );
  }
  const path = e(t, 50.8, 54.15),
    spread = e(t, 53.85, 55.45),
    fix = e(t, 55.7, 56.35),
    zone = e(t, 56.82, 57.44);
  const px = 26 + Math.min(1, path * 1.45) * 109 + spread * 17 - fix * 17,
    py = 308 - Math.max(0, (path - 0.69) / 0.31) * 87 + spread * 11 - fix * 11;
  const [mx, my] = P(px, py, 3),
    radius = scale * (13 + spread * 43 - 48 * fix);
  const A = P(240, 214),
    B = P(116, 306),
    C = P(275, 387);
  const transform =
    "matrix(" +
    [
      scale * Math.cos(a),
      scale * depth * Math.sin(a),
      -scale * Math.sin(a),
      scale * depth * Math.cos(a),
      ...P(0, 0),
    ].join(" ") +
    ")";
  const fade = focus ? 1 : spatial ? e(t, 45.68, 47.2) : 1;
  return (
    <div style={{ ...at(0, 0, 1920, 1080), opacity: fade }}>
      <svg width="1920" height="1080" style={at(0, 0)}>
        <defs>
          <linearGradient id="sidewall" x1="0" y1="0" x2=".3" y2="1">
            <stop stopColor="#5a5346" />
            <stop offset="1" stopColor="#211f1c" />
          </linearGradient>
          <linearGradient id="slab" x1=".12" y1="0" x2=".81" y2="1">
            <stop stopColor="#4b4439" />
            <stop offset=".48" stopColor="#232220" />
            <stop offset="1" stopColor="#141514" />
          </linearGradient>
          <pattern
            id="hatches"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(32)"
          >
            <rect width="8" height="8" fill="#ffc32822" />
            <path d="M0 0V8" stroke={sun} strokeWidth="1.3" />
          </pattern>
          <radialGradient id="fadeGrid">
            <stop stopColor="white" />
            <stop offset="1" stopColor="black" />
          </radialGradient>
          <mask id="pMask">
            <ellipse cx={x0} cy="510" rx="900" ry="540" fill="url(#fadeGrid)" />
          </mask>
        </defs>
        <g mask="url(#pMask)">
          <g transform={transform} stroke="#d9c5a940" strokeWidth=".6">
            {seq(49).map((i) => (
              <path
                key={i}
                d={`M-600 ${i * 24 - 320}h1700 M${i * 24 - 320} -600v1700`}
              />
            ))}
          </g>
        </g>
        {block(-6, 82, 430, 373, -3, "#141414", "#52483a", -21)}
        {block(-4, 84, 426, 369, 0, "url(#slab)", "#9e8f75", -8)}
        <g transform={transform}>
          {seq(27).map((i) => (
            <path
              key={i}
              d={`M${i * 16} 88V449 M0 ${Math.min(448, 88 + i * 16)}H418`}
              stroke="#d6c3a329"
              strokeWidth=".52"
            />
          ))}
          <path d="M0 282H418V335H0ZM108 88H162V282H108Z" fill="#d5cbbb12" />
          <rect
            x="162"
            y="160"
            width="180"
            height="122"
            fill="url(#hatches)"
            opacity={
              focus
                ? 0.16 + 0.68 * e(t, 15.6, 17.33)
                : spatial
                  ? 0.05 + 0.76 * zone
                  : 0.18
            }
          />
          {seq(16).map((i) => (
            <path
              key={i}
              d={"M349 " + (99 + i * 7) + "h62M132 " + (337 + i * 7) + "h57"}
              stroke="#8e8470"
              strokeWidth="1.5"
            />
          ))}
          {[
            [35, 282],
            [48, 190],
            [242, 160],
            [80, 335],
            [267, 335],
          ].map(([x, y], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) scale(1 ${i > 2 ? -1 : 1})`}
              d="M0 0V-22A22 22 0 0 1 22 0"
              stroke="#c7bdab"
              fill="none"
              strokeWidth=".76"
            />
          ))}
          <text
            x="252"
            y="255"
            fill={sun}
            fontSize="21"
            textAnchor="middle"
            fontWeight="700"
          >
            BAY 2
          </text>
        </g>
        {seq(3).map((i) => (
          <g key={i}>
            {seq(4).map((j) => (
              <g key={j}>
                {block(
                  10 + i * 32,
                  101 + j * 18,
                  18,
                  16,
                  11,
                  "#554e43",
                  "#9a8c76",
                )}
              </g>
            ))}
          </g>
        ))}
        {seq(2).map((i) => (
          <g key={i}>
            {seq(8).map((j) => (
              <g key={j}>
                {block(
                  173 + j * 19,
                  102 + i * 23,
                  17,
                  16,
                  9,
                  "#493f30",
                  "#89795d",
                )}
              </g>
            ))}
          </g>
        ))}
        {[
          [11, 234, 80, 34],
          [209, 350, 25, 73],
          [344, 354, 51, 67],
          [17, 352, 55, 29],
        ].map(([x, y, w, h], i) => (
          <g key={i}>{block(x, y, w, h, 10, "#44403b", "#807766")}</g>
        ))}
        {walls.map(([x, y, u, v], i) => (
          <g key={i}>
            {block(
              x,
              y,
              u - x + 3,
              v - y + 3,
              (i < 4 ? 24 : 17) * fade,
              "#b8ad98",
              "#e8d7ba90",
            )}
          </g>
        ))}
        {spatial ? (
          <g>
            <g opacity={1 - zone}>
              <polyline
                points={pts(
                  [26, 308, 3],
                  [Math.min(px, 135), 308, 3],
                  [px, py, 3],
                )}
                fill="none"
                stroke={sun}
                strokeWidth="6"
                strokeDasharray="12 10"
              />
              <ellipse
                cx={mx}
                cy={my}
                rx={radius}
                ry={radius * depth}
                fill="#ffc32829"
                stroke={sun}
                strokeDasharray="6 6"
                strokeWidth="2.5"
              />
              <circle
                cx={mx}
                cy={my}
                r="11"
                fill={sun}
                stroke="white"
                strokeWidth="4"
              />
            </g>
          </g>
        ) : focus ? (
          <g
            opacity={e(t, 16.5, 17.3)}
            transform={`translate(${A[0]} ${A[1] - 18})`}
          >
            <path d="M0 0V-125" stroke={sun} strokeWidth="3" />
            <circle r="13" fill={sun} />
            <rect
              x="-72"
              y="-212"
              width="144"
              height="90"
              fill="#171613"
              stroke={sun}
              strokeWidth="4"
              strokeDasharray="12 7"
            />
            <text textAnchor="middle" y="-151" fontSize="52" fill={sun}>
              ?
            </text>
          </g>
        ) : (
          <g>
            {[
              [A, B],
              [B, C],
            ].map(([p, q], i) => (
              <path
                key={i}
                d={`M${p[0]} ${p[1] - 55}L${q[0]} ${q[1] - 55}`}
                stroke={sun}
                strokeWidth="5"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={e(t, 1 + i * 0.92, 2.3 + i * 0.9)}
              />
            ))}
          </g>
        )}
      </svg>
      {!spatial &&
        !focus &&
        [A, B, C].map(([x, y], i) => (
          <div key={i}>
            <div
              style={{
                ...at(x - 60, y - 21, 120, 42),
                borderRadius: "50%",
                boxShadow: "0 0 46px #ffc32859",
                border: "2px solid #ffc32888",
              }}
            />
            <Phone
              x={x}
              y={y - 85}
              s={0.275}
              turn={-14}
              screen={
                '<div class="relayScreen" style="background:#141311"><strong style="font-size:156px;color:#ffc328">' +
                "ABC"[i] +
                "</strong></div>"
              }
            />
          </div>
        ))}
      {spatial && (
        <div
          style={{
            ...at(0, 0, 1920, 1080),
            opacity:
              e(t, 46.5, 47.4) -
              e(t, 49.7, 50.55) +
              e(t, 55.25, 55.9) -
              e(t, 56.52, 57.05),
          }}
        >
          <svg width="1920" height="1080" style={at(0, 0)}>
            <path
              d={`M${mx} ${my - 96}L${mx + 122} ${my - 293}v101Z`}
              fill="#ffc3281f"
              stroke="#ffc32888"
              strokeWidth="1.5"
            />
          </svg>
          <div
            style={{
              ...at(mx + 110, my - 291, 102, 102),
              background: "#131313",
              padding: 9,
              boxShadow: "0 0 36px #ffc32847",
            }}
            dangerouslySetInnerHTML={html(D.marker)}
          />
        </div>
      )}
      {spatial && (
        <div style={{ opacity: 1 - zone }}>
          <Phone
            x={mx}
            y={my - 93}
            turn={-15 + path * 38}
            s={0.25}
            screen="fix"
          />
        </div>
      )}
    </div>
  );
}

function Relay({ t }: any) {
  const u = e(t, 25.35, 26.58),
    first = e(t, 28.7, 29.24) - e(t, 31.66, 32.47),
    second = e(t, 33.6, 34.55) - e(t, 40.28, 40.9),
    back = e(t, 41.18, 41.65);
  const X = [354, 960 - 88 * first + 90 * second - 88 * back, 1566],
    y = 553;
  const stage =
    t < 30.94
      ? 0
      : t < 32.1
        ? 1
        : t < 37.2
          ? 2
          : t < 40.16
            ? 3
            : t < 42.77
              ? 4
              : 5;
  const [when, title] =
    t < 28.6
      ? [25.25, "One signed report"]
      : t < 31.95
        ? [28.6, "A nearby phone stores a copy"]
        : t < 33.82
          ? [31.95, "The link breaks. The copy stays."]
          : t < 37.22
            ? [33.82, "A new contact across the building"]
            : t < 38.88
              ? [37.22, "Stored on C. Still pending on A."]
              : t < 42.77
                ? [38.88, "The signed receipt travels back"]
                : [42.77, "Storage verified"];
  return (
    <>
      <div
        style={{
          ...at(0, 105, 1920),
          textAlign: "center",
          opacity: 0.38 + 0.62 * e(t, when, when + 0.34),
        }}
      >
        <div className="lead" style={{ fontSize: 66 }}>
          {title}
        </div>
        <div className="micro" style={{ marginTop: 21, color: sun }}>
          {t < 28.6
            ? "UFS storage   /   Local queue"
            : t < 32
              ? "Bluetooth or Wi-Fi   /   Local contact"
              : t < 38.88
                ? "Store and forward   /   No direct A–C link"
                : "Receipt for this report   /   Review unknown"}
        </div>
      </div>
      <svg width={1920} height={1080} style={{ ...at(0, 0), opacity: u }}>
        {[Math.max(first, back), second].map((v, i) => (
          <g key={i}>
            <path
              d={`M${X[i]} ${y}H${X[i + 1]}`}
              stroke="#ffffff42"
              strokeDasharray="7 7"
              strokeWidth="2"
            />
            <path
              d={`M${X[i]} ${y}H${X[i + 1]}`}
              stroke={t >= 38.88 ? paper : sun}
              opacity={v}
              strokeWidth="4"
            />
          </g>
        ))}
        {[
          [0, 1, 29.31, 30.94],
          [1, 2, 35.22, 37.2],
          [2, 1, 38.9, 40.16],
          [1, 0, 41.65, 42.77],
        ].map(([a, b, i, j]) => {
          let p = e(t, i, j),
            x = X[a] + (X[b] - X[a]) * (0.29 + 0.42 * p);
          return t >= i && t < j ? (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle fill={a < b ? sun : paper} r="40" opacity=".13" />
              <circle fill={a < b ? sun : paper} r="25" />
              <path
                d={a < b ? "M-9 0H9M1 -8L9 0L1 8" : "M-11 0l7 8 15-16"}
                stroke="#151515"
                strokeWidth="5"
                fill="none"
              />
            </g>
          ) : null;
        })}
      </svg>
      {X.map((x, i) => (
        <div key={i} style={{ opacity: i === 0 ? 1 : u }}>
          <Phone
            x={i === 0 ? 510 + (x - 510) * u : 510 + (x - 510) * u}
            y={y}
            s={i === 0 ? 1.03 - 0.11 * u : 0.92}
            turn={0}
            screen={D["r" + stage][i]
              .replace("Draft", t > 27 ? "Pending" : "Saved here")
              .replace("Verified", "Verified ✓")}
          />
        </div>
      ))}
    </>
  );
}
function Spatial({ t }: any) {
  const rise = e(t, 44, 45.65),
    a = e(t, 45.4, 46.5);
  const [start, k, h, d] =
    t < 50.77
      ? [
          44,
          "Camera + ARCore",
          "One shared\nreference",
          "Align the map to a printed marker.",
        ]
      : t < 54
        ? [
            50.77,
            "Accelerometer + gyroscope",
            "Steps and turns",
            "Short estimates between landmarks.",
          ]
        : t < 55.66
          ? [54, "Tracking quality", "Drift grows", ""]
          : t < 56.86
            ? [55.66, "Landmark in view", "Realign", ""]
            : [56.86, "Manual fallback", "Zone only", ""];
  return (
    <>
      <div style={{ opacity: 1 - a }}>
        <Phone
          x={1340 + 140 * rise}
          y={1110 + 110 * rise}
          turn={197 - 12 * rise}
          pitch={-5}
          tilt={12 - 5 * rise}
          s={2.8 + 1.1 * rise}
        />
      </div>
      <Plan t={t} spatial />
      <div
        style={{
          ...at(0, 0, 815, 900),
          background:
            "linear-gradient(90deg,#090909d9 29%,#090909a1 67%,transparent)",
        }}
      />
      <div
        style={{
          ...at(123, 539, 161, 161),
          padding: 18,
          background: "#161614",
          opacity: e(t, 46, 46.67) - e(t, 50.22, 50.7),
        }}
        dangerouslySetInnerHTML={html(D.marker)}
      />
      <div
        style={{
          ...at(333, 574, 410),
          fontSize: 28,
          lineHeight: 1.38,
          color: "#c0c0bf",
          opacity: e(t, 46, 46.67) - e(t, 50.22, 50.7),
        }}
      >
        Known size
        <br />
        Shared orientation
      </div>
      <Copy
        k={k}
        h={h}
        d={d}
        f={0.4 + 0.6 * e(t, start, start + 0.28)}
        x={119}
        y={221}
        size={t < 50.77 ? 82 : 71}
        w={738}
      />
      {t >= 50.77 && (
        <div className="micro" style={{ ...at(124, 780), color: sun }}>
          {t < 54
            ? "Pedestrian dead reckoning"
            : t < 56.86
              ? "Illustrative uncertainty"
              : "Bay 2   /   No exact point"}
        </div>
      )}
      {t < 50.77 && (
        <div className="micro" style={{ ...at(125, 778), color: sun }}>
          Visual-inertial tracking
        </div>
      )}
    </>
  );
}
function Silicon({ t }: any) {
  const u = e(t, 59, 61.47),
    v = e(t, 67.8, 69.28),
    h = e(t, 69.1, 71.15) - e(t, 71.4, 72.55);
  const i =
    t < 61.58
      ? 0
      : t < 66.13
        ? 1
        : t < 68.95
          ? 2
          : t < 71.75
            ? 3
            : t < 74.86
              ? 4
              : 5;
  const [start, k, head, sub] = [
    [
      59,
      "iQOO 16   /   Platform concept",
      "Snapdragon",
      "8 Elite Extreme Gen 6",
    ],
    [
      61.58,
      "Sensor data + event queue",
      "Oryon CPU",
      "Check signatures and sync reports.",
    ],
    [66.13, "Spatial rendering", "Adreno GPU", "Draw the map and uncertainty."],
    [
      68.95,
      "Camera + motion sensors",
      "A turn or a step?",
      "Test for false steps when the phone turns.",
    ],
    [
      71.75,
      "Local motion model",
      "Hexagon NPU",
      "Only if runtime support is verified.\nKeep a CPU fallback.",
    ],
    [
      74.86,
      "Battery + vapor chamber cooling",
      "Power and heat",
      "Track battery drain and heat under load.\nPause optional tracking when hot.",
    ],
  ][i] as any;
  return (
    <>
      <div style={{ opacity: 1 - e(t, 60, 61.44) }}>
        <Phone
          x={564}
          y={485}
          s={1.18}
          tilt={-15}
          turn={170 - 85 * u}
          pitch={7}
        />
      </div>
      <div
        style={{
          ...at(0, 0, 1920, 1080),
          opacity: u * (1 - v),
          perspective: 1700,
        }}
      >
        <div
          style={{
            ...at(110, -30, 890, 1070),
            transformStyle: "preserve-3d",
            transform:
              "rotateX(49deg) rotateZ(" + (-32 + e(t, 60, 69) * 16) + "deg)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "-170px 88px",
              background: "linear-gradient(130deg,#302f2a,#121212 56%,#252421)",
              borderRadius: 99,
              border: "6px solid #847867",
              boxShadow: "0 14px 0 #181613, 0 18px 0 #716451,0 60px 70px #000",
            }}
          />
          <svg
            width="890"
            height="1070"
            style={{ ...at(0, 0), transform: "translateZ(3px)" }}
          >
            {seq(4).map((n) => (
              <g key={n} transform={`rotate(${90 * n} 445 535)`}>
                {seq(18).map((j) => {
                  const x = 275 + j * 20,
                    y = 224 - (j % 6) * 17,
                    offset = j * 12 - 100;
                  const p = `M${x} 360V${y + 52}l${offset} ${-Math.abs(offset)}v-${62 + ((j * 39) % 72)}`;
                  return (
                    <g key={j}>
                      <path
                        d={p}
                        fill="none"
                        stroke="#a59364"
                        strokeWidth="2"
                        opacity=".56"
                      />
                      <path
                        d={p}
                        stroke={sun}
                        strokeWidth="3"
                        fill="none"
                        strokeDasharray="32 420"
                        strokeDashoffset={-(t * 157 + j * 19)}
                        opacity={j % 3 ? 0 : 0.89}
                      />
                      <circle cx={x} cy={y + 52} r={4} fill="#dec595" />
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
          {[0, 1, 2].map((j) => (
            <div
              key={j}
              style={{
                ...at(219 + 22 * j, 309 + 22 * j, 452 - 44 * j, 452 - 44 * j),
                transform: "translateZ(" + (12 + j * 62 * u) + "px)",
                background:
                  j === 2
                    ? "linear-gradient(145deg,#584a32,#211f1a 43%,#100f0e 64%,#373327)"
                    : "linear-gradient(145deg,#272624,#494233)",
                borderRadius: 24,
                boxShadow:
                  "0 0 0 3px #b39c72,0 7px 0 4px #141210,0 11px 0 4px #746853,0 40px 50px #0009",
                border: "2px solid #ffda89",
              }}
            >
              {j === 2 && (
                <div
                  style={{
                    position: "absolute",
                    inset: 15,
                    border: "1px solid #ffc32870",
                    display: "grid",
                    placeContent: "center",
                    fontSize: 54,
                    fontWeight: 650,
                    letterSpacing: "-.06em",
                    textAlign: "center",
                  }}
                >
                  <img
                    width={77}
                    style={{ margin: "auto auto 24px" }}
                    src={D.mark}
                  />
                  {i === 2 ? "Adreno" : "Oryon"}
                  <span className="micro" style={{ color: sun, marginTop: 14 }}>
                    {i === 2 ? "Map renderer" : "Local compute"}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {v > 0 && (
        <div style={{ opacity: v }}>
          <Phone
            x={512}
            y={487}
            s={1.18}
            screen={
              i === 5
                ? D.chip
                    .replace(
                      /<svg.*?<\/svg>/,
                      '<svg style="width:78px;height:78px;margin:26px auto 0;color:#ffc328" class="icon"><use href="#i-layers"/></svg>',
                    )
                    .replace("IMU", "Thermal")
                    .replace("Motion model", "Power budget")
                    .replace("Phone only", "Pause if hot")
                    .replace("Oryon CPU", "Battery")
                    .replace("LiteRT", "Drain test")
                    .replace("Hexagon NPU optional", "Monitor thermal status")
                    .replace("Adreno GPU", "Manual zone")
                : D.chip
            }
            tilt={-6 + 24 * h}
            turn={-12 + 49 * h}
            pitch={-6 + 8 * h}
          />
        </div>
      )}
      <div
        style={{
          ...at(870, 0, 1050, 1080),
          background:
            "linear-gradient(90deg,transparent,#0c0b0ae6 22%,#09090993)",
        }}
      />
      <Copy
        x={1024}
        y={312}
        k={k}
        h={head}
        d={sub}
        size={i === 3 ? 88 : 92}
        w={846}
        f={0.38 + 0.62 * e(t, start, start + 0.32)}
      />
      <div className="micro" style={{ ...at(1026, 758), color: "#c0b7a4" }}>
        Regional reference / Functional illustration
      </div>
    </>
  );
}
function Walk({ t }: any) {
  const screens = [
    [77.42, "join", "Join the drill", "West wing   /   Campus exercise"],
    [79.19, "fix", "Scan the marker", "Align to the local plan"],
    [80.86, "nearby", "Find a relay", "B is nearby. C is out of reach."],
    [82.52, "zone", "Choose Bay 2", "Keep the zone with the report"],
    [
      83.98,
      "report",
      "Save the sign report",
      "Sign and queue this observation",
    ],
    [85.72, "wait", "Pending receipt", "Saved here. Waiting for proof."],
    [87.97, "carry", "Contact restored", "Sync with the returning relay"],
    [89.65, "done", "Storage verified", "C signed for this report."],
    [91.74, "done", "Review unknown", "A person still needs to check it."],
  ] as any;
  const idx = screens.filter((r: any) => r[0] <= t).length - 1;
  const [a, id, h, d] = screens[idx];
  const join =
    D.bar +
    '<div style="margin:auto 0"><img style="width:73px;margin-bottom:28px" src="' +
    D.mark +
    '"/><small style="display:block">Campus exercise</small><h3>West wing</h3><p>Marshal A · Enrolled device</p></div><button class="appAction">Join drill</button>';
  const tap = [79.03, 80.7, 82.39, 83.82, 85.56, 87.8, 89.5];
  const macro =
    e(t, 82.18, 83.92) - e(t, 85.35, 86.65) + 0.86 * e(t, 89.08, 90.48);
  return (
    <>
      <div style={{ ...at(0, 0, 1920, 1080), opacity: e(t, 77.35, 77.97) }}>
        <Phone
          x={1358}
          y={481 + 16 * macro}
          s={1.215 + 0.39 * macro}
          turn={-12 + 12 * e(t, 77.45, 79.9)}
          tilt={4 - 4 * e(t, 77.45, 79.9)}
          screen={
            idx === 0
              ? join
              : D[id].replace("Create a report first", "Create report")
          }
        />
        {tap.map((p, j) => {
          const k = e(t, p - 0.31, p + 0.12);
          if (k <= 0 || k >= 1) return null;
          const m = 1.215 + 0.39 * macro;
          return (
            <div
              key={p}
              style={{
                ...at(
                  1358 + [0, 31, -92, 0, 0, 0, 0][j] * m - 29,
                  481 +
                    16 * macro +
                    [264, 189, 190, 190, 190, 190, 190][j] * m -
                    29,
                  58,
                  58,
                ),
                borderRadius: "50%",
                background: "#fff5",
                border: "3px solid white",
                opacity: Math.sin(k * pi),
                transform: "scale(" + (k + 0.48) + ")",
              }}
            />
          );
        })}
        <div
          style={{
            ...at(940, 825, 960, 255),
            background: "linear-gradient(transparent,#090909 64%)",
          }}
        />
      </div>
      <Copy
        x={132}
        y={316}
        k="App concept   /   Marshal A"
        h={h}
        d={d}
        size={80}
        w={970}
        f={0.55 + 0.45 * e(t, a, a + 0.3)}
      />
      <div
        style={{
          ...at(134, 710, 725),
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        {[0, 1, 2].map((j) => (
          <React.Fragment key={j}>
            {j > 0 && (
              <div
                style={{
                  height: 2,
                  width: 124,
                  borderTop:
                    j === 1 && [2, 3, 4, 6].includes(idx)
                      ? "3px solid #ffc328"
                      : "3px dashed #ffffff44",
                }}
              />
            )}
            <div
              style={{
                fontSize: 32,
                border: "2px solid " + (idx > 6 || j === 0 ? sun : "#666"),
                borderRadius: 80,
                width: 66,
                lineHeight: "62px",
                textAlign: "center",
                color: j === 0 || idx > 6 ? sun : "#ccc",
              }}
            >
              {"ABC"[j]}
            </div>
          </React.Fragment>
        ))}
      </div>
    </>
  );
}

function Impact({ t }: any) {
  const lab = t >= 100.06;
  const p = lab ? e(t, 100, 101.1) : e(t, 94, 99.8);
  const test = t < 102.82 ? 0 : t < 104.49 ? 1 : 2;
  return (
    <>
      {!lab ? (
        <>
          <div style={{ ...at(847, 94, 970, 756) }}>
            <svg width="970" height="756" viewBox="-80 -80 970 756">
              <defs>
                <linearGradient id="facade">
                  <stop stopColor="#5a4d35" />
                  <stop offset="1" stopColor="#241f16" />
                </linearGradient>
              </defs>
              <g
                transform={`translate(405 345) scale(1 .54) rotate(${-34 + 7 * p})`}
              >
                {seq(27).map((i) => (
                  <path
                    key={i}
                    d={`M-500 ${i * 40 - 520}H510M${i * 40 - 520} -510V510`}
                    stroke="#d8cbb831"
                    strokeWidth="1"
                  />
                ))}
                <path
                  d="M-330 -262H255V-35H367V260H77V388H-330Z"
                  stroke="#c4b69b"
                  strokeWidth="3"
                  fill="#201f1c"
                />
                <path
                  d="M-300 -170H55V33H278V179H-250V291"
                  pathLength="1"
                  fill="none"
                  stroke={sun}
                  strokeWidth="7"
                  strokeDasharray="1"
                  strokeDashoffset={1 - e(t, 94.2, 99.5)}
                />
                {[
                  [110, -202, 115, 150, 240],
                  [-255, -99, 240, 100, 102],
                  [-240, 57, 177, 90, 132],
                  [53, 54, 140, 100, 70],
                  [116, 192, 143, 51, 90],
                  [-199, 215, 207, 119, 75],
                ].map(([x, y, w, h, l], i) => {
                  let r =
                      l * (0.68 + 0.32 * e(t, 94 + i * 0.16, 95.3 + i * 0.16)),
                    z = r * 0.53;
                  return (
                    <g
                      key={i}
                      transform={`translate(${x} ${y})`}
                      stroke="#dfcfb2"
                      strokeWidth="2"
                    >
                      <path fill="#121311" d={`M0 0v${h}l${z} -${r}v-${h}Z`} />
                      <path
                        fill="url(#facade)"
                        d={`M0 ${h}h${w}l${z} -${r}h-${w}Z`}
                      />
                      <rect x={z} y={-r} width={w} height={h} fill="#36342c" />
                      {seq(4).map((j) => (
                        <path
                          key={j}
                          stroke={j === 2 ? sun : "#d4c49d99"}
                          strokeWidth="4"
                          d={`M${(z * (j + 1)) / 5 + 8} ${h - (r * (j + 1)) / 5}h${w - 16}`}
                        />
                      ))}
                      <rect
                        x={z + 12}
                        y={-r + 12}
                        width={w - 24}
                        height={h - 24}
                        stroke="#fff6"
                        fill="none"
                      />
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
          <Copy
            y={249}
            k="Controlled exercises"
            h={"One record for\nthe debrief"}
            d={
              "Campus drills and factory inspections.\nFacilities teams can compare notes\nacross disconnected work areas."
            }
            size={91}
          />
          <div className="micro" style={{ ...at(135, 783), color: sun }}>
            Existing safety procedures remain primary
          </div>
        </>
      ) : (
        <>
          <div style={{ ...at(0, 0, 1920, 1080), opacity: p }}>
            {[0, 1, 2].map((j) => (
              <Phone
                key={j}
                x={1183 + 210 * j}
                y={510 + Math.abs(1 - j) * 16}
                turn={-12}
                tilt={-4}
                s={j === 1 ? 0.91 : 0.75}
                screen={[D.r2[0], "fix", "chip"][j]}
              />
            ))}
          </div>
          <Copy
            x={123}
            y={234}
            w={829}
            size={82}
            k="Planned validation"
            h={
              [
                "Three phones.\nNo direct link",
                "Measure drift",
                "Test local AI",
              ][test]
            }
            d={
              [
                "Can B carry the report and return\nthe signed receipt?",
                "Check against known points.",
                "Compare false steps and latency.",
              ][test]
            }
          />
          <div className="micro" style={{ ...at(126, 761), color: sun }}>
            Native Android / Nearby Connections / ARCore / LiteRT
          </div>
        </>
      )}
    </>
  );
}
export function Film({ frame, qr = false }: { frame: number; qr?: boolean }) {
  const t = frame / 30,
    thumb = t < 0,
    hero = (t >= 7 && t < 14.7) || t >= 106.65 || thumb;
  const cut =
    t < 7
      ? 0
      : t < 14.7
        ? 1
        : t < 25.35
          ? 2
          : t < 44
            ? 3
            : t < 59
              ? 4
              : t < 77.42
                ? 5
                : t < 94
                  ? 6
                  : t < 106.65
                    ? 7
                    : 8;
  const level = hero
    ? 1
    : cut === 0
      ? 0.09
      : cut === 3
        ? 0.24
        : cut === 5
          ? 0.16
          : 0.13;
  const dip = [7, 14.7, 25.35, 44, 59, 77.42, 94, 106.65].reduce(
    (s, v) => Math.max(s, 0.58 * (1 - e(Math.abs(t - v), 0, 0.24))),
    0,
  );
  return (
    <div className="film">
      <style>{css}</style>
      <div dangerouslySetInnerHTML={html(D.sprites)} />
      <div className="surface" style={at(0, 0, 1920, 1080)} />
      <img
        src={D.terrain}
        style={{
          ...at(-60, -151, 2040, 1275),
          opacity: level,
          transform:
            "translateX(" + (hero ? 22 * Math.sin(t * 0.18) : 0) + "px)",
        }}
      />
      {thumb ? (
        <Brand t={110} end thumb />
      ) : cut === 0 ? (
        <>
          <Plan t={t} />
          <div
            style={{
              ...at(0, 0, 1050, 1080),
              background:
                "linear-gradient(90deg,#090909 8%,#090909e6 49%,transparent)",
            }}
          />
          <div style={at(115, 230, 830)}>
            <div className="label">Campus drill / Lower level</div>
            {["No internet", "No reliable GPS", "No shared\nawareness"].map(
              (s, i) => {
                const p = i
                  ? e(t, i === 1 ? 2.04 : 3.84, i === 1 ? 2.58 : 4.48)
                  : 1;
                return (
                  <div
                    key={i}
                    className="lead"
                    style={{
                      marginTop: 23,
                      fontSize: 91,
                      opacity: p,
                      transform: "translateY(" + (1 - p) * 22 + "px)",
                    }}
                  >
                    {s}
                    <span style={{ color: sun }}>.</span>
                  </div>
                );
              },
            )}
          </div>
        </>
      ) : cut === 1 ? (
        <Brand t={t} />
      ) : cut === 2 ? (
        <>
          {t < 19.75 ? (
            <>
              <Plan t={t} focus />
              <Copy
                k="West wing   /   Bay 2"
                h={"A missing\ndrill sign"}
                d="One observation to report."
                f={e(t, 14.7, 15.28)}
              />
            </>
          ) : (
            <>
              <Phone
                x={470}
                y={490}
                s={1.15}
                turn={-8}
                tilt={-7}
                screen="offline"
              />
              <Phone
                x={1450}
                y={490}
                s={1.15}
                turn={8}
                tilt={7}
                screen={D.r0[2]}
              />
              <div style={{ ...at(701, 375, 518), textAlign: "center" }}>
                <div className="micro" style={{ color: sun }}>
                  No direct contact
                </div>
                <svg width={500} height={135}>
                  <path
                    d="M0 70H200M300 70H500"
                    stroke="#b5a98b"
                    strokeWidth="3"
                    strokeDasharray="10 10"
                  />
                  <path
                    d="M230 50l40 40m0-40-40 40"
                    stroke={sun}
                    strokeWidth="5"
                  />
                </svg>
                <div
                  style={{
                    fontSize: 49,
                    letterSpacing: "-.04em",
                    opacity: e(t, 22.35, 23),
                  }}
                >
                  Did it arrive?
                </div>
              </div>
            </>
          )}
        </>
      ) : cut === 3 ? (
        <Relay t={t} />
      ) : cut === 4 ? (
        <Spatial t={t} />
      ) : cut === 5 ? (
        <Silicon t={t} />
      ) : cut === 6 ? (
        <Walk t={t} />
      ) : cut === 7 ? (
        <Impact t={t} />
      ) : (
        <Brand t={t} end qr={qr} />
      )}
      {!thumb && (
        <>
          <div
            style={{
              ...at(0, qr && cut === 8 ? 872 : 825, 1920, 255),
              background: "linear-gradient(transparent,#090909ed 52%,#090909)",
            }}
          />
          <div
            style={{
              ...at(0, 0, 1920, 1080),
              background: "#090909",
              opacity: dip,
            }}
          />
          <div
            className="micro"
            style={{
              position: "absolute",
              right: 68,
              top: 44,
              color: "#e2dfd9",
              fontSize: 19,
              textShadow: "0 1px 5px black",
              padding: "6px 12px",
              background: "#090909b8",
            }}
          >
            {" "}
            {cut === 6
              ? "App simulation"
              : cut === 5
                ? "Conceptual hardware roles"
                : cut === 3
                  ? "Relay simulation"
                  : "Independent concept"}{" "}
          </div>
          {cut === 8 && (
            <div
              style={{
                ...at(132, qr ? 936 : 837),
                color: "#d0c9b9",
                fontSize: 23,
              }}
            >
              Exercise concept only. Local contact required. Existing procedures
              remain primary.
            </div>
          )}
        </>
      )}
    </div>
  );
}
