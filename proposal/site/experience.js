"use strict";
const $ = (s, scope = document) => scope.querySelector(s);
const all = (s, scope = document) => Array.from(scope.querySelectorAll(s));
const svg = (name) =>
  '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(n, a));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const mobile = matchMedia("(max-width:760px),(max-aspect-ratio:4/5)");
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
const sections = all("main section"),
  slots = all(".slot"),
  copies = all(".copy");
const rig = $("#rig"),
  rotor = $("#rotor"),
  display = $("#display");
let active = -1,
  place = 0,
  part = 0,
  mode = 3,
  step = 0,
  panel = "map",
  saved = false,
  linked = false,
  received = false,
  tracking = false;
let spin = 0,
  drag = null,
  update = 0;
const labels = [
  "Product reveal",
  "Loss of contact",
  "Relay",
  "Spatial tracking",
  "Motion model",
  "Hardware",
  "App simulation",
  "Impact",
];
const parts = [
  [
    "Camera",
    "50 MP main camera",
    "Recognize a known-size landmark, then use ARCore to align the local floor plan.",
    "Rear camera",
  ],
  [
    "IMU",
    "Accelerometer + gyroscope",
    "Estimate steps and turns between fixes. Suppress poor readings when the phone changes grip.",
    "Motion input",
  ],
  [
    "CPU",
    "Qualcomm Oryon",
    "Run the motion classifier locally, verify signatures and schedule queued reports.",
    "Local compute",
  ],
  [
    "GPU",
    "Adreno GPU",
    "Draw the floor plan, uncertainty regions and optional AR overlays. Measure frame time under load.",
    "Rendering",
  ],
  [
    "NPU",
    "Hexagon NPU",
    "Compare supported QNN execution with the CPU baseline. Keep the CPU path if compatibility or speed falls short.",
    "Optional inference",
  ],
  [
    "Radios",
    "Bluetooth + Wi-Fi",
    "Nearby Connections supplies local links. Our app must store and forward each report when a peer returns.",
    "Peer link",
  ],
  [
    "Storage",
    "UFS 4.1",
    "Save each signed report in Room before forwarding. Recover the pending queue after a restart.",
    "Local queue",
  ],
  [
    "Display",
    "6.85″ AMOLED",
    "Keep map labels and receipt states readable. Redraw on change to conserve power.",
    "Map display",
  ],
  [
    "Haptics",
    "Dual-axis linear motor",
    "Confirm a local save with a short tap if enabled. Keep the signed destination receipt separate.",
    "Save feedback",
  ],
  [
    "Battery",
    "8,300 mAh typical · Malaysia",
    "Test discharge with local radios, sensing and inference running together. Close the camera between fixes.",
    "Power budget",
  ],
  [
    "Thermals",
    "Vapor chamber cooling",
    "Monitor Android thermal status. Pause optional tracking and inference when hot, keeping manual zone entry available.",
    "Thermal limits",
  ],
];
const positions = [
  [
    "Each participant scans the same printed marker. ARCore would use its size and position to line up the camera view with the floor plan.",
    "Camera + visual-inertial tracking",
  ],
  [
    "An accelerometer detects steps. A gyroscope estimates turns. When tracking weakens, the uncertainty region widens.",
    "Estimated position · Illustrative uncertainty",
  ],
  [
    "If the camera loses track, tap Bay 2 on the plan. The report records the zone and leaves the exact position open.",
    "Manual zone · No point estimate",
  ],
];
const predictions = [
  ["Stationary", "Keep the last position when there’s no sustained movement."],
  [
    "Steady walking",
    "Use a calibrated step length and heading for a short estimate between landmarks.",
  ],
  [
    "Disturbed motion",
    "A sudden turn or change of grip should widen uncertainty and prompt a new fix.",
  ],
  [
    "Phone only",
    "The phone turns in a stationary hand. The model would flag the motion and suppress a suspect step.",
  ],
];
const story = [
  [
    "A marks Bay 2",
    "The marshal records a missing sign. B is nearby. A and the coordinator C have no direct link.",
    "Draft",
    "Available",
    "No report",
    0,
  ],
  [
    "B stores a copy",
    "The marshal’s phone signs the report. B checks the signature and saves a copy for the coordinator.",
    "Pending",
    "Stored",
    "No report",
    0,
  ],
  [
    "The link breaks",
    "As B walks away from Bay 2, the phones lose contact. The report stays on B’s phone.",
    "Pending",
    "Queued",
    "No report",
    -1,
  ],
  [
    "C saves the report",
    "B meets C and forwards the original. C signs a storage receipt. A still sees pending.",
    "Pending",
    "Forwarded",
    "Stored",
    1,
  ],
  [
    "B collects the receipt",
    "B saves the signed receipt. Until it reaches A, the marshal still sees “Pending.”",
    "Pending",
    "Receipt",
    "Stored",
    1,
  ],
  [
    "A verifies C’s receipt",
    "A can now confirm that C stored this exact revision. Human review is still unknown.",
    "Verified",
    "Returned",
    "Stored",
    0,
  ],
];

