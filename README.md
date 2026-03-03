# Tool Upload Audio to Memrise

Automate **downloading audio (TTS)** and **uploading audio files** to **Memrise Community Courses** using **Playwright + Node.js (TypeScript)**.

---

## ✨ Features

* 🔊 Generate & download audio from **NaturalReaders**
* 📤 Automatically upload audio to **Memrise words**
* 🔁 Match audio files to words via JSON
* 🤖 Fully automated with **Playwright**

---

## 🧱 Project Structure

```text
.
├─ src/
│  ├─ audio/
│  │  ├─ download-audio.ts     # Download TTS audio
│  │  ├─ upload-audio.ts       # Upload audio to Memrise
│  │  └─ file/                 # Generated audio files (*.mp3)
│  ├─ data/
│  │  └─ words.json             # Word ↔ audio mapping
│  └─ index.ts
├─ storage.json                 # Memrise login session (ignored)
├─ downloadAudio.json           # NaturalReaders session (ignored)
├─ .gitignore
├─ package.json
└─ README.md
```

---

## ⚙️ Requirements

* Node.js >= 18
* npm / pnpm / yarn
* Chrome / Chromium
* Memrise Community Course (edit access)

---

## 📦 Install

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## 🔐 Login (One-time)

### 1️⃣ Login NaturalReaders

Run the download script once in **headful mode**, login manually, then close browser:

```bash
npm run download
```

This will generate:

```text
downloadAudio.json
```

---

### 2️⃣ Login Memrise

Run upload script once, login manually:

```bash
npm run upload
```

This will generate:

```text
storage.json
```

> ⚠️ These files are **ignored by git**

---

## 📄 words.json Format

```json
[
  {
    "text": "inspect",
    "audio": "src/audio/file/inspect.mp3"
  },
  {
    "text": "vessel",
    "audio": "src/audio/file/vessel.mp3"
  }
]
```

* `text` must **match exactly** the word in Memrise
* `audio` is a local file path

---

## ▶️ Usage

### Download audio

```bash
npx ts-node src/audio/download-audio.ts
```

### Upload audio to Memrise

```bash
npx ts-node src/upload.ts
```

---

## 🧠 How It Works

1. Playwright opens NaturalReaders
2. Inputs text → plays TTS
3. Intercepts `audio/*` network response
4. Saves `.mp3`
5. Opens Memrise edit page
6. Finds matching word row (`td[data-key="1"]`)
7. Uploads audio via hidden file input

---

## 🚨 Notes & Limitations

* Memrise UI may change → selectors may break
* Some words may appear multiple times → first match is used
* Do **not** commit `storage.json`

---

## 🛡️ Legal Notice

This tool is for **personal / educational use only**.
Respect the **Terms of Service** of NaturalReaders and Memrise.

---

## 👤 Author

**Thang Nguyen**

GitHub: [https://github.com/thang2603](https://github.com/thang2603)

---

## ⭐ Future Improvements

* CLI (`npx memrise-audio upload`)
* Retry / resume failed uploads
* Support multiple languages
* Headless mode

---

Happy learning 🚀
