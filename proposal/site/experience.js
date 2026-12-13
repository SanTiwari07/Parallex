"use strict";
const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const icon = (key) =>
  '<svg class="icon" aria-hidden="true"><use href="#i-' + key + '"/></svg>';

const menu = $(".menu");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  $("nav").classList.toggle("show", open);
  menu.innerHTML = icon(open ? "close" : "menu");
}
menu.onclick = () => {
  const opening = !$("nav").classList.contains("show");
  toggleMenu(opening);
  if (opening) $("nav a").focus({ preventScroll: true });
};
document.addEventListener("focusin", (event) => {
  if (
    $("nav").classList.contains("show") &&
    !event.target.closest("nav, .menu")
  )
    toggleMenu(false);
});
document.addEventListener("click", (event) => {
  if (
    !event.composedPath().includes(menu) &&
    $("nav").classList.contains("show")
  )
    toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("nav").classList.contains("show")) {
    toggleMenu(false);
    menu.focus();
  }
});

// Depth slices preserve the rounded metal rim without a WebGL context.
function makeHandset(root, start) {
  const stage = $(".stage", root);
  const spin = $(".spin", root);
  let turn = start;
  let drag;
  const rim = $(".rail", root);
  for (let n = -10; n <= 10; n++) {
    const slice = document.createElement("i");
    slice.style.transform = "translateZ(" + n * 0.525 + "em)";
    rim.append(slice);
  }
  function rotate(angle) {
    turn = angle;
    root.style.setProperty("--turn", angle + "deg");
    const tag = root.parentElement.querySelector(".hwtag");
    if (tag)
      tag.hidden =
        Math.cos((angle * Math.PI) / 180) > 0 &&
        tag.textContent === "Rear camera";
    const face = Math.cos((angle * Math.PI) / 180) >= 0 ? "rear" : "front";
    spin.setAttribute("aria-label", "Rotate handset to " + face + " view");
  }
  function flip() {
    rotate(start + 180 * (Math.round((turn - start) / 180) + 1));
  }
  spin.onclick = flip;
  stage.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { x: event.clientX, angle: turn };
    stage.setPointerCapture(event.pointerId);
    root.classList.add("drag");
  };
  stage.onpointermove = (event) => {
    if (drag && event.isPrimary)
      rotate(drag.angle + (event.clientX - drag.x) * 0.88);
  };
  stage.onlostpointercapture = (event) => {
    if (!drag) return;
    root.classList.remove("drag");
    const moved = turn - drag.angle;
    drag = null;
    if (Math.abs(moved) >= 12) {
      const initial = Math.round((turn - moved - start) / 180);
      const turns =
        Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved) / 180));
      rotate(start + 180 * (initial + turns));
    } else rotate(turn - moved);
  };
  return rotate;
}
makeHandset($("#overview .product"), -23);
const rotateHardware = makeHandset($("#hardware .product"), 153);

const links = all("nav a");
const sections = links.map((link) => $(link.hash));
let frame = 0;
function scrollUpdate() {
  frame = 0;
  const max = document.documentElement.scrollHeight - innerHeight;
  $(".progress").style.transform = "scaleX(" + scrollY / Math.max(1, max) + ")";
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top < innerHeight * 0.38) current = i;
  });
  links.forEach((link, i) =>
    i === current
      ? link.setAttribute("aria-current", "location")
      : link.removeAttribute("aria-current"),
  );
  $("#overview .product").style.setProperty(
    "--travel",
    (reduced.matches || innerWidth < 721 ? 0 : Math.min(scrollY * 0.13, 90)) +
      "px",
  );
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(scrollUpdate);
}
addEventListener("scroll", schedule, { passive: true });
addEventListener("resize", schedule);
reduced.addEventListener("change", schedule);
scrollUpdate();
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          reveal.unobserve(entry.target);
        }
      }),
    { threshold: 0.07 },
  );
  all(".chapter .split, .duo>div, .flow").forEach((el) => reveal.observe(el));
}