// Extrude only the perimeter. A stack of solid plates overdraws the whole
// display for every millimetre of thickness, even when viewed head-on.
function rim(node, w, h, radius, depth, z, steps) {
  const points = [];
  node.querySelectorAll(".rim-edge").forEach((edge) => edge.remove());
  if (!steps) return;
  for (let corner = 0; corner < 4; corner++) {
    const x = corner === 0 || corner === 3 ? w - radius : radius;
    const y = corner < 2 ? h - radius : radius;
    for (let j = 0; j <= steps; j++) {
      const a = ((corner + j / steps) * Math.PI) / 2;
      points.push([x + radius * Math.cos(a), y + radius * Math.sin(a)]);
    }
  }
  points.forEach(([x, y], i) => {
    const [u, v] = points[(i + 1) % points.length];
    const angle = Math.atan2(v - y, u - x);
    const edge = document.createElement("i");
    edge.className = "rim-edge";
    const length = Math.hypot(u - x, v - y) + 0.8;
    edge.style.width = length + "px";
    edge.style.height = depth + "px";
    edge.style.transform =
      "translate3d(" +
      (x + u - length) / 2 +
      "px," +
      (y + v - depth) / 2 +
      "px," +
      z +
      "px) rotateZ(" +
      angle +
      "rad) rotateX(90deg)";
    node.append(edge);
  });
}
const compact = matchMedia(
  "(max-width:760px),(max-aspect-ratio:4/5),(max-height:500px)",
);
function buildRims() {
  rim($(".frame"), 300, 639, 43, 33.4, 0, compact.matches ? 3 : 5);
  rim($(".camera"), 180, 180, 47, 12, 6, compact.matches ? 0 : 5);
}
buildRims();
compact.addEventListener("change", buildRims);

function linkMenu(open) {
  $("#nav").classList.toggle("show", open);
  $("#hamburger").setAttribute("aria-expanded", String(open));
  $("#hamburger").innerHTML = svg(open ? "close" : "menu");
  if (open) $("nav a").focus({ preventScroll: true });
}
$("#hamburger").onclick = () => linkMenu(!$("#nav").classList.contains("show"));
document.addEventListener("click", (event) => {
  if (
    $("#nav").classList.contains("show") &&
    !event.composedPath().includes($("#hamburger"))
  )
    linkMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("#nav").classList.contains("show")) {
    linkMenu(false);
    $("#hamburger").focus();
  }
});
document.addEventListener("focusin", (e) => {
  if (
    $("#nav").classList.contains("show") &&
    !e.target.closest("nav,#hamburger")
  )
    linkMenu(false);
});
const dialog = $("dialog");
all("[data-read]").forEach(
  (b) =>
    (b.onclick = () => {
      dialog.showModal();
      dialog.scrollTop = 0;
    }),
);
$("button", dialog).onclick = () => dialog.close();
dialog.onclick = (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom)
  )
    dialog.close();
};

function tabs(id, onSelect) {
  const buttons = all("#" + id + " button");
  function choose(i) {
    buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(i === k)));
    const oldPose = rotor.style.transform;
    onSelect(i);
    spin = 0;
    render();
    updateStage();
    if (!reduced.matches && oldPose !== rotor.style.transform)
      rotor.animate(
        [{ transform: oldPose }, { transform: rotor.style.transform }],
        { duration: 590, easing: "cubic-bezier(.2,.68,.33,1)" },
      );
  }
  buttons.forEach((b, i) => (b.onclick = () => choose(i)));
}
$("#parts").innerHTML = parts
  .map(([title]) => "<button>" + title + "</button>")
  .join("");
