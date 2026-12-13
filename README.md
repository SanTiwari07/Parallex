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

This repository is an **independent Round 1 concept proposal and interactive web walkthrough** for the iQOO Builders Cup 2026 — not a native Android app or endorsed sponsor build.

| Layer | State | Evidence |
| --- | --- | --- |
| Interactive walkthrough website: 8-chapter scroll-driven CSS 3D iQOO 16, procedural canvas topography, 6-step relay simulation, spatial/motion/hardware explorers, and interactive marshal app concept | **Implemented, simulated** | [`proposal/site/`](proposal/site/) |
| Native Android app: Nearby Connections peer relay, ARCore landmark alignment, LiteRT motion model, Room queue, signature verification | **Planned**: proposed, not yet built | [Concept & sources modal](proposal/site/index.html#L398-L483) |

Every interactive state in [`proposal/site/experience.js`](proposal/site/experience.js) is **simulated in vanilla JavaScript** (`story` 6-step relay, synthetic IMU waveforms in `chip()`, hardware schematics in `hardwareView()`, and in-memory state `saved`, `linked`, `received`, `tracking`). No real device links, sensor streams, accounts, or persistent storage are used, and the handset exterior is an original CSS 3D approximation (no manufacturer photos are bundled). Keep this preview private until competition presentation permissions, naming, imagery, and submission requirements are confirmed.

---

## The scenario

During a controlled building safety drill, a field marshal (**A**) discovers a missing exercise placard in **Bay 2** — inside a network dead zone with no cellular or Wi-Fi infrastructure available.

| Challenge | What happens in Bay 2 | Impact on drill coordination |
| --- | --- | --- |
| **No direct link** | Marshal **A** and Coordinator **C** are out of range of each other. | Observations stall until someone walks back manually. |
| **No GPS indoors** | Bay 2 is on the ground floor inside a structural floor plan. | Coordinates drift or fail; responders need a repeatable zone fix. |
| **Noisy motion signals** | Rotating a phone in hand can look like footsteps to a naive step counter. | Unfiltered IMU drift pushes estimated positions into the wrong bay. |
| **Unconfirmed delivery** | Passing a message verbally or by relay leaves the sender guessing. | Marshal **A** does not know whether **C** actually stored the report. |

## The solution

PARALLAX proposes an offline store-and-forward Android workflow across enrolled devices: **A** signs a Bay 2 observation locally, transfers a copy to passing participant **B** over local radio, **B** forwards it to coordinator **C** upon contact, and **C** returns a signed storage receipt back through **B** so **A** can cryptographically verify delivery — all without internet access.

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

Walk through all six states: `Draft` → `Stored` on **B** → `Queued` after link break → `Forwarded` & `Stored` on **C** → `Receipt` carried back by **B** → `Verified` by **A**.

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

> **Planned Round 1 concept — not yet built.** Only the static web walkthrough exists in this repository today; the diagram below captures the proposed Android pipeline described in the site's research notes.

```mermaid
flowchart LR
    subgraph SENS["On-Device Sensing"]
        CAM["50 MP Camera<br/>ARCore landmark"]
        IMU["IMU<br/>Accel + Gyro"]
        MAN["Manual Zone Tap<br/>Bay 2 fallback"]
    end
    subgraph COMP["Local Compute (Oryon CPU / LiteRT)"]
        POS["Floor-Plan Alignment<br/>+ Uncertainty"]
        MOT["Motion Classifier<br/>(NPU optional)"]
        SIG["Signature Sign & Verify"]
    end
    DB[("Room DB · UFS 4.1<br/>Pending Queue & Receipts")]
    subgraph RELAY["Nearby Connections (BT + Wi-Fi)"]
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

Enrolled devices verify signatures, commit reports to Room, and reconcile missing IDs on reconnect. Nearby Connections provides direct peer links while the app handles store-and-forward queuing and deduplication. A returned receipt confirms cryptographic storage on **C**, not human review or scene safety.

---

## Tech stack

**What is in this repository today**

| Technology | Purpose |
| --- | --- |
| Static HTML / CSS / vanilla JS | 8-chapter interactive walkthrough and app simulation with zero build step and zero runtime CDN dependencies |
| CSS 3D transforms ([`device.css`](proposal/site/device.css)) | Interactive iQOO 16 handset model with perimeter-extruded rim (`rim()`), drag-to-rotate, and scroll-interpolated poses |
| HTML5 `<canvas>` (`landscape()` in [`experience.js`](proposal/site/experience.js)) | Procedural topographic height-field backdrop with fixed design coordinates |
| Self-hosted fonts & SVGs ([`assets/`](proposal/site/assets/)) | Local `Unbounded` and `Inter` `.woff2` typefaces plus inline SVG sprite icons and the Bay 2 floor plan ([`plan.svg`](proposal/site/assets/plan.svg)) |
| Vercel ([`vercel.json`](vercel.json)) | Static hosting configuration serving [`proposal/site`](proposal/site) at `/` |

**Planned for the proposed Android build (concept only):** Android, Room/SQLite, Google Nearby Connections, ARCore, LiteRT (Oryon CPU baseline; optional Qualcomm QNN on Hexagon NPU).

---

## Quick start

**Prerequisites:** Python 3 (or any static file server) and a modern web browser. Everything runs offline once cloned — no `npm install`, build step, or CDN requests are required.

```bash
git clone https://github.com/SanTiwari07/Parallex.git
cd Parallex
python -m http.server 5173 --bind 127.0.0.1 --directory proposal/site
```

Open [http://127.0.0.1:5173/](http://127.0.0.1:5173/) in your browser. Only [`proposal/site`](proposal/site) belongs in the web root (matching [`vercel.json`](vercel.json)).

**Verify the walkthrough:**
1. Drag the CSS 3D handset or click **Drag to rotate** in the footer.
2. Scroll to **Relay** and step through all 6 store-and-forward states (`Next` / `Previous` / `Restart`).
3. Switch **Finding Bay 2 without GPS** between `Landmark`, `Motion`, and `Zone`.
4. Inspect the 4 illustrative classes in **Was that a step?** (`Still`, `Walk`, `Disturbed`, `Phone only`) and the 11 subsystems in **Inside the iQOO 16**.
5. Open **Try it as the marshal**: record the Bay 2 observation, simulate **B** meeting **C** under **Restore contact**, verify the returned storage receipt, and click **Reset simulation**.

---

## Project structure

```
Parallex/
├── README.md                           this document
├── vercel.json                         Vercel config (outputDirectory: "proposal/site")
├── assets/
│   └── screenshots/                    README walkthrough captures
└── proposal/
    └── site/                           self-contained static web root
        ├── index.html                  8-chapter walkthrough + concept & sources modal
        ├── style.css                   layout, typography, dark/amber theme, responsive rules
        ├── device.css                  CSS 3D iQOO 16 handset geometry & finish
        ├── experience.js               scroll choreography, canvas landscape, relay & app state
        └── assets/
            ├── mark.svg                PARALLAX brand mark
            ├── plan.svg                Bay 2 floor plan SVG
            ├── inter.woff2             self-hosted Inter variable font (+ Inter-LICENSE.txt)
            └── unbounded.woff2         self-hosted Unbounded display font (+ Unbounded-LICENSE.txt)
```

---

## Limitations

- **No native Android build.** There is no Kotlin/Java code, trained model weights, Nearby Connections implementation, or Room database in this repository.
- **All interactions are simulated in-memory.** Relay transfers, floor-plan alignment, synthetic IMU waves, and storage receipts run purely in client-side JavaScript and reset on reload.
- **NPU access is unverified.** On-device motion classification assumes Oryon CPU / LiteRT first; Hexagon NPU / QNN and Android Q4/thermal behavior are untested on physical iQOO 16 hardware.
- **Receipts confirm storage, not review.** A signed receipt proves **C** committed that exact revision; it does not confirm human action or physical safety.
- **Controlled drills only.** Advance provisioning and local physical contact are required; existing emergency services, radios, and evacuation procedures must stay in place.
- **No automated tests or CI** are configured.
- **Competition status.** Keep previews private until iQOO Builders Cup 2026 presentation permissions, naming, imagery, and submission rules are confirmed.

---

## Sources & references

References linked in the walkthrough's *Concept & sources* dialog ([`proposal/site/index.html`](proposal/site/index.html#L439-L481)):

| Reference | Scope |
| --- | --- |
| [iQOO Builders Cup terms](https://iqoobuilderscup.reskilll.com/terms/) | Competition rules and submission terms |
| [iQOO 16 · Malaysia specifications](https://www.iqoo.com/my/products/param/iqoo-16) | Regional hardware parameters (camera, display, battery, UFS) |
| [Snapdragon 8 Elite Extreme Gen 6](https://www.qualcomm.com/smartphones/products/8-series/snapdragon-8-elite-extreme-gen-6-mobile-platform) | CPU / GPU / NPU platform reference |
| [Google Nearby Connections strategies](https://developers.google.com/nearby/connections/strategies) | Offline Bluetooth + Wi-Fi peer transport design |
| [Google ARCore supported devices](https://developers.google.com/ar/devices) | Visual-inertial landmark tracking reference |
| [MDPI Sensors 18(6), 1811](https://www.mdpi.com/1424-8220/18/6/1811) | Smartphone IMU motion & pedestrian step research |

---

## Team

<div align="center">

**Shambhavi Patil** · **Sanskar Tiwari**

Independent Round 1 concept proposal for the **iQOO Builders Cup 2026** (not endorsed by the sponsor).

</div>

No license file is present in the repository; all rights are reserved by default until one is added.
