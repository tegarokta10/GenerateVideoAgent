<p align="center">
  <img src="docs/banner-en.jpg" alt="GenerateVideoAgent: type the idea, get the video" width="100%">
</p>

<p align="center">
  <b>Turn an idea into a 1080x1920 vertical video by chatting with your AI agent. You talk, it writes the code.</b>
</p>

<p align="center">
  <a href="https://github.com/tegarokta10/GenerateVideoAgent"><img src="https://img.shields.io/badge/Like%20it%3F-Star%20this%20repo-FFC928?logo=github&logoColor=white&labelColor=17130A" alt="Star this repo on GitHub"></a>
  <a href="#license"><img src="https://img.shields.io/badge/Code-MIT-17130A" alt="Code license: MIT"></a>
  <a href="https://www.remotion.dev"><img src="https://img.shields.io/badge/Built%20with-Remotion-0B84F3" alt="Built with Remotion"></a>
  <a href="https://www.instagram.com/tegar.ov"><img src="https://img.shields.io/badge/Instagram-%40tegar.ov-E4405F" alt="Instagram @tegar.ov"></a>
</p>

<p align="center">
  <b>English</b> · <a href="README.id.md">🇮🇩 Bahasa Indonesia</a>
</p>

<p align="center">
  <a href="#examples">Examples</a> ·
  <a href="#start-in-3-steps">Start</a> ·
  <a href="#what-can-you-make">What you can make</a> ·
  <a href="#your-year-of-running-as-a-video">Running recap</a> ·
  <a href="#full-guide">Full guide</a>
</p>

## Examples

