# Self-Care Kit

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=flat&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Tone.js](https://img.shields.io/badge/Tone.js-15-1F2937?style=flat)](https://tonejs.github.io/)
[![react-sounds](https://img.shields.io/badge/react--sounds-1.0-7C3AED?style=flat)](https://www.reactsounds.com/)
[![Oxlint](https://img.shields.io/badge/Oxlint-enabled-0F172A?style=flat)](https://oxc.rs/)
[![License](https://img.shields.io/badge/license-MIT-2E8B57?style=flat)](./LICENSE)
[![Status](https://img.shields.io/badge/status-active-2E8B57?style=flat)](#)

A notebook-styled emotional first-aid kit for people who accompany, listen to and care for others. Through short guided pauses, reflective exercises and support resources, the app helps visitors recognize what they feel and choose a small next step for their own wellbeing. The interface is written in Spanish.

The project was developed together with a psychologist in training to be used at the **Comisaría Cuarta de Familia de Tunja** (Colombia), as a tool to support the emotional care of the people who come to the station.

---

## Main Features

* **Notebook aesthetic:** every view is assembled from sticky notes, tape, folded corners, pins, handwritten typography, pastel paper and hand-drawn annotations.
* **Four self-care paths:** calm down, process a difficult situation, recover from exhaustion and prevent burnout, each with its own color and set of tools.
* **Guided audio with synced transcript:** a custom player highlights the transcript as the recording advances, keeping the content accessible without leaving the page.
* **Guided video:** an embedded YouTube active break inside a paper frame, closed with a note once the person marks the pause as done.
* **Interactive exercises:** grounding steps, emotion naming, letting go, mental rest, rest commitment, a jigsaw puzzle, a self-care traffic light and a support-network map.
* **Animated 4x4 breathing:** a dot walks around a square at four seconds per side, with synchronized woodblock cues and a mute toggle.
* **Wellbeing kit gallery:** all tools gathered in one responsive gallery, grouped by section, with available pages linked and upcoming tools clearly marked.
* **Polished feedback:** exercises end with a closing note, a return link and a short completion chime. Everything runs client-side, with no account or backend required.

---

## Pages & Views

| View | Description |
|---|---|
| Home (`/`) | Cover with the first-aid kit illustration, the project promise and the button that opens the notebook. |
| Welcome (`/welcome`) | Purpose of the kit, levels of care and the contents list. |
| Calm down (`/calm-down`) | Section 01: three ways to pause and regain calm. |
| Listen and breathe (`/calm-down/listen-and-breathe`) | Guided audio with intro, synced transcript and closing message. |
| Return to present (`/calm-down/return-to-present`) | Four-step grounding exercise with a progress checklist. |
| Breathing 4x4 (`/calm-down/breathing-4x4`) | Box-breathing exercise guided by an animated dot on a hand-drawn square. |
| Something happened (`/something-happened`) | Section 02: tools to process what has affected you. |
| Name your feelings (`/something-happened/name-your-feelings`) | Emotion cards with illustrations, validation notes and space to write. |
| Let go (`/something-happened/let-go`) | Sort what weighs on you into what you can act on, what needs support and what is outside your control. |
| Making space (`/something-happened/making-space`) | Guided audio plus reflection prompts to recognize what the situation left behind. |
| Exhausted (`/exhausted`) | Section 03: ways to recover energy and recognize accumulated tiredness. |
| Body attention (`/exhausted/body-attention`) | Guided YouTube video framed like a pasted photo, with a closing note once the active break is marked as done. |
| Mental rest (`/exhausted/mental-rest`) | Four-question written reflection that reveals a closing note when completed. |
| Rest commitment (`/exhausted/rest-commitment`) | Build a concrete commitment to rest and self-care. |
| Puzzle (`/exhausted/puzzle`) | A quiet 4x5 jigsaw puzzle with no intro or return link: just drag the pieces into place. |
| Prevent burnout (`/prevent-burnout`) | Section 04: everyday care before reaching the limit. |
| Self-care traffic light (`/prevent-burnout/self-care-traffic-light`) | Review six dimensions of self-care and rate them with red, yellow or green. |
| Support network (`/prevent-burnout/support-network`) | Map the people and services around you and define a small step to strengthen that network. |
| Wellbeing kit (`/wellbeing-kit`) | Section 05: gallery of every tool in the kit, grouped by section. |
| Not found (`*`) | Friendly 404 page that leads back to the notebook. |

---

## Run Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/CamiloAT/self-care-kit.git
   cd self-care-kit
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite (usually `http://localhost:5173`).

4. **Create a production build**

   ```bash
   npm run build
   npm run preview
   ```

5. **Run the linter**

   ```bash
   npm run lint
   ```

> **Note:** Vite 8 requires Node.js `^20.19.0` or `>=22.12.0`. The project has no environment variables, database or backend to configure.

> **Note:** Browsers block audio until the visitor interacts with the page. Guided audio, breathing cues and the completion chime start after a click.

---

## Project Structure

```text
self-care-kit/
├── public/
│   └── favicon.png                 ← App icon derived from emotional-kit.png
├── src/
│   ├── assets/
│   │   ├── audio/                  ← Guided audio recordings
│   │   ├── image/                  ← Kit, emotion and support-network illustrations
│   │   └── svg/                    ← Decorative paper clip and pin
│   ├── components/                 ← Reusable notebook UI and exercise widgets
│   │   ├── AudioPlayer/
│   │   ├── BreathingSounds/
│   │   ├── FirstAidKit/
│   │   ├── NoteTextarea/
│   │   ├── StickyNote/
│   │   └── ...
│   ├── data/
│   │   ├── guidedAudios.js         ← Audio copy, transcripts and imports
│   │   ├── pageTrails.js           ← Shared breadcrumb trails
│   │   └── sections.js             ← Section names, colors and slugs
│   ├── hooks/
│   │   └── useAnnotation.js        ← rough-notation wrapper
│   ├── pages/                      ← One folder per view and exercise
│   ├── styles/
│   │   └── global.css              ← Palette, typography and shared layout
│   ├── utils/
│   │   ├── formatTime.js
│   │   └── parseTranscript.js
│   ├── App.jsx                     ← Router and route table
│   └── main.jsx                    ← React entry point
├── index.html                      ← Document shell, fonts and favicon
├── package.json
├── vite.config.js
├── .oxlintrc.json
└── README.md
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + JSX |
| Routing | React Router 7 |
| Build tool | Vite 8 |
| Styling | Hand-written CSS3 (custom properties, grid, flexbox and animations) |
| Guided audio | Native HTML5 Audio API |
| Interactive sound | Tone.js 15 |
| Piece animation | Framer Motion 14 |
| Sound effects | react-sounds 1.0 + Howler.js |
| Annotations | rough-notation 0.5 |
| Linting | Oxlint |
| Assets | PNG, M4A, MP3 and SVG |

---

## License

Released under the [MIT License](./LICENSE). You are free to use, copy, modify and share this project, as long as the copyright notice is kept.

---

## Authors

| Name | Role | GitHub |
|---|---|---|
| **Camilo Andres Arias Tenjo** | Frontend development | [@CamiloAT](https://github.com/CamiloAT) |
| **Brenda Daiyan Aviles Pardo** | Content and psychological guidance | — |

*Joint self-care tools development*