tabs("parts", (i) => (part = i));
tabs("position", (i) => (place = i));
tabs("modes", (i) => (mode = i));
$("#next").onclick = () => {
  step = (step + 1) % story.length;
  render();
};
$("#prev").onclick = () => {
  step = Math.max(0, step - 1);
  render();
};
$("#restart").onclick = () => {
  step = 0;
  render();
};

function relay() {
  const [title, desc, ...data] = story[step];
  $("#lines").classList.toggle("idle", step === 0);
  $(".relayText b").textContent = title;
  $(".relayText p").textContent = desc;
  $("#prev").disabled = step === 0;
  $("#next").innerHTML =
    step === 5 ? "Replay " + svg("rotate") : "Next " + svg("arrow");
  $("#step").textContent = step + 1 + " of 6";
  all("#lines i").forEach(
    (line, i) =>
      (line.className =
        i === data[3] ? "on" + (step >= 4 ? " return" : "") : ""),
  );
  [$("#otherA"), display, $("#otherC")].forEach((target, i) => {
    target.innerHTML =
      '<div class="relayScreen"><small>PARALLAX</small><strong>' +
      "ABC"[i] +
      "</strong>" +
      svg(["pin", "layers", "note"][i]) +
      "<b>" +
      ["Marshal", "Relay", "Coordinator"][i] +
      "</b><em>" +
      data[i] +
      "</em></div>";
  });
}

const bar =
  '<div class="bar"><img src="assets/mark.svg" alt="">PARALLAX<small>DRILL</small></div>';
const field = (key, value) =>
  '<div class="field"><small>' + key + "</small>" + value + "</div>";
const action = (to, label) =>
  '<button class="appAction" data-action="' + to + '">' + label + "</button>";
const map = (variant) => '<div class="map ' + variant + '"></div>';
function observation(offline = false) {
  return (
    bar +
    (offline
      ? '<div class="offline">' + svg("close") + " Internet unavailable</div>"
      : "") +
    map("") +
    '<small>Manual zone · West wing</small><h3>Missing sign</h3><p>Bay 2 · Ground floor</p><div class="warning">' +
    svg("clock") +
    " Pending receipt</div>"
  );
}
function app() {
  const state = received
    ? "Verified storage"
    : saved
      ? "Pending receipt"
      : "No reports";
  const pages = {
    map:
      '<div class="map ' +
      (tracking ? "tracking" : "zone") +
      '"><button class="locator" data-action="locate">' +
      svg("scan") +
      (tracking ? " Use zone" : " Estimate") +
      "</button></div><small>" +
      (tracking ? "Illustrative estimate" : "Manual zone") +
      "</small><h3>Bay 2 · West wing</h3><p>" +
      state +
      "</p>" +
      action(
        saved ? "log" : "report",
        saved ? "View receipt" : "Record observation",
      ),
    report: saved
      ? "<h3>Report saved</h3><p>This example already has a signed observation.</p>" +
        action("log", "View details")
      : "<small>Exercise observation</small><h3>Missing sign</h3>" +
        field("Zone", "Bay 2 · Manual") +
        field("Send to", "Coordinator C") +
        "<p>Enrolled relay devices can read this report. Your location choice stays with this revision.</p>" +
        action("save", "Save and queue"),
    network:
      "<small>Nearby devices</small><h3>" +
      (linked ? "Contact restored" : "Local queue") +
      "</h3>" +
      field("A · Marshal", saved ? "Saved locally" : "Your device") +
      field(
        "B · Relay",
        linked
          ? "Returning with receipt"
          : saved
            ? "Copy held · Separated"
            : "Nearby",
      ) +
      field("C · Coordinator", linked ? "Stored via B" : "No direct contact") +
      (!saved
        ? action("report", "Create a report first")
        : linked
          ? action("log", "Inspect receipt")
          : action("connect", "Simulate B meeting C")),
    log:
      "<small>Receipt details</small><h3>" +
      state +
      "</h3>" +
      (saved
        ? field("Bay 2 · Manual", "Missing sign") +
          field(
            "Stored on C",
            received ? "Signature verified" : "Not yet verified",
          ) +
          field("Human review", "Unknown") +
          (received
            ? action("map", "Back to map")
            : linked
              ? action("verify", "Return receipt to A")
              : action("network", "Check relay contact"))
        : "<p>Start with a drill observation.</p>" +
          action("report", "Record observation")),
  };
  display.innerHTML =
    bar +
    pages[panel] +
    '<div class="appTabs">' +
    ["map", "report", "network", "log"]
      .map(
        (id, i) =>
          '<button aria-pressed="' +
          (id === panel) +
          '" data-action="' +
          id +
          '">' +
          svg(["map", "note", "team", "check"][i]) +
          ["Map", "Report", "Peers", "Receipt"][i] +
          "</button>",
      )
      .join("") +
    "</div>";
  all("#tasks button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.panel === panel)),
  );
}
function navigate(to, focus = false) {
  if (to === "save") {
    saved = true;
    panel = "network";
  } else if (to === "connect") {
    linked = true;
    panel = "log";
  } else if (to === "verify") {
    received = true;
    panel = "log";
  } else if (to === "locate") tracking = !tracking;
  else panel = to;
  app();
  if (focus) {
    const el = $("h3", display);
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
  }
}
display.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (b) navigate(b.dataset.action, true);
});
all("#tasks button").forEach(
  (b) => (b.onclick = () => navigate(b.dataset.panel)),
);
$("#resetApp").onclick = () => {
  saved = linked = received = tracking = false;
  navigate("map");
};

