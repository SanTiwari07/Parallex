<div align="center">

<img src="proposal/site/assets/mark.svg" alt="PARALLAX logo" width="84" />

# PARALLAX

### Beyond the Reach of Networks · built for the **iQOO 16**

**A Round 1 offline-first drill-reporting concept showing how three enrolled phones carry a signed observation across a dead zone and return a cryptographic storage receipt without internet access.**

<br/>

![iQOO 16](https://img.shields.io/badge/iQOO-16-FFC328?style=for-the-badge&labelColor=111111)
![Snapdragon 8 Elite Extreme Gen 6](https://img.shields.io/badge/Snapdragon-8%20Elite%20Extreme%20Gen%206-FAF9F6?style=for-the-badge&labelColor=111111)
![Status](https://img.shields.io/badge/status-Round%201%20concept%20%2B%20interactive%20walkthrough-EEEEEE?style=for-the-badge&labelColor=111111)
![Stack](https://img.shields.io/badge/stack-static%20HTML%20%C2%B7%20CSS%203D%20%C2%B7%20vanilla%20JS-EEEEEE?style=for-the-badge&labelColor=111111)

**iQOO Builders Cup 2026** · Round 1 Concept · Built by **Shambhavi Patil** & **Sanskar Tiwari**

[Quick start](#quick-start) · [Walkthrough](#a-drill-without-signal) · [Hardware roles](#inside-the-iqoo-16) · [Target architecture](#target-architecture) · [Limitations](#limitations)

<br/>

<img src="assets/screenshots/site_hero.png" alt="PARALLAX showcase website: hero with the CSS 3D iQOO 16 model" width="100%" />

</div>

---

## Contents

- [Project status](#project-status-read-this-first)
- [The scenario](#the-scenario)
- [The solution](#the-solution)
- [A drill without signal](#a-drill-without-signal)
- [Inside the iQOO 16](#inside-the-iqoo-16)
- [Target architecture](#target-architecture)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Limitations](#limitations)
- [Sources & references](#sources--references)
- [Team](#team)

---

## Project status (read this first)

This repository is an **independent Round 1 concept proposal and interactive web walkthrough** for the iQOO Builders Cup 2026, not a native Android app or an endorsed sponsor build.

| Layer | State | Evidence |
| --- | --- | --- |
| Interactive walkthrough website: 8-chapter scroll-driven CSS 3D iQOO 16, procedural canvas topography, 6-step relay simulation, spatial/motion/hardware explorers, and interactive marshal app concept | **Implemented, simulated** | [`proposal/site/`](proposal/site/) |
| Native Android app: Nearby Connections peer relay, ARCore landmark alignment, LiteRT motion model, Room queue, signature verification | **Planned**: proposed, not yet built | [Concept & sources modal](proposal/site/index.html#L398-L483) |

Every interactive state in [`proposal/site/experience.js`](proposal/site/experience.js) is **simulated in vanilla JavaScript** (`story` 6-step relay, synthetic IMU waveforms in `chip()`, hardware schematics in `hardwareView()`, and in-memory state `saved`, `linked`, `received`, `tracking`). No real device links, sensor streams, accounts, or persistent storage are used, and the handset exterior is an original CSS 3D approximation (no manufacturer photos are bundled). Keep this preview private until competition presentation permissions, naming, imagery, and submission requirements are confirmed.

---

## The scenario

During a controlled building safety drill, a field marshal (**A**) discovers a missing exercise placard in **Bay 2**, inside a network dead zone with no cellular or Wi-Fi infrastructure available.

| Challenge | What happens in Bay 2 | Impact on drill coordination |
| --- | --- | --- |
| **No direct link** | Marshal **A** and Coordinator **C** are out of range of each other. | Observations stall until someone walks back manually. |
| **No GPS indoors** | Bay 2 is on the ground floor inside a structural floor plan. | Coordinates drift or fail; responders need a repeatable zone fix. |
| **Noisy motion signals** | Rotating a phone in hand can look like footsteps to a naive step counter. | Unfiltered IMU drift pushes estimated positions into the wrong bay. |
| **Unconfirmed delivery** | Passing a message verbally or by relay leaves the sender guessing. | Marshal **A** does not know whether **C** actually stored the report. |

## The solution

PARALLAX proposes an offline store-and-forward Android workflow across enrolled devices: **A** signs a Bay 2 observation locally, transfers a copy to passing participant **B** over local radio, **B** forwards it to coordinator **C** upon contact, and **C** returns a signed storage receipt back through **B** so **A** can cryptographically verify delivery without internet access.

---

## A drill without signal

The walkthrough follows one complete incident from **Bay 2** to **Coordinator C** and back. Every chapter below is interactive in the live preview.

<table>
<tr>
<td width="50%" valign="top">

### 1 · No signal in Bay 2
**Local save · Offline floor plan**

Marshal **A** spots the missing drill sign in Bay 2. Direct contact to **C** is broken, so the report is signed locally and queued with a *Pending receipt* state.

</td>
<td width="50%"><img src="assets/screenshots/site_blackout.png" alt="No signal in Bay 2: broken direct link between A and C" /></td>
</tr>
<tr>
<td width="50%"><img src="assets/screenshots/site_relay.png" alt="Six-step store-and-forward relay across devices A, B, and C" /></td>
<td width="50%" valign="top">

### 2 · Six-step store-and-forward relay
**Marshal (A) ↔ Relay (B) ↔ Coordinator (C)**

Walk through all six states: `Draft` -> `Stored` on **B** -> `Queued` after link break -> `Forwarded` & `Stored` on **C** -> `Receipt` carried back by **B** -> `Verified` by **A**.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 3 · Finding Bay 2 without GPS
**Landmark · Motion · Zone**

Switch between three positioning fallbacks: scanning a printed marker with ARCore to align the floor plan, dead-reckoning with widening uncertainty, or tapping **Bay 2** manually when tracking drops.

</td>
<td width="50%"><img src="assets/screenshots/site_spatial.png" alt="Finding Bay 2 without GPS via printed landmark alignment" /></td>
</tr>
<tr>
<td width="50%"><img src="assets/screenshots/site_compute.png" alt="On-device IMU motion model comparing Still, Walk, Disturbed, and Phone only" /></td>
<td width="50%" valign="top">

### 4 · Was that a step?
**IMU signal classes · CPU first · NPU unverified**

Compare four illustrative motion classes (`Still`, `Walk`, `Disturbed`, `Phone only`) to suppress false steps when a phone simply turns in a stationary hand.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 5 · Try it as the marshal
**Interactive app simulation**

Use the simulated handset screen directly: inspect the **Mission map**, record the Bay 2 observation, simulate **B** meeting **C** under **Peers**, inspect the signed **Receipt**, and reset.

</td>
<td width="50%"><img src="assets/screenshots/site_app.png" alt="Interactive Bay 2 marshal app simulation inside the iQOO 16 frame" /></td>
</tr>
</table>

---

## Inside the iQOO 16

> **Every subsystem maps to a concrete role in the drill.** Select any component in the walkthrough to inspect its proposed data path and fallback rules.

<div align="center">
<img src="assets/screenshots/site_hardware.png" alt="Inside the iQOO 16 hardware explorer" width="100%" />
</div>

| iQOO 16 subsystem | Spec (regional / proposed) | Proposed role in PARALLAX |
| --- | --- | --- |
| **Camera** | 50 MP main camera | Recognize a known-size printed landmark, then use ARCore to align the local floor plan. |
| **IMU** | Accelerometer + gyroscope | Estimate steps and turns between fixes; suppress poor readings when grip changes. |
| **CPU** | Qualcomm Oryon | Run the motion classifier locally (LiteRT baseline), verify signatures, and schedule queued reports. |
| **GPU** | Adreno GPU | Draw the floor plan, uncertainty regions, and optional AR overlays; measure frame time under load. |
| **NPU** | Hexagon NPU | Compare supported QNN execution with the CPU baseline; fall back to CPU if compatibility or speed falls short. |
| **Radios** | Bluetooth + Wi-Fi | Google Nearby Connections supplies local peer links for store-and-forward exchange. |
| **Storage** | UFS 4.1 | Commit signed reports and receipts in Room before forwarding; recover pending queues after restart. |
| **Display** | 6.85″ AMOLED | Keep floor-plan labels and receipt states legible; redraw on state change to conserve power. |
| **Haptics** | Dual-axis linear motor | Confirm a local save with a short tap if enabled, kept distinct from the signed destination receipt. |
| **Battery** | 8,300 mAh typical · Malaysia | Budget discharge across radios, sensing, and inference; close the camera between fixes. |
| **Thermals** | Vapor chamber cooling | Monitor Android thermal status; pause optional tracking/inference when hot while keeping manual zone entry active. |

---

## Target architecture

> **Planned Round 1 concept (not yet built).** Only the static web walkthrough exists in this repository today; the pipeline and validation plan below describe the proposed Android architecture from the walkthrough's research notes.

```mermaid
flowchart LR
    subgraph SENS["On-Device Sensing & Input"]
        CAM["50 MP Camera<br/>ARCore landmark"]
        IMU["IMU<br/>Accel + Gyro"]
        MAN["Manual Zone Tap<br/>Bay 2 fallback"]
    end
    subgraph COMP["Local Compute (Oryon CPU / LiteRT)"]
        POS["Floor-Plan Alignment<br/>+ Uncertainty Ring"]
        MOT["4-Class Motion Filter<br/>(NPU optional)"]
        SIG["Signature Sign & Verify"]
    end
    DB[("Room DB · UFS 4.1<br/>Pending Queue & Receipts")]
    subgraph RELAY["Nearby Connections (Bluetooth + Wi-Fi)"]
        A["A · Marshal"]
        B["B · Relay"]
        C["C · Coordinator"]
    end

    CAM & IMU & MAN --> POS
    IMU --> MOT --> POS
    POS --> SIG --> DB
    DB <-->|"Signed report"| A
    A <-->|"Copy held"| B
    B <-->|"Forward + signed receipt"| C
```

### Store-and-forward state machine

Enrolled phones exchange signed payloads over Google Nearby Connections while the app manages queuing, duplicate suppression, and receipt verification. Notice that a returned receipt proves **storage** of that exact revision on **C**; human review remains `Unknown` until a coordinator acts on it.

| Step | Event | A (Marshal) | B (Relay) | C (Coordinator) | Link state |
| :-: | --- | --- | --- | --- | --- |
| 1 | **A marks Bay 2** | `Draft` | `Available` | `No report` | A and B within local range; C unreachable |
| 2 | **B stores a copy** | `Pending` | `Stored` | `No report` | A signs report; B verifies signature and caches copy |
| 3 | **The link breaks** | `Pending` | `Queued` | `No report` | B walks away from Bay 2; payload stays queued in Room |
| 4 | **C saves the report** | `Pending` | `Forwarded` | `Stored` | B meets C, forwards original, and C signs a storage receipt |
| 5 | **B collects the receipt** | `Pending` | `Receipt` | `Stored` | B carries C's signed receipt back toward Bay 2 |
| 6 | **A verifies C's receipt** | `Verified` | `Returned` | `Stored` | A confirms C stored that exact revision; human review stays unknown |

### Positioning & compute fallback hierarchy

| Tier | Trigger condition | Localization output | Compute & power policy |
| --- | --- | --- | --- |
| **1. Landmark fix** | Printed marker visible to 50 MP camera | ARCore aligns camera pose to the Bay 2 floor plan | Camera active only during fix; closed between fixes |
| **2. Motion dead-reckoning** | Between visual fixes | Step + turn estimate with widening uncertainty ring | Oryon CPU + LiteRT 4-class filter (`Still`, `Walk`, `Disturbed`, `Phone only`); Hexagon NPU / QNN evaluated against CPU baseline |
| **3. Manual zone entry** | Tracking lost or thermal limit reached | User taps **Bay 2** directly on the floor plan; exact point left open | Always available; optional tracking and inference pause when hot |

### Planned verification & pilot protocol

The *Concept & sources* notes ([`proposal/site/index.html`](proposal/site/index.html#L398-L483)) define four checks before any field deployment:

1. **Break the direct link:** Give **A** a new report with **A <-> C** blocked and **B** absent, confirming **C** receives nothing; restore **B** and verify the identical signed report at **C** and signed storage receipt at **A**. Test overlapping contacts separately from sequential store-and-forward.
2. **Preserve the evidence:** Verify signature checks on enrolled devices, durable Room commits before forwarding, and missing-ID reconciliation after reconnect or process restart.
3. **Test the motion model:** Measure zone error and false-step rates on marked routes with and without LiteRT using unseen participants, while profiling battery drain, frame time, and thermal status under combined radios, sensing, and inference. No Q4 or NPU access is assumed upfront.
4. **Campus pilot comparison:** Compare missed reports and coordinator review time against existing radio logs while keeping existing emergency services, radios, and evacuation procedures in place.

---

## Tech stack

### Implemented in this repository

| Component | Implementation details | Source |
| --- | --- | --- |
| **Static web architecture** | Zero-dependency HTML, CSS, and vanilla JavaScript with no build step, no bundler, and zero runtime CDN requests. | [`proposal/site/index.html`](proposal/site/index.html) |
| **CSS 3D handset model** | 300 x 639 unit chassis mapped to the 76.90 mm width (`perspective: 1550px`, `preserve-3d`). Side walls are extruded along the perimeter via `rim()` rather than stacking solid plates, reducing overdraw. | [`proposal/site/device.css`](proposal/site/device.css), [`experience.js`](proposal/site/experience.js#L190-L223) |
| **Scroll choreography** | Native scroll position drives smoothstep interpolation across 8 chapters (`#reveal` through `#impact`), coarse-wheel smoothing on desktop stages, pointer-drag rotation with 180° snap, and `requestAnimationFrame` scheduling. | [`proposal/site/experience.js`](proposal/site/experience.js#L674-L1005) |
| **Procedural canvas backdrop** | Deterministic PRNG (`seed = 777`) draws a 116-line topographic height field and radial glow onto `#land` once at load; only CSS opacity and compositor `translateY` update on scroll. | [`experience.js`](proposal/site/experience.js#L592-L649) |
| **Self-hosted assets & SVGs** | Local `Unbounded` and `Inter` `.woff2` fonts (with license files), inline `<symbol>` sprite sheet, vector brand mark, and layered Bay 2 architectural floor plan. | [`assets/`](proposal/site/assets/), [`plan.svg`](proposal/site/assets/plan.svg) |
| **Accessibility & fallbacks** | `inert` on offstage chapters, `aria-live="polite"` status regions, `aria-current="location"`, `aria-pressed` tab groups, Escape/backdrop modal handling, `prefers-reduced-motion` support, and a `<noscript>` summary. | [`index.html`](proposal/site/index.html#L484-L512), [`style.css`](proposal/site/style.css#L933-L1010) |
| **Hosting configuration** | Static deployment configuration pinning Vercel's output directory to `proposal/site`. | [`vercel.json`](vercel.json) |

### Planned for the native Android build (concept only)

- **Transport:** Google Nearby Connections (Bluetooth + Wi-Fi peer discovery and payload transfer)
- **Persistence & integrity:** Android Room / SQLite on UFS 4.1 with cryptographic report and receipt signatures
- **Spatial & motion:** ARCore visual-inertial landmark alignment; LiteRT on Qualcomm Oryon CPU (with optional Hexagon NPU / QNN evaluation)

---

## Quick start

**Prerequisites:** Python 3 (or any static HTTP server) and a modern web browser. Everything runs completely offline once cloned, with no `npm install`, build toolchain, or external font/script CDNs.

```bash
git clone https://github.com/SanTiwari07/Parallex.git
cd Parallex
python -m http.server 5173 --bind 127.0.0.1 --directory proposal/site
```

Open [http://127.0.0.1:5173/](http://127.0.0.1:5173/) in your browser. Serve [`proposal/site`](proposal/site) as the web root (matching [`vercel.json`](vercel.json)) so relative paths (`style.css`, `device.css`, `experience.js`, and `assets/*`) resolve cleanly.

### Walkthrough verification checklist

1. **Handset model:** Drag the CSS 3D handset directly or click **Drag to rotate** in the footer to flip between front and rear views.
2. **Relay simulation:** Scroll to **Relay** and step through all 6 states (`Next`, `Previous`, `Restart`) to watch payloads move across devices **A**, **B**, and **C**.
3. **Positioning modes:** Under **Finding Bay 2 without GPS**, toggle `Landmark`, `Motion`, and `Zone` and inspect the camera callout and screen overlays.
4. **Compute & hardware:** Cycle the 4 motion classes in **Was that a step?** (`Still`, `Walk`, `Disturbed`, `Phone only`) and all 11 subsystems in **Inside the iQOO 16**.
5. **Marshal app simulation:** Under **Try it as the marshal**, tap **Report an observation** -> **Save and queue** -> **Simulate B meeting C** -> **Return receipt to A**, confirm the state reaches `Verified storage`, and click **Reset simulation**.
6. **Research notes:** Click **Concept & sources** in the footer (or **How we'll test it** in the final chapter) to review the testing protocol and external references, and press `Escape` to close.

---

## Project structure

```
Parallex/
├── README.md                           Project documentation and technical overview
├── vercel.json                         Static deployment config (outputDirectory: "proposal/site")
├── .gitignore                          Ignores local planning notes, research PDF, and OS files
├── assets/
│   └── screenshots/                    Walkthrough captures for documentation (outside web root)
│       ├── site_hero.png
│       ├── site_blackout.png
│       ├── site_relay.png
│       ├── site_spatial.png
│       ├── site_compute.png
│       ├── site_hardware.png
│       └── site_app.png
└── proposal/
    └── site/                           Self-contained static web root
        ├── index.html                  8-chapter walkthrough, SVG sprites, and research dialog
        ├── style.css                   Layout grid, dark/amber theme tokens, responsive & motion rules
        ├── device.css                  CSS 3D iQOO 16 chassis geometry, camera island, and display UI
        ├── experience.js               Scroll choreography, canvas landscape, relay & app state machine
        └── assets/
            ├── mark.svg                PARALLAX geometric mark
            ├── plan.svg                Bay 2 architectural floor plan SVG
            ├── inter.woff2             Self-hosted Inter variable font
            ├── Inter-LICENSE.txt       Inter font license
            ├── unbounded.woff2         Self-hosted Unbounded display font
            └── Unbounded-LICENSE.txt   Unbounded font license
```

---

## Limitations

- **No native Android build:** There is no Kotlin/Java source code, trained LiteRT model file, Nearby Connections implementation, or Room database in this repository.
- **In-memory simulation only:** Relay transitions, floor-plan overlays, synthetic IMU waveforms, and storage receipts run purely in client-side JavaScript and reset on page reload.
- **Unverified NPU and thermal behavior:** Motion inference targets Qualcomm Oryon CPU / LiteRT first; Hexagon NPU / QNN compatibility, Q4 access, battery drain, and sustained thermals are untested on physical iQOO 16 hardware. Regional specs (such as `8,300 mAh typical`) follow the Malaysia iQOO 16 specification sheet.
- **Receipts confirm storage, not review:** A signed receipt proves device **C** committed a specific report revision to local storage; it does not confirm human inspection or physical safety.
- **Controlled drills only:** Enrolled devices, advance provisioning, and physical contact proximity are required. Existing emergency services, radios, and evacuation procedures must remain active.
- **No automated tests or CI:** No test runner, linter, or continuous integration workflow is currently configured.
- **Competition privacy notice:** Keep this preview private until iQOO Builders Cup 2026 presentation permissions, naming, imagery, and submission rules are confirmed.

---

## Sources & references

External references cited in the walkthrough's *Concept & sources* dialog ([`proposal/site/index.html`](proposal/site/index.html#L439-L481)):

| Reference | Scope in PARALLAX |
| --- | --- |
| [iQOO Builders Cup terms](https://iqoobuilderscup.reskilll.com/terms/) | Competition rules, eligibility, and submission guidelines |
| [iQOO 16 · Malaysia specifications](https://www.iqoo.com/my/products/param/iqoo-16) | Regional hardware baseline (50 MP camera, 6.85″ AMOLED, UFS 4.1, 8,300 mAh battery) |
| [Snapdragon 8 Elite Extreme Gen 6](https://www.qualcomm.com/smartphones/products/8-series/snapdragon-8-elite-extreme-gen-6-mobile-platform) | Oryon CPU, Adreno GPU, and Hexagon NPU platform capabilities |
| [Google Nearby Connections strategies](https://developers.google.com/nearby/connections/strategies) | Offline Bluetooth and Wi-Fi peer-to-peer transport design |
| [Google ARCore supported devices](https://developers.google.com/ar/devices) | Visual-inertial tracking and printed landmark alignment assumptions |
| [MDPI Sensors 18(6), 1811](https://www.mdpi.com/1424-8220/18/6/1811) | Smartphone IMU motion classification and pedestrian step research |

---

## Team

<div align="center">

**Shambhavi Patil** · **Sanskar Tiwari**

Independent Round 1 concept proposal for the **iQOO Builders Cup 2026** (not endorsed by the sponsor).

</div>

No license file is present in the repository; all rights are reserved by default until one is added.