Every video below was made with the workflow in this repo. These are short, silent previews. The full versions are on Instagram at [@tegar.ov](https://www.instagram.com/tegar.ov).

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/contoh-video/bullet-pooling.gif" alt="Preview of the Bullet Pooling video" width="100%"><br>
      <b>Bullet Pooling</b><br>
      <sub>Game dev explainer, pixel style</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/contoh-video/gta-tidak-pernah-rilis.gif" alt="Preview of the What If GTA Never Existed video" width="100%"><br>
      <b>What If GTA Never Existed</b><br>
      <sub>Story and facts with a chibi host</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/contoh-video/rapat-gta-7.gif" alt="Preview of the GTA 7 emergency meeting video" width="100%"><br>
      <b>Emergency Meeting: Is GTA 7 Real?</b><br>
      <sub>3D cartoon comedy</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="docs/contoh-video/cute-gangsta.gif" alt="Preview of the Cute × Gangsta video" width="100%"><br>
      <b>Cute × Gangsta</b><br>
      <sub>Lyric video, kinetic typography</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/contoh-video/recap-lari.gif" alt="Preview of the 2026 running recap video" width="100%"><br>
      <b>My Runs in 2026</b><br>
      <sub>Recap from Strava data, <a href="#your-year-of-running-as-a-video">make yours</a></sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/contoh-video/the-end-of-the-world.gif" alt="Preview of The End of the World video" width="100%"><br>
      <b>The End of the World</b><br>
      <sub>A song retold through cards</sub>
    </td>
  </tr>
</table>

Curious how they were made? The scripts, styles, scene plans, and code for most of them are in [`proyek/`](proyek/) and [`remotion/src/videos/`](remotion/src/videos/). Finished videos, music, voices, and song lyrics are not included.

## Start in 3 steps

1. **Download** this repo: click the green **Code** button, choose **Download ZIP**, and extract it.
2. **Open the folder** in your AI agent (Claude Code, Codex, Antigravity, or similar) and ask it to set things up:

   ```text
   Set up all the tools and skills this repo needs. Reply to me in English.
   ```

3. **Tell it your idea:**

   ```text
   Start a new video about why coffee keeps you awake.
   Write the script and captions in English.
   ```

The agent takes you from script to finished video and stops for your approval at each stage. First time? Follow the [beginner tutorial](#beginner-tutorial).

> **About the language:** this project was born in Indonesia, so its skills and tutorials are written in Indonesian. Your agent can read them and answer in your language. Just ask, as in the messages above.

## What can you make?

| Video | Just tell your agent |
|---|---|
| 🎓 **Explainer** with voice-over and word-by-word captions | *"Start a new video about ..."* |
| 🎬 **3D cartoon comedy** with chibi characters | *"Make a 3D cartoon video about ..."* |
| 🎵 **Lyric video** that turns a song into a story | *"Make a storytelling lyric video for this song"* |
| 🏃 **Running recap** of your year on Strava | *"Make my running recap"* |
| 💐 **Cartoon couple picture** styled like an Instagram post | *"Follow [docs/TUTORIAL-FOTO-PASANGAN.md](docs/TUTORIAL-FOTO-PASANGAN.md)"* |

**Why use this template?**

- **Your own style.** Colors, fonts, and characters live in one file you can reuse. Start from one of [6 ready-made styles](#pick-a-style).
- **You make the calls.** You approve the script and the scene plan before the video gets built.
- **Easy on tokens.** Rendering runs on your computer, so the agent doesn't burn tokens waiting for it.
- **Open.** Read, change, and learn from the code, the skills, and the example projects.

> ⭐ **Find this useful?** Star the repo at the top right of this page. It helps other creators find it.

<a name="recap-lari-pakai-data-kamu-sendiri"></a>

## Your year of running as a video

<img src="docs/contoh-video/recap-lari.gif" alt="Preview of @tegar.ov's running recap video" width="240" align="right">

🇮🇩 *Datang dari Instagram? [Baca versi Bahasa Indonesia](README.id.md#recap-lari-pakai-data-kamu-sendiri).*

Turn a year of routes into a vertical video of about 18 seconds, without coding. 🏃

1. **Download this repo** and open it in your AI agent.
2. **Have your Strava account ready.** You request your data for free at strava.com, and it arrives by email (this can take a few hours).
3. **Send this one message** and follow along:

   ```text
   Read docs/TUTORIAL-RECAP-LARI.md, then help me from getting this
   year's Strava data to the finished video.
   Guide me one step at a time, in English.
   ```

👉 **[Full tutorial](docs/TUTORIAL-RECAP-LARI.md)** (in Indonesian): on a laptop, from your phone with the laptop on, or phone only (experimental).

No data yet? Say *"Try the recap-lari template with the sample data"*.

> Don't upload your Strava data to GitHub. It contains the locations of your runs.

---

# Full guide

1. [Beginner tutorial](#beginner-tutorial)
2. [Pick a style](#pick-a-style)
3. [The 7 steps](#the-7-steps)
4. [Motion that explains](#motion-that-explains)
5. [Render it yourself](#render-it-yourself)
6. [Common problems](#common-problems)
7. [License](#license)

## Beginner tutorial

You don't need to type terminal commands. Your AI agent sets everything up, and you tell it what you want in plain words.

**1. Get the project.** Download the ZIP as shown above, or ask your agent:

> Clone https://github.com/tegarokta10/GenerateVideoAgent.git into this folder, then open it.

**2. Open the folder in your agent.** Choose **Open Folder** and pick `GenerateVideoAgent`. The agent reads its rules from `AGENTS.md` (Claude Code through `CLAUDE.md`, Antigravity through `GEMINI.md`).

**3. Ask for setup.** The agent checks Node.js, Git, Python, and FFmpeg, installs faster-whisper and Remotion, and syncs the skills. If it asks to run a command, read it and approve.

**4. Give it a script and a style.** Paste your own script, or give it a topic and let it write one. Then choose your colors, fonts, characters, and motion, for example: *"Use the marker-paper style, but make the main color green"*.

**5. Record your voice.** Save it as `proyek/<category>/<name>/vo.mp3`. The agent transcribes it so the captions match each word. Transcription assumes Indonesian unless you say otherwise, so tell the agent which language you recorded in.

**6. Render.** Run it yourself (recommended, saves tokens) or allow the agent to do it. Your video ends up in `proyek/<category>/<name>/out/<name>.mp4`.

<details>
<summary>Install the tools by hand (optional)</summary>

Windows (PowerShell):

```
winget install OpenJS.NodeJS.LTS Git.Git Python.Python.3.12 Gyan.FFmpeg
pip install faster-whisper
cd remotion
npm install
```

Mac (Terminal): `brew install node git python ffmpeg`, then `pip3 install faster-whisper` and `cd remotion && npm install`.

Check with `node -v`, `git --version`, `python --version`, and `ffmpeg -version`. Close and reopen the terminal after installing.

</details>

**Free music and sound effects.** Your agent can search [Openverse](https://openverse.org) for openly licensed audio, with no account needed. Most of it is CC BY, which means you **must give credit**. The agent keeps the credits in `proyek/<category>/<name>/kredit-audio.md`, ready to paste into your video description.

## Pick a style

| Style | Look | Good for |
|---|---|---|
| [blueprint](gaya/blueprint.md) | White technical drawing on blue paper | How things work, machines, processes |
| [dark-keynote](gaya/dark-keynote.md) | Dark stage, one accent color | Software, apps, launches |
| [marker-paper](gaya/marker-paper.md) | Bold marker on white paper | Step-by-step explanations |
| [chalkboard](gaya/chalkboard.md) | Chalk on a green board | Lessons, quick tips |
| [neon-tubes](gaya/neon-tubes.md) | Neon signs at night | Entertainment, food, promos |
| [kata-jadi-wajah](gaya/kata-jadi-wajah.md) | Thousands of sentences forming a portrait | Music videos, apologies, thank-yous |

There are three more looks to start from: **3D cartoon** (`proyek/cerita-suka-suka/rapat-gta-7/`), **story cards for songs** (`proyek/musik-lirik/doom-end-of-the-world/`), and **pixel RPG** (`proyek/naratif-edukatif/bullet-pooling/`).

## The 7 steps

| # | Step | The agent | You |
|---|---|---|---|
| 1 | Script | Writes it from your topic | Give the topic, approve |
| 2 | My style | Prepares `karakteristik.md` | Choose colors, fonts, characters, motion |
| 3 | Script review | Checks length and claims | Approve the fixes |
| 4 | Voice | Transcribes with Whisper | Record the voice-over, correct misheard names |
| 5 | Production | Plans scenes, writes the Remotion code | Approve the plan |
| 6 | Review and render | Fixes what you point out | **Watch in Studio and render** |
| 7 | Wrap-up | Says congratulations | Keep `karakteristik.md` for next time |

Each video's working files live in `proyek/<category>/<name>/`. The `contoh/` folder holds examples only, so leave it as is.

## Motion that explains

The [motion-graphics](skills/motion-graphics/SKILL.md) skill helps the agent create movement that explains the narration instead of text that only fades in and out. It is used automatically during production.

Try asking for:

- *"Use one camera move that follows the whole process in scene 2"*
- *"Show the difference between the old way and the new way"*
- *"Show the command being typed in a terminal"*
- *"Seconds 8 to 14 feel stiff. Fix them with the motion-graphics skill"*

## Render it yourself

From the `remotion/` folder:

```
npm run siapkan -- <name>    # copy voice, assets, and audio into Studio
npm run studio               # preview in your browser
npm run render -- <name>     # output: proyek/<category>/<name>/out/<name>.mp4
```

`<name>` is the video's name in lowercase with hyphens, such as `save-energy`. Rendering can take several minutes.

## Common problems

1. **`node`, `ffmpeg`, or `git` is not recognized:** ask the agent to *"check and install the missing tools"*, then reopen the terminal.
2. **`pip` is not recognized:** use `python -m pip install faster-whisper` (Mac: `python3 -m pip ...`).
3. **`npm install` fails:** make sure you have Node.js 20 or newer and are in the `remotion` folder.
4. **Whisper mishears a name:** correct the word in `vo-transkrip.json` and leave the timings alone.
5. **Captions get cut off:** check the Y limit in `karakteristik.md` (1500 by default) and keep captions to 2 lines.
6. **Audio is distorted or too loud:** lower `volume` on `<Audio>`, for example `volume={0.8}`.
7. **Studio doesn't open:** open the address shown in the terminal, usually http://localhost:3000.

## License

The code in this repo is MIT. **Remotion** is free for individuals and small teams, while larger companies need a [Remotion license](https://www.remotion.dev/license).

Some parts come from other people's work:

- Five styles in `gaya/` are adapted from [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) by Lemomo (LemoLab), **CC BY-NC 4.0 (non-commercial)**. They were shortened and translated. `gaya/kata-jadi-wajah.md` is original (MIT). Details are in `gaya/README.md`.
- `skills/cartoon-3d-short/` is by Mr omi, MIT (see the `LICENSE` in that folder).
- `skills/motion-graphics/` is adapted from [remotion-motion-graphics-skill](https://github.com/Liamrjohnston/remotion-motion-graphics-skill) by Promptible (Liam Johnston), MIT. It was shortened, translated, and adjusted to this repo's rules, without the original logo and sample videos.
- `skills/image-prompt-reverse/` comes from [image-prompt-reverse](https://github.com/LunarXuan/image-prompt-reverse), **GPL-3.0**.

## Contributing

Have an idea, found a problem, or made a new style? Open an [issue](https://github.com/tegarokta10/GenerateVideoAgent/issues) or send a pull request, in English or Indonesian. Made a video with this? Tag [@tegar.ov](https://www.instagram.com/tegar.ov), I'd love to see it.

<p align="center">
  Made by <a href="https://github.com/tegarokta10">Tegar</a> in Indonesia 🇮🇩<br>
  <b>If this repo helped you, please give it a ⭐. Thank you!</b>
</p>
