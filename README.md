<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/kvasir_banner_dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/kvasir_banner_light.png">
    <img src="docs/assets/kvasir_banner_light.png" alt="Kvasir" width="640">
  </picture>
</p>

<p align="center"><strong>A personal learning system.</strong></p>

<p align="center">
  <a href="#how-it-works">How it works</a> ·
  <a href="#status">Status</a> ·
  <a href="#build-and-run">Build and run</a> ·
  <a href="docs/development.md">Documentation</a> ·
  <a href="docs/kvasir/LINEAGE.md">Lineage</a>
</p>

Kvasir teaches hard material step by step, keeps what was taught in a knowledge graph, and brings it back for review until it stays. It is a desktop app (Next.js in Electron). A mobile companion is planned.

Kvasir uses AI agents to plan and teach lessons from your current understanding to your goal. Your answers, confidence and thinking decide what comes next. Teaching builds understanding one reasoning step at a time. Practice makes it usable. Review keeps it. The knowledge graph carries it across sessions.

## How it works

1. **Measure.** Before teaching, the agent finds where your understanding ends on each part the lesson depends on.
2. **Plan.** It builds a dependency map from that starting point to your goal. You can see the plan, and it adapts as the lesson goes.
3. **Teach.** Each step builds on something you already understand. You predict, get an explanation, and check your understanding. Confusions are repaired before anything is built on them.
4. **Practice.** Separate sessions pose varied problems that need the right knowledge to come to mind unprompted. Problems and hints adapt to your reasoning.
5. **Review.** Every idea you were taught becomes a review card. A spaced review schedule (FSRS) brings each one back just before you would forget it.

**Think out loud.** The thinking fields take your reasoning, doubts and reactions in your own words, by typing or dictation. They give the agent a detailed picture of how you think.

The agent can also research questions in the background, draw visual explanations and build interactive demonstrations.

## Knowledge that carries forward

What you are taught is stored as propositions and reasoning chains: individual claims and the premises that lead to them. The graph shows this structure, with links back to the sessions it came from. You can also import notes.

Later teaching sessions read the graph to build on what you know. Practice sessions draw their material from it. The graph stores ideas and their connections. Your learner state (reviews and schedules) lives apart from it, so the graph stays objective.

![The knowledge graph with the retention overlay on](docs/assets/knowledge-graph.png)

## Features

**Spaced review.** The Review page shows today's cards, at most 20 new and 200 in total per day. Read the question, think, reveal the answer with Space, and rate your recall from 1 to 4. Questions are written ahead by a model: a cue for new cards, an applied scenario for cards you already know. The graph can show a retention overlay, the sidebar shows how many cards are due, and any session can be left out of review.

![The Review page with a card revealed](docs/assets/review.png)

**Regulation grounding.** Import an EU regulation from EUR-Lex, or a PDF or Markdown document, and every proposition taught from it cites the exact article or paragraph with a verbatim quote. A citation chip opens the source with the quote highlighted. When a newer version of a document changes or removes the cited text, the proposition is marked "Outdated". Tested on DORA, PSD2 and the EBA guidelines.

**Voice sessions and drive mode.** A voice session runs with no need to look at the screen. Start one from the Voice door in the sidebar, then say what you want to learn. The tutor follows a Socratic voice contract: one question at a time, hints before answers, no formulas read aloud and no multiple choice. You can talk over it to cut it off, and it waits for you to finish. The drive screen has one big Pause button (Space and the media key work too). The Mac stays awake while the display sleeps. "Review by voice" on the Review page reads your due cards aloud and takes spoken ratings. Speech uses Deepgram, with a choice of six voices.

![The drive screen before a voice session starts](docs/assets/drive-mode.png)

**Look and feel.** Dark, Light or System mode, four themes (Kvasir, Sepia, Forest and E-ink) and a custom highlight colour.

![The four themes: Kvasir dark, Sepia light, Forest dark and E-ink light](docs/assets/themes.png)

**Your data, your way.**
- Store data in plain files or in one SQLite database, and move between the two (`docs/sqlite.md`).
- Encrypt the data folder with a key kept in the macOS keychain, plus a recovery key (`docs/encryption.md`).
- Export the graph as an Obsidian vault or an Anki deck (`docs/exports.md`).
- Let Claude Desktop read your graph through a read-only MCP server (`docs/mcp.md`).

## Status

| Phase | Status |
|---|---|
| P0 Bootstrap and rename | Done, `v0.0.1` |
| P1 Retention and the learner layer | Built; its gate waits for two weeks of real use |
| P2 Regulation grounding | Done, `v0.2.0` |
| P3 Voice tutor and drive mode | All tasks merged; the gate waits for live voice runs |
| P4 Mobile companion | Not started |
| P5 Team sharing and training evidence | Not started |
| P6 Platform hardening | In progress: SQLite, encryption, MCP server, exports and the eval harness are done |
| P7 Look and feel | Done, `v0.7.0` |

The latest release is [`v0.7.0`](https://github.com/Bharambe-NL/kvasir/releases/tag/v0.7.0). Releases are notes only for now: installers wait for Apple signing. The full plan is in [`docs/kvasir/ROADMAP.md`](docs/kvasir/ROADMAP.md).

## Build and run

Kvasir has no published download yet. Build it from source with Node.js:

```bash
npm ci
npm run desktop:dev   # Next.js dev server plus the Electron shell
```

Add your provider API key and choose your models, then start a session with what you want to understand. Kvasir supports 30+ provider options, including OpenAI, Anthropic, Google, DeepSeek and OpenRouter. Speech and web search are optional and use separate service keys.

**Speech:** create a [Deepgram API key](https://console.deepgram.com/) with the **Member role or higher** ([required for token minting](https://developers.deepgram.com/reference/auth/tokens/grant)) and add it under **Settings → Providers → Speech**. The same key serves dictation and voice sessions. Choose the dictation language and the voice below the key. **Multilingual** recognises languages automatically, including mixed-language speech. A `403 Insufficient permissions` error during token minting usually means the key role is too low.

## Your keys, your data

- **Your keys and models.** You pay your providers directly for usage. A live cost meter shows model costs.
- **Local storage.** Chats, the graph, reviews, settings and API keys stay on your machine, in `~/Library/Application Support/Kvasir` on macOS. Learning records are plain files you can inspect, unless you choose SQLite or encryption.
- **External services.** Models run through the providers you configure. Each model request sends the context the task needs. Web research and speech also contact external services, so local storage still involves online processing.
- **Inspectable behaviour.** System prompts are visible and editable in the app.

## Development

```bash
npm ci
npm run dev        # http://localhost:3000
npm test           # deterministic, no LLM, no network
npm run eval       # live teaching evals with real models (costs money)
```

See the [development guide](docs/development.md), the [architecture](docs/architecture.md), [voice](docs/voice.md), [evals](docs/evals.md) and the [Kvasir build docs](docs/kvasir/). Bugs and tasks are tracked in [GitHub Issues](https://github.com/Bharambe-NL/kvasir/issues).

## Based on LearnHarness

Kvasir is a modified version of [LearnHarness](https://github.com/amosblomqvist/learnharness) by Amos Blomqvist. It began as a clean import of upstream commit `dc4c398` (version 0.4.0) with fresh history, and it does not track upstream. Upstream copyright notices are kept. [`docs/kvasir/LINEAGE.md`](docs/kvasir/LINEAGE.md) records the origin, the licence obligations and every fix ported by hand.

## Licence

[AGPL-3.0-only](LICENSE), the same licence as the upstream project.