// Illustrations only. Each tuple names exactly what each participant knows.
const scenes = [
  [
    "A local contact",
    "During an offline drill, A spots a missing placard in Bay 2. B is nearby, but the coordinator C is out of contact.",
    "Draft",
    "Available",
    "No report",
    0,
  ],
  [
    "A saves. B keeps a copy.",
    "The signed observation is saved on A and copied to B. A still needs evidence from C.",
    "Pending",
    "Copy stored",
    "No report",
    0,
  ],
  [
    "Contact breaks",
    "The two phones separate. B keeps the report queued until a new contact is available.",
    "Pending",
    "Copy retained",
    "No report",
    -1,
  ],
  [
    "C stores the original",
    "B meets C and forwards the same report. C saves it and signs a receipt. A cannot see that yet.",
    "Pending",
    "Forwarded",
    "Stored",
    1,
  ],
  [
    "The receipt travels back",
    "C passes its signed receipt to B. The observation reached the desk, but A is still waiting.",
    "Pending",
    "Receipt held",
    "Stored",
    1,
  ],
  [
    "A verifies the receipt",
    "B reconnects with A. The sender verifies that C stored this exact report. Human review remains unknown.",
    "C stored it",
    "Receipt relayed",
    "Stored",
    0,
  ],
];
$("#seeRelay").href = "#sequence";
let step = 0,
  separated = false,
  comparing = false;
function showStep(index, blocked = false, compare = false) {
  comparing = compare;
  $("#compare").textContent = compare
    ? "Return to sequential relay"
    : "Compare simultaneous links";
  step = index;
  separated = blocked;
  const [heading, description, ...states] = compare
    ? [
        "Two contacts at once",
        "If B can maintain both links, it can forward A’s report immediately to C. The app still verifies and stores each copy. A and C never connect directly.",
        "Pending",
        "Forwarding",
        "Stored",
        0,
      ]
    : blocked
      ? [
          "No return contact",
          "B cannot return the receipt. A has no way to confirm storage, even if C already has the report.",
          "Pending",
          "Receipt held",
          "Stored",
          -1,
        ]
      : scenes[index];
  $(".scene b").textContent =
    (blocked || compare ? "" : "0" + (index + 1) + " / ") + heading;
  $(".scene p").textContent = description;
  all(".peer").forEach((el, i) => {
    $("small", el).textContent = states[i];
    el.classList.toggle(
      "active",
      i === 0 || (i === 1 && index > 0) || (i === 2 && index >= 3),
    );
    const signed =
      (i === 0 && index === 5) ||
      (i === 1 && index >= 4) ||
      (i === 2 && index >= 3);
    el.classList.toggle("receipt", signed);
    $(".mini b", el).textContent = signed
      ? "receipt"
      : el.classList.contains("active") && index
        ? "report"
        : "";
  });
  all(".edge").forEach(
    (el, i) =>
      (el.className =
        "edge" +
        (compare || i === states[3]
          ? " on" + (index >= 4 ? " return" : "")
          : "")),
  );
  all(".steps button").forEach((el, i) =>
    el.setAttribute(
      "aria-pressed",
      String(index === i && !blocked && !compare),
    ),
  );
  $("#prev").disabled = index === 0;
  $("#next").innerHTML =
    (blocked ? "Resume" : index === 5 ? "Replay" : "Next step") +
    " " +
    icon(index === 5 ? "rotate" : "arrow");
  $("#detour").textContent = blocked
    ? "Return to sequence"
    : "What if B never returns?";
}
$("#prev").onclick = () => showStep(separated ? 4 : step - 1);
$("#next").onclick = () => showStep(separated ? 5 : (step + 1) % 6);
$("#reset").onclick = () => showStep(0);
$("#compare").onclick = () => showStep(3, false, !comparing);
$("#detour").onclick = () => showStep(4, !separated);
all(".steps button").forEach(
  (button, i) => (button.onclick = () => showStep(i)),
);
showStep(0);

all(".choices").forEach((group) => {
  const buttons = all("button", group);
  function select(index) {
    buttons.forEach((b, i) => {
      b.setAttribute("aria-expanded", String(index === i));
      b.nextElementSibling.hidden = index !== i;
    });
    if (group.dataset.group === "place") {
      $(".plot").dataset.view = index;
      $(".plot img").src =
        "assets/plan.svg#" + ["align", "estimate", "zone"][index];
      $(".plotTag").textContent = [
        "Landmark alignment",
        "Uncertain estimate",
        "Manual zone",
      ][index];
    } else {
      $(".hwtag").textContent = [
        "Rear camera",
        "Local compute",
        "Peer connection",
        "Report queue",
      ][index];
      rotateHardware([153, -22, 206, -27][index]);
      $(".hwtag").style.top = ["13%", "37%", "25%", "59%"][index];
    }
    schedule();
  }
  buttons.forEach((b, i) => (b.onclick = () => select(i)));
  select(0);
});