function chip() {
  const wave = Array.from({ length: 221 }, (_, x) => {
    const t = x / 6,
      y = [
        Math.sin(t * 6) * 1.4,
        19 * Math.sin(t) + 5 * Math.cos(t * 2),
        19 * Math.sin(x / 4) * Math.cos(x * 0.2) + 12 * Math.sin(x),
        28 * Math.exp(-((x - 98) ** 2) / 1400) * Math.sin(t),
      ][mode];
    return (x ? "L" : "M") + x + " " + (36 + y).toFixed(1);
  }).join(" ");
  return (
    '<div class="engine"><small>IMU · Signal input</small><svg viewBox="0 0 220 72"><path stroke="#ffc328" stroke-width="2" fill="none" d="' +
    wave +
    '"/></svg><div class="chip">Snapdragon<small>Motion model</small></div><p>Oryon CPU · LiteRT<br>Hexagon NPU optional<br>Adreno GPU · Map</p><b>' +
    predictions[mode][0] +
    "</b><small>Conceptual pipeline</small></div>"
  );
}
function hardwareView() {
  const item = parts[part];
  const icons = [
    "scan",
    "orbit",
    "layers",
    "map",
    "layers",
    "wifi",
    "note",
    "map",
    "signal",
    "clock",
    "layers",
  ];
  const feed = [
    "",
    "Acceleration + rotation",
    "Event bytes",
    "Local plan",
    "Motion window",
    "Local contact",
    "Signed report",
    "Report status",
    "Local save",
    "Drill workload",
    "Thermal status",
  ];
  const result = [
    "",
    "Step quality",
    "Signature check",
    "Uncertainty overlay",
    "CPU fallback",
    "Peer exchange",
    "Durable copy",
    "Visible feedback",
    "Tactile cue",
    "Discharge test",
    "Pause tracking",
  ];
  return (
    '<div class="engine schematic"><small>Functional diagram</small><b>' +
    feed[part] +
    '</b><div class="wires"></div><div class="chip">' +
    svg(icons[part]) +
    "<small>" +
    item[0] +
    '</small></div><div class="wires"></div><b>' +
    result[part] +
    "</b><small>" +
    item[3] +
    "</small></div>"
  );
}
function render() {
  if (active < 0) return;
  $("#flip").hidden = [2, 4, 6].includes(active);
  $("#station").classList.toggle("scan", active === 3 && place === 0);
  $("#station").innerHTML =
    active === 3 && place === 0
      ? '<svg viewBox="0 0 80 80"><path d="M4 22V4H22M58 4H76V22M76 58V76H58M22 76H4V58" fill="none" stroke="#ffc328" stroke-width="3"/><path fill="#fff" d="M13 13H36V36H13ZM43 13H67V23H43ZM55 27H67V46H55ZM13 43H25V67H13ZM32 43H47V54H32ZM39 59H66V68H39Z"/></svg>'
      : "";

  rig.style.cursor = active === 6 ? "auto" : "grab";
  display.setAttribute("aria-hidden", String(active !== 6));
  if (active === 2) relay();
  else if (active === 6) app();
  else if (active === 4) display.innerHTML = chip();
  else if (active === 5 && part !== 0) display.innerHTML = hardwareView();
  else if (active === 3)
    display.innerHTML =
      bar +
      map(place === 1 ? "tracking" : "zone") +
      "<h3>" +
      (place === 1 ? "Estimated area" : "Manual zone") +
      "</h3><p>" +
      positions[place][1] +
      "</p>";
  else display.innerHTML = observation(active === 1);
  $("#placeText").textContent = positions[place][0];
  $("#placeNote").textContent = positions[place][1];
  $("#inference").textContent = predictions[mode][1];
  $(".spec b").textContent = parts[part][1];
  $(".spec p").textContent = parts[part][2];
  for (const [id, value] of [
    ["position", place],
    ["modes", mode],
    ["parts", part],
  ])
    all("#" + id + " button").forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === value)),
    );
}

