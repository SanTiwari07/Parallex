# PARALLAX · Beyond the Reach of Networks

**Private Round 1 review film** · 13 December 2026 · 1 min 54 s · 3,420 frames · 30 fps

Start with the [QR 1080p film](exports/PARALLAX_Demo_QR_1080p.mp4). The opening asks whether a disconnected team still shares the same picture. One missing exercise sign in Bay 2 supplies the observation, location and receipt through the entire film, and the closing card carries a scannable link to the deployed site.

## Delivery

| File | Contents |
| --- | --- |
| [QR 1080p](exports/PARALLAX_Demo_QR_1080p.mp4) | **Current cut.** English voice, no burned-in captions, 120 BPM score, QR closing card |
| [QR 4K](exports/PARALLAX_Demo_QR_4K.mp4) | Native 3840 × 2160 version of the current cut |
| [QR preview](preview/PARALLAX_Demo_QR_540p.mp4) | 960 × 540 review copy of the current cut |
| [External subtitles](exports/PARALLAX_Subtitles.srt) | Synchronized English captions for the current cut; timings are unchanged |
| [Captioned 1080p](exports/PARALLAX_Demo_1080p.mp4) | Earlier cut with open captions and the original score |
| [Captioned, clean](exports/PARALLAX_Demo_No_Captions.mp4) | Earlier clean 1080p picture with the original score |
| [No voice](exports/PARALLAX_Demo_No_Voice.mp4) | Earlier captioned instrumental version |
| [Captioned 4K](exports/PARALLAX_Demo_4K.mp4) | Earlier native 4K captioned master |
| [Large cover](thumbnail/PARALLAX_Thumbnail.png) and [small cover](thumbnail/PARALLAX_Thumbnail_1280x720.png) | 1920 × 1080 and 1280 × 720 PNG |
| [Voice edit](PARALLAX_Narration.md) and [keyframes](storyboard/) | Spoken text with actual onsets, clean reference stills named in seconds |
| [Asset register](ASSET_REGISTER.md), [original QA](QA.json) and [QR QA](QA_QR.json) | Rights, attribution, technical properties and file hashes |

All distribution movies are H.264 High, progressive 16:9, SDR Rec.709, 4:2:0, MP4 with front-loaded metadata and AAC stereo at 48 kHz. The QR cuts are the no-caption masters. Attach the SRT only when a platform needs a separate subtitle track; burning it again would duplicate the narration text.

## Edit decisions

| Seconds | Story and evidence |
| --- | --- |
| 0–7 | A cutaway of the lower level places three phones in separate rooms. Links drop, then the room falls quiet. |
| 7–14.70 | The website's faceted rear shell and camera plate rotate past the metal edge to reveal the app. Unbounded lettering sits over the original gold terrain. |
| 14.70–25.35 | The missing sign and the coordinator's empty log explain why an unconfirmed observation matters. |
| 25.35–44 | A saves locally. B verifies and stores a copy while nearby. A–B contact ends. B meets C, which stores the report. The white receipt returns C–B and then B–A. A stays pending until verification. No continuous route, unrestricted range or delivery guarantee. |
| 44–59 | A common marker aligns the floor plan. Steps and turns produce a short estimate. Drift expands the region, a new fix narrows it and manual selection removes the point. The marker and region are illustrative. |
| 59–77.42 | A functional chip diagram connects Oryon to processing and signatures, Adreno to drawing, and a phone-only turn to a proposed motion-quality experiment. Hexagon is conditional on runtime support. CPU fallback, battery drain and thermal limits remain in scope. |
| 77.42–94 | Simulated join, landmark, peer, zone, save, pending, reconnection and verified storage. Human review remains unknown. The join screen is new. Subsequent screens come from the site. |
| 94–106.65 | Campus and factory teams compare exercise records across disconnected work areas. Proposed tests cover a real three-device relay with direct contact blocked, checkpoints and false steps with and without local AI. |
| 106.65–114 | Closing product silhouette, scannable QR link to `parallex-iqoo.vercel.app`, independent concept disclosure, exercise limits and an original two-note resolution. |

The revised cut keeps the picture and narration timing, removes the burned-in captions, replaces the closing seven seconds with the QR card, and swaps the score for a faster 120 BPM arrangement. The QR is generated locally from the supplied URL at error-correction level Q, stored as vector paths in [assets/visit.json](assets/visit.json) and accompanied by [a standalone PNG](assets/PARALLAX_QR.png). The address is shown in text beside the code so the card still works in print or on a projector.

The proposed native Android path assumes prior enrollment, a shared map, compatible local radios and provisioned AR services. Nearby Connections would provide direct contacts. The application would own the queue, signed report, deduplication and return receipt. Sharing a map does not establish position accuracy. Existing safety procedures remain primary. No prototype, telemetry, hardware test, precise ranging, depth sensor, UWB, satellite path, Q4 integration or verified acceleration is represented.