const modes = [
  "Still · With no consistent motion, the position should stay fixed.",
  "Walking · Regular steps can support a short estimate while the phone orientation is known.",
  "Disturbed · Turns or a changing grip should widen uncertainty and prompt realignment.",
  "Phone only · The model would flag hand movement with stationary feet to help suppress false steps.",
];
function drawMode(index) {
  const d = Array.from({ length: 501 }, (_, x) => {
    const phase = x / 9;
    const y = [
      2 * Math.sin(x * 0.7),
      33 * Math.sin(phase) + 11 * Math.sin(phase * 2.0),
      35 * Math.sin(phase * 0.71) * Math.cos(x * 0.22) +
        21 * Math.sin(phase * 3),
      53 * Math.exp(-((x - 233) ** 2) / 6900) * Math.sin(phase * 0.77),
    ][index];
    return (
      (x ? "L" : "M") +
      x +
      " " +
      (75 + y + 1.2 * Math.cos(phase * 7)).toFixed(1)
    );
  }).join(" ");
  $("#wave").setAttribute("d", d);
  if (!reduced.matches)
    $("#wave").animate(
      [{ strokeDasharray: "0 2000" }, { strokeDasharray: "2000 2000" }],
      { duration: 750 },
    );
  $(".motion p").textContent = modes[index];
  all(".modes button").forEach((button, i) =>
    button.setAttribute("aria-pressed", String(i === index)),
  );
}
all(".modes button").forEach((b, i) => (b.onclick = () => drawMode(i)));
drawMode(3);

// Ephemeral, scripted app walkthrough. No device APIs or storage.
const dialog = $("dialog");
let saved = false,
  receipt = false;
const action = (label, target) =>
  '<button class="pill blue" data-tab="' + target + '">' + label + "</button>";
function renderApp(tab, focus = true) {
  const pages = [
    '<img src="assets/plan.svg" alt="Ground floor exercise plan with Bay 2 marked"><h3>Bay 2 · West wing</h3><p>Manual zone · Ground floor</p>' +
      (saved ? action("View report", 4) : action("Record observation", 3)),
    "<h3>Reports</h3>" +
      (saved
        ? '<button class="row" data-tab="4">Missing placard · Bay 2 ' +
          icon("chevron") +
          "</button><b>" +
          (receipt ? "Stored by coordinator" : "Pending receipt") +
          "</b>"
        : "<p>No reports in this exercise yet.</p>" +
          action("Record observation", 3)),
    "<h3>Exercise team</h3><p>Enrolled roles for this illustration. Contact does not indicate personal safety.</p>" +
      ["A · Field marshal", "B · Relay", "C · Coordinator"]
        .map(
          (label, i) =>
            '<div class="row">' +
            label +
            "<small>" +
            ["You", "Carries a copy", "Destination"][i] +
            "</small></div>",
        )
        .join(""),
    '<h3>Review observation</h3><p>Example drill report</p><div class="row">Observation <strong>Missing placard</strong></div><div class="row">Place <strong>Bay 2 · Manual</strong></div><div class="row">Destination <strong>Coordinator C</strong></div><p>Enrolled relays can read this report.</p>' +
      action("Save & queue", 5),
    "<h3>Missing placard</h3><p>Bay 2 · Manual zone</p><b>" +
      (receipt
        ? "Stored by coordinator device"
        : "Waiting for coordinator receipt") +
      '</b><div class="row">A · Marshal<small>Saved here</small></div><div class="row">B · Relay<small>' +
      (receipt ? "Receipt relayed" : "Copy stored") +
      '</small></div><div class="row">C · Coordinator<small>' +
      (receipt ? "Storage verified" : "Unknown") +
      "</small></div><p>Human review unknown.</p>" +
      (receipt
        ? action("Back to map", 0)
        : action("Simulate receipt return", 6)),
  ];
  $(".pane").innerHTML = pages[tab];
  all(".demoNav button").forEach((button, i) =>
    button.setAttribute("aria-pressed", String(i === (tab >= 3 ? 1 : tab))),
  );
  const title = $(".pane h3");
  title.tabIndex = -1;
  if (focus) title.focus({ preventScroll: true });
  dialog.scrollTop = 0;
}
dialog.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tab]");
  if (!button) return;
  const tab = Number(button.dataset.tab);
  if (tab === 5) saved = true;
  if (tab === 6) receipt = true;
  renderApp(tab > 4 ? 4 : tab);
});
all(".open").forEach(
  (button) =>
    (button.onclick = () => {
      renderApp(0, false);
      dialog.showModal();
    }),
);
$(".modalhead button").onclick = () => dialog.close();
$("#clear").onclick = () => {
  saved = receipt = false;
  renderApp(0);
};
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    dialog.close();
});
