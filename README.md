# Podcast courses

Long technical podcasts turned into self-paced courses. Each course is a single offline HTML file with verified quotes, diagrams, runnable code, labs and check-your-understanding quizzes.

Open `index.html` (or the GitHub Pages site) to browse.

## Courses

| Course | Episode | Transcript |
|---|---|---|
| [Power in the Blood: Kit Langton](happy-path-programming-128-power-in-the-blood-dec-2026.html) | [Happy Path Programming #128, Dec 2026](https://youtube.com/watch?v=BBFHAtO5sQE) | [Cleaned transcript](happy-path-programming-128-transcript-dec-2026.md) |
| [State of AI in 2026: Raschka and Lambert](lex-fridman-490-state-of-ai-jan-2026.html) | [Lex Fridman #490, Jan 2026](https://youtu.be/EV7WhVT270Q) | [Cleaned transcript](lex-fridman-490-transcript-jan-2026.md) |

## Power in the Blood · WebAssembly edition

The episode keeps its existing page name, section links, diagrams, 40 quotes and 50 questions. All ten labs now call functions compiled from Blood. JavaScript manages navigation, diagrams, controls, progress and the connections to WebAssembly. Open the episode HTML directly to study offline. The index and the episode keep their original GitHub Pages locations at the repository root.

| Lesson | What the browser runs | What to look for |
| --- | --- | --- |
| 1 | Effort calculation | An assumed speedup changes the estimate. |
| 2 | Modifier ordering rule | A small rule explains the example. It does not parse the language. |
| 3 | A model of which sources a field borrows | Compare every case with the saved compiler response. |
| 4 | A linear handle transferred to a consumer | Zero and two transfers have saved diagnostics. |
| 5 | One function called with two clock providers | Both entry points are in the same module. The clocks return fixed values. |
| 6 | Code duplication estimate | Counts follow the model assumptions. This is not a binary size measurement. |
| 7 | Nested, flattened and fused transformations | Compare actual output strings. |
| 8 | Task timing model | A separate build test races two tasks with a virtual clock. |
| 9 | A rule for changing a value | Compare the model with the earlier borrowing lesson. |
| 10 | Rounded percentage calculation | A migration exercise compares behavior at boundaries. |

In lesson 3, choose just the title, then inspect the body edit. Of the 16 combinations, this compiler accepted seven, refused six with `live_view` and refused three with `LenderKilled` during lowering. The last three differ from the teaching model. Each row shows the source and response for this specific example. Review any change in those results before updating the course.

### Editing the episode

- Edit `web/reader.html` for lesson text, quizzes and diagrams, `web/app.js` for the connections between controls and Blood, and `web/style.css` for the additional lab styles. The original course styles are inside the template. Edit `index.html` directly for the collection.
- `course.json` pins the compiler, episode filename and expected diagnostics. In `lessons/episode/`, the numbered comments in the source and browser interface identify the sections displayed by each lab. Keep them when reorganizing code. The borrowing and timing packages are separate.
- `lessons/origins/probe.tpl` generates four choices of live fields crossed with four edits. The build checks all 16 cases and the two invalid linear examples. Their output goes into the HTML.
- Blood 0.0.25 passed seven package tests and 31,653 WebAssembly assertions. Browser checks cover all ten labs, 50 questions, saved progress and 55 viewport checks. The build leaves the other course and both transcripts alone.

## Reading the code

All highlighting runs locally. Both the code and the color rules are embedded in the finished page. Blood examples use coral for keywords, blue for types, lilac for functions, mint for strings and amber for numbers. Open **Call Wasm from JavaScript or TypeScript** to see a short browser function and the numeric result of an actual export. Switch languages to inspect the type annotations. Copying returns plain text. The snippets illustrate how to call a compiled module. They need its exports object.

The lightweight lexer and palette live in `web/syntax.js` and `web/syntax.css`. The compiler remains the authority on valid Blood syntax.

## What runs offline

This edition uses **Blood 0.0.25**. Choosing an input or a preset runs precompiled WebAssembly in the browser. Compiler messages come from checks performed during the build. The timing diagrams illustrate a model. The test in `lessons/timing/tests.blood` also runs a real race under the Blood VM with a deterministic clock. No code is uploaded. Quiz progress uses local browser storage where available. External references need a connection.

## Rebuilding on a Mac

Only authors need the build tools. Install the [Blood 0.0.25 release](https://github.com/anomalyco/blood/releases/tag/v0.0.25) for your architecture and put its directory first on PATH. Keep the compiler's supporting directories together. Use Python 3.11 or later, Node.js 20 or later, Clang with wasm32 support and wasm-ld. Homebrew users can install missing build tools with the first command.

```sh
brew install llvm lld node
export PATH="$(brew --prefix llvm)/bin:$(brew --prefix lld)/bin:$PATH"
blood --version
clang --print-targets | grep wasm32
wasm-ld --version
python3 build.py --pages
open happy-path-programming-128-power-in-the-blood-dec-2026.html
```

The reference build ran on Linux x86-64 with Clang and LLD 23. The Mac commands have not been tested on macOS.

## Build and review

1. Run `python3 build.py` from the repository root. The build checks the compiler version, runs `blood check`, `blood test` and `blood lint`, compiles the modules for `wasm32-unknown-unknown` and verifies the expected compiler rejections. Node checks the exports, boundary cases and absence of host imports.
2. Open the new HTML in `dist/`. For layout changes after a full build, `python3 build.py --render-only` reuses verified modules. A source or diagnostic change requires a full build.
3. For a reviewed pin, `python3 build.py --pages` rebuilds and stages `happy-path-programming-128-power-in-the-blood-dec-2026.html`. The repository includes a ready-to-use version of this file. No build command pushes a commit or deploys a website.

To test the staged page offline, run the commands below. Pass an HTML path to the last command to check a different build. Use the CHROMIUM_BIN environment variable to select a preinstalled browser.

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tools/smoke.py
```

## Updating Blood

The read-only GitHub Actions workflow runs daily once installed on the default branch with Actions enabled. A manual run also tests an unchanged pin. It checks the latest upstream release, verifies the Linux archive against the GitHub digest and builds a candidate. It checks the candidate in Chromium and saves review files for seven days. A failed verification requires review. The workflow cannot publish. The daily check may skip intermediate tags if several versions ship on one day.

For manual testing, put the desired Blood release on PATH. Replace X.Y.Z with its version number.

```sh
python3 build.py --candidate X.Y.Z --out candidate
python3 tools/smoke.py candidate/Power-in-the-Blood-X.Y.Z-candidate.html
```

Review the release notes, migration guide, API changes, saved compiler output, explanations and quiz keys. If an intentional rejection changes, examine the new result before changing the expectation. Preserve the previous edition with a Git tag. Update the version and date in `course.json`, refresh the README, rebuild with `--pages` and inspect the page before merging. Runtime notices are under `licenses/`.

## Transcripts and excerpts

The Blood transcript uses YouTube captions and speaker identification. The Lex Fridman course uses the show's transcript. The transcripts include corrections to names and speaker labels. Course quotations link back to episode timestamps. Illustrative pseudocode, assumptions and historical discussion should be read separately from the executable lab results.

## Notice

Unofficial study material, not affiliated with the podcast or its guests. Quotes are short, credited excerpts for commentary and teaching, each linked to the original moment. All rights in the episodes belong to their owners.