The editorial references are the [research report](../PARALLAX_Deep_Technology_Research_Report.pdf), especially pages 4–14 and 23, the [network plan](../planning/14_MESH_NETWORK_PROTOCOL.md), [spatial plan](../planning/15_SPATIAL_COMPUTING_AND_AR.md), [AI proposal](../planning/17_ON_DEVICE_AI.md) and [planned tests](../planning/22_TESTING_AND_VALIDATION.md). Hardware labels follow the regional and platform references in the [register](ASSET_REGISTER.md). Availability on the Indian competition phone is unverified.

## Release checks

On 13 December 2026, the [official programme](https://iqoobuilderscup.reskilll.com/) listed innovation, mobile relevance, feasibility and real-world impact at 25 points each. The [official terms](https://iqoobuilderscup.reskilll.com/terms/) set the idea deadline at 23:59 IST on 15 December 2026. The website source and film were produced during the stated 9–15 December idea window. Prior videos informed production technique only. Preserve source history.

The available Round 1 screenshot from 09:57 IST shows a HealthTech example. It asks for an idea link and calls the demo video or live link optional. Section 5 of the terms calls for repository, demo and deck submissions before each deadline. Verify the actual selected track, attachment fields, viewing permissions, file limits and any newer organizer notices. No authenticated submission or new permission was obtained. No public video duration or upload cap was verified.

Keep these files private pending organizer permission for names and original handset depictions, including the covers. The competition is sponsored by iQOO. PARALLAX is an independent team proposal with no claimed endorsement. Any authorized public post should identify the sponsor. Verify teammate and voice permissions for the organizer's showcase license. Share only the approved deliverables. The working directory includes private takes and production files.

## Rebuild

Use PowerShell in this directory. The production machine used Windows 11, Python 3.12, Node 26.13, FFmpeg 9.0.2 with libass and NVENC, and an RTX 5060 Laptop GPU. Dependency versions are locked in [package-lock.json](package-lock.json) and [requirements.txt](requirements.txt).

```powershell
npm ci
python -m pip install -r requirements.txt
python -m playwright install chromium
New-Item -ItemType Directory -Path work -Force | Out-Null
python prepare.py
python audio.py
python make_qr.py
python pulse.py
node node_modules/typescript/bin/tsc
python render.py keys -1 5 10 17.5 30 42 47.5 56 63 76 85.45 91 96 104 109
python render.py preview
ffmpeg -y -i work/preview.mp4 -i public/mix.wav -vf "ass=captions/open.ass:fontsdir=work" -c:v libx264 -crf 17 -c:a aac preview/PARALLAX_review.mp4
```

Review the preview before the master. The negative keyframe selects the thumbnail. The React scene tree supports Remotion Studio with `npm run studio`. For distribution the renderer bundles the same frame function with esbuild, advances it in Playwright Chromium and pipes groups of six seconds into FFmpeg. This allows deterministic seeks and reuses the existing CSS projection and SVGs without a website recording. The clean 4K intermediate remains under the ignored work directory. Set `$env:PAGES=3` on memory-constrained machines. The CPU alternative is `python finish.py --cpu`.

```powershell
python render.py master
python finish.py
python verify.py
```

For the current QR cut, keep the clean 4K master, render only the replacement ending and encode both resolutions:

```powershell
python render.py qr
python encode_qr.py
python verify_qr.py
```

`render.py qr` re-renders frames 3200–3419 only and writes `work/qr.mp4`. `encode_qr.py` splices it onto `work/master.mp4` and uses `public/QR_mix.wav`; the closing card fades in the QR at 107.14 s and holds it to the last frame. `verify_qr.py` decodes every frame, checks the old caption band is dark, scans the QR at four closing frames in each file, measures loudness and writes [QA_QR.json](QA_QR.json). The 540p review copy is checked at 2× detector scale because its code occupies fewer pixels; the 1080p and 4K files decode at native scale.

The site and planning files stay read-only. The asset extractor reads the local HTML, captures the seeded canvas and generates [site.json](assets/site.json). Changing the site can change the extracted result. The visual system uses #090909, #faf9f6, #ffc328, the original blue map, Inter and Unbounded. The processor is a functional illustration, with no inferred physical component positions.

The stored NarraReel takes make routine rebuilds independent of model availability. Generation used the existing local Chatterbox profile at energy 0.35 and native speed. A separate faster-whisper small transcription prompted complete replacement takes for the AI question and planned tests. [audio.py](audio.py) cuts at quiet sentence boundaries, inserts pauses, maps aligned words into 42 cues, synthesizes music and effects, and normalizes both mixes. Keep the rendered takes when reproducing this cut. Any new performance requires fresh cue and scene timing. [transcribe.py](transcribe.py) runs in the NarraReel environment.

## Quality control

The production pass included keyframes, a complete 15 fps review encode, sampled storyboard sheets, alternate voice takes and inspection of decoded 4K sections. Adjustments included moving the floor plan clear of text, making the rescan visible, separating peer contacts and emphasizing the pending state. [verify.py](verify.py) checks every distribution frame for decoding, time continuity and blackouts, checks the center of every caption against the clean version, verifies thumbnail dimensions, measures audio and writes the QA manifest. Automated checks and sampled visual review cannot establish real-device behavior, portal acceptance or organizer clearance.