// A static sampled height field. Only its compositor offset changes during scroll.
const canvas = $("#land");
function landscape() {
  // The drawing has fixed design coordinates. Reuse its bitmap as the
  // viewport changes (including mobile address bar expansion on scroll).
  const scale = Math.min(
    2,
    Math.max(1, (screen.width * devicePixelRatio) / 1440),
  );
  canvas.width = Math.round(1440 * scale);
  canvas.height = Math.round(900 * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(canvas.width / 1440, canvas.height / 900);
  let seed = 777;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const glow = ctx.createRadialGradient(994, 480, 25, 994, 480, 668);
  glow.addColorStop(0, "#9e6a244d");
  glow.addColorStop(1, "#9e6a2400");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1440, 900);
  for (let i = 0; i < 1700; i++) {
    const x = random() * 1440,
      y = random() * 900;
    ctx.fillStyle =
      "rgba(250,203,127," + random() * (x < 620 ? 0.1 : 0.46) + ")";
    ctx.fillRect(x, y, random() * 1.7, 1.1);
  }
  for (let j = 0; j < 116; j++) {
    const v = j / 115;
    ctx.beginPath();
    for (let x = -10; x < 1460; x += 3) {
      const u = x / 1440;
      const peak = (a, b) => Math.exp(-(((u - a) / b) ** 2));
      const y =
        665 +
        370 * v -
        126 * peak(0.04 + v * 0.28, 0.19) +
        75 * Math.sin(u * 7.5 + v * 4) -
        285 * peak(0.59 + v * 0.3, 0.135) -
        340 * peak(1.07 - v * 0.22, 0.135) +
        62 * Math.cos(v * 6 + u * 12);
      const fade = clamp((y - 430) / 220) * (0.25 + 0.75 * u);
      if (x < 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      if (random() > 0.6) {
        const radius = random() * (j % 7 === 0 ? 2.15 : 1.28);
        ctx.fillStyle = "rgba(255,202,99," + random() * 0.88 * fade + ")";
        ctx.fillRect(x, y, radius, radius);
      }
    }
    ctx.strokeStyle =
      "rgba(244,181,65," + (j % 6 === 0 ? 0.48 : 0.17) * (1 - v * 0.8) + ")";
    ctx.lineWidth = j % 6 === 0 ? 0.95 : 0.64;
    ctx.stroke();
  }
}
const nav = all("nav a"),
  rail = all(".index a");
rail.forEach((link, i) => link.setAttribute("aria-label", labels[i]));
function select(index) {
  rotor.style.transition = "";
  sections.forEach((section, i) => {
    section.inert = i !== index;
  });
  active = index;
  spin = 0;
  drag = null;
  [nav, rail].forEach((group) =>
    group.forEach((link, i) => {
      if (i === index) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }),
  );
  $("#flip").setAttribute(
    "aria-label",
    "Rotate approximate handset · " + labels[index],
  );
  render();
}

// Each pose belongs to an actual layout slot. Offsets are interpolated in scroll space.
// Keep native scrolling. Interpolate only coarse wheel steps on the fixed
// desktop stage. Touch, trackpads and navigation use the browser position.
let visualY = scrollY,
  lastFrame = 0,
  wheelUntil = 0;
const fixedStage = matchMedia(
  "(min-width:761px) and (min-height:661px) and (aspect-ratio > 4/5)",
);
addEventListener(
  "wheel",
  (event) => {
    if (event.ctrlKey || dialog.open || !event.deltaY) return;
    wheelUntil =
      event.deltaMode !== 0 || Math.abs(event.deltaY) >= 60
        ? performance.now() + 170
        : 0;
  },
  { passive: true },
);
// On narrow screens scenes flow with the document. Their document coordinates
// stay constant during scroll, unlike the sticky and fixed desktop scenes.
let mobileLayout;
function invalidateLayout() {
  mobileLayout = null;
  schedule();
}
const layoutObserver = new ResizeObserver(() => {
  if (mobile.matches) invalidateLayout();
});
for (const el of [...sections, ...slots, ...copies, $("#relayDesk")])
  layoutObserver.observe(el);

function measureMobile(y) {
  const measure = (el) => {
    const { top, left, height, width } = el.getBoundingClientRect();
    return { top: top + y, left, height, width };
  };
  return sections.map((section, i) => ({
    ...measure(section),
    scene: measure(slots[i].parentElement),
    slot: measure(slots[i]),
  }));
}
function updateStage(now = performance.now()) {
  update = 0;
  const target = scrollY;
  const delta = target - visualY;
  if (
    !reduced.matches &&
    fixedStage.matches &&
    now < wheelUntil &&
    Math.abs(delta) > 0.4 &&
    Math.abs(delta) < innerHeight
  ) {
    const dt = clamp(now - lastFrame, 4, 18);
    visualY += delta * (1 - Math.exp(-dt / 35));
    schedule();
  } else visualY = target;
  lastFrame = now;
  const h = innerHeight,
    w = innerWidth,
    narrow = mobile.matches;
  if (narrow && !mobileLayout) mobileLayout = measureMobile(target);
  const bounds = narrow
    ? mobileLayout
    : sections.map((el) => el.getBoundingClientRect());
  let a = 0;
  const sectionOffset = narrow ? target : visualY - target;
  while (a < 7 && bounds[a + 1].top - sectionOffset <= 1) a++;
  const b = Math.min(7, a + 1);
  const t =
    a === b
      ? 0
      : clamp(1 - (bounds[b].top - sectionOffset) / Math.min(h, bounds[a].height));
  let f = smooth(clamp((t - 0.1) / 0.8));
  if (reduced.matches) f = +(t > 0.5);
  const index = f >= 0.5 ? b : a;
  // Read geometry only for the two chapters that can contribute to this frame.
  const boxes = [],
    shifts = [];
  const offset = narrow ? target : 0;
  for (let i = a; i <= b; i++) {
    const scene = narrow
      ? bounds[i].scene
      : slots[i].parentElement.getBoundingClientRect();
    const top = scene.top - offset;
    boxes[i] = narrow ? bounds[i].slot : slots[i].getBoundingClientRect();
    shifts[i] = clamp(top, h - scene.height, 0) - top;
  }
  if (index !== active) select(index);
  const pose = (i) => {
    const box = boxes[i];
    const height = Math.min(narrow ? 610 : 850, box.height);
    const rear = place === 0;
    const frontPart = part !== 0;
    // Yaw, roll, pitch, relative scale.
    const angles = [
      [207, 19, -8, 0.875],
      [341, -10, 5, 0.91],
      [360, 0, 0, 0.83],
      rear ? [523, -13, -5, narrow ? 0.85 : 1.19] : [365, -4, 0, 0.92],
      [357, 4, 0, 0.95],
      frontPart ? [343, 5, 2, 0.94] : [516, -10, -3, 0.87],
      [360, 0, 0, 0.99],
      [564, 15, -7, 0.86],
    ][i];
    const width = Math.min(
      (height * angles[3] * 300) / 639,
      box.width * (i === 2 ? 0.27 : 0.77),
    );
    const macro = i === 3 && rear && !narrow ? width * 0.39 : 0;
    return {
      x: box.left + box.width / 2,
      y: box.top - offset + box.height / 2 + shifts[i] + macro,
      width,
      angles,
    };
  };
  const p = pose(a),
    q = pose(b);
  const x = mix(p.x, q.x, f);
  const y = mix(p.y, q.y, f);
  const W = mix(p.width, q.width, f) * (1 - 0.075 * Math.sin(f * Math.PI));
  const [yaw, roll, pitch] = p.angles.map((v, i) => mix(v, q.angles[i], f));
  const transform = (cx, cy, width) =>
    "translate3d(" +
    (cx - width / 2) +
    "px," +
    (cy - (width * 639) / 600) +
    "px,0) scale(" +
    width / 300 +
    ")";
  const turn = yaw + spin * smooth(clamp(Math.abs(f - 0.5) * 2));
  rig.style.transform = transform(x, y, W);
  rotor.style.transform =
    "rotateZ(" +
    roll +
    "deg) rotateX(" +
    pitch +
    "deg) rotateY(" +
    turn +
    "deg)";
  const weight = (i) =>
    a === b ? +(i === a) : i === a ? 1 - f : i === b ? f : 0;
  const relayWeight = weight(2);
  if (relayWeight > 0.55) {
    const spread = Math.min(boxes[2].width * 0.365, boxes[2].height * 0.95);
    for (const [id, side] of [
      ["#otherA", -1],
      ["#otherC", 1],
    ]) {
      const el = $(id);
      el.style.transform = transform(
        x + side * spread * relayWeight,
        y,
        W * 0.975,
      );
      el.style.opacity = clamp((relayWeight - 0.55) / 0.45);
    }
    const line = $("#lines");
    line.style.cssText =
      "width:" +
      (spread * 2 - W) +
      "px;left:" +
      (x - spread + W / 2) +
      "px;top:" +
      y +
      "px;opacity:" +
      clamp((relayWeight - 0.85) / 0.15);
    for (const segment of line.children)
      segment.style.width = spread - W + "px";
  } else if (
    $("#lines").style.opacity !== "0" ||
    $("#otherA").style.opacity !== "0"
  ) {
    $("#lines").style.opacity =
      $("#otherA").style.opacity =
      $("#otherC").style.opacity =
        "0";
  }
  const tag = $("#tag");
  const showTag =
    ((active === 5 && part === 0) || (active === 3 && place === 0)) && !spin;
  tag.style.display = showTag ? "flex" : "none";
  if (showTag) {
    const label = active === 5 ? parts[part][3] : "Landmark fix";
    if (tag.textContent !== label) tag.textContent = label;
    const tx = x - W * (active === 3 ? 0.21 : 0.18);
    tag.style.transform = "translate(" + tx + "px," + (y - W * 0.69) + "px)";
    tag.style.opacity = smooth(clamp((weight(index) - 0.92) / 0.08));
  }
  const hero = weight(0) + weight(7);
  canvas.style.opacity = 0.11 + 0.89 * hero;
  canvas.style.transform = compact.matches
    ? ""
    : "translateY(" + -65 * weight(1) + "px)";
  $(".grid").style.opacity = weight(3) + weight(4) * 0.45 + weight(5) * 0.55;
  if (!compact.matches)
    $("#halo").style.transform = "translate(" + x + "px," + y + "px)";
  if (!spin && weight(3) + weight(5) > 0.86) {
    const span = narrow ? W * 1.4 : Math.min(W * 1.4, w * 0.33);
    const rayX = 0.5 * span + 0.21 * W,
      rayY = 0.69 * W - 0.17 * span;
    $("#station").style.cssText =
      "--angle:" +
      Math.atan2(rayY, rayX) +
      "rad;--length:" +
      Math.hypot(rayX, rayY) +
      "px;left:" +
      x +
      "px;top:" +
      y +
      "px;opacity:" +
      (spin ? 0 : smooth(clamp((weight(3) + weight(5) - 0.86) / 0.14))) +
      ";width:" +
      span +
      "px;height:" +
      span +
      "px";
  } else $("#station").style.opacity = "0";
  copies.forEach((el, i) => {
    if (i !== a && i !== b) {
      if (el.style.opacity !== "0") {
        el.style.opacity = "0";
        el.style.transform = "";
        if (i === 2) $("#relayDesk").style.opacity = "0";
      }
      return;
    }
    const weightHere = weight(i);
    const opacity = smooth(clamp((weightHere - 0.5) / 0.36));
    const shift =
      shifts[i] +
      (reduced.matches || i === 2
        ? 0
        : (i === a ? -1 : 1) * (1 - weightHere) * 52);
    el.style.opacity = opacity;
    el.style.transform = "translateY(" + shift + "px)";

    if (i === 2) {
      $("#relayDesk").style.transform = el.style.transform;
      $("#relayDesk").style.opacity = smooth(clamp((weightHere - 0.64) / 0.25));
    }
  });
}
function schedule() {
  if (!update) update = requestAnimationFrame(updateStage);
}

// Offstage chapters are inert. Navigate to their layout position and let the
// scroll handler activate them. A gesture always hands control back immediately.
let jump;
function cancelJump() {
  cancelAnimationFrame(jump);
}
for (const event of [
  "wheel",
  "pointerdown",
  "touchstart",
  "keydown",
  "popstate",
])
  addEventListener(event, cancelJump, { passive: true });
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (
    !link ||
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey ||
    event.button !== 0
  )
    return;
  const chapter = document.getElementById(link.hash.slice(1));
  if (!sections.includes(chapter)) return;
  event.preventDefault();
  cancelJump();
  wheelUntil = 0;
  if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  const from = scrollY,
    start = performance.now();
  const duration = Math.min(
    830,
    430 + Math.abs(chapter.getBoundingClientRect().top) / 12,
  );
  function seek(now) {
    const t = reduced.matches ? 1 : clamp((now - start) / duration);
    const end =
      mobile.matches && mobileLayout
        ? mobileLayout[sections.indexOf(chapter)].top
        : scrollY + chapter.getBoundingClientRect().top;
    scrollTo({ top: mix(from, end, smooth(t)), behavior: "instant" });
    if (t < 1) jump = requestAnimationFrame(seek);
    else {
      schedule();
      jump = requestAnimationFrame(() => {
        chapter.tabIndex = -1;
        chapter.focus({ preventScroll: true });
      });
    }
  }
  jump = requestAnimationFrame(seek);
});
function rotateBy(amount) {
  if (amount && !reduced.matches)
    rotor.style.transition = "transform .65s cubic-bezier(.22,.65,.3,1)";
  spin += amount;
  schedule();
}
rotor.ontransitionend = () => (rotor.style.transition = "");
$("#flip").onclick = () => rotateBy(spin ? -spin : 180);
rig.onpointerdown = (e) => {
  if (e.button !== 0 || !e.isPrimary || [2, 4, 6].includes(active)) return;
  rotor.style.transition = "";
  drag = { x: e.clientX, start: spin };
  rig.setPointerCapture(e.pointerId);
};
rig.onpointermove = (e) => {
  if (drag && e.isPrimary) {
    spin = drag.start + (e.clientX - drag.x) * 0.94;
    schedule();
  }
};
// Vertical touch scrolling cancels pointer capture. Never start a snap
// transition on cancellation, or each scroll frame will retarget it.
rig.onpointercancel = () => {
  if (!drag) return;
  spin = drag.start;
  drag = null;
  schedule();
};
rig.onlostpointercapture = () => {
  if (!drag) return;
  const change = spin - drag.start;
  if (change === 0) {
    drag = null;
    return;
  }
  const turn =
    Math.abs(change) < 12
      ? 0
      : Math.sign(change) * Math.max(1, Math.round(Math.abs(change) / 180));
  rotateBy(drag.start + turn * 180 - spin);
  drag = null;
};
addEventListener(
  "scroll",
  () => {
    if (rotor.style.transition) rotor.style.transition = "";
    schedule();
  },
  { passive: true },
);
let layoutWidth = innerWidth;
addEventListener("resize", () => {
  // Keep the current chapter when rotation changes the stacked layout.
  if (layoutWidth !== innerWidth && active >= 0) {
    sections[active].scrollIntoView({ behavior: "instant", block: "start" });
    layoutWidth = innerWidth;
  }
  invalidateLayout();
});
reduced.addEventListener("change", schedule);
document.fonts.ready.then(invalidateLayout);
landscape();
updateStage();
