# Contributing to Physics Atlas

Start with one focused change. For a physics correction, include the assumptions, units, a source and a worked value that would have exposed the problem. For a UI change, describe how to reproduce the issue on a phone and a desktop.

## Check a change

Use Node.js 24 or newer. Run the commands at the repository root.

```sh
npm ci
npm test
npm run build
npx playwright install chromium
npm run test:figures
npm run test:browser
npm run test:offline
npm run test:accessibility
```

The browser test opens its own preview server and uses an isolated browser profile. It exercises navigation, lesson feedback, note persistence, audio, backup and restore, bookmark removal, search, 3D controls, project examples, responsive pages and all lab readouts. To check a deployment, use `ATLAS_URL=https://dmoliveira.github.io/physics-atlas/ npm run test:browser`.

The [accessibility test](tests/accessibility.js) uses axe-core with a fresh browser at 360 and 1366 pixels. It covers 46 representative screens. Also check keyboard order, focus visibility, explanations for graphics and 200% zoom by hand. Automatic scans can miss problems with comprehension and interaction.

## Where to edit

| Area | Files | Review notes |
| --- | --- | --- |
| Lessons and project briefs | [course.js](src/course.js), [content](src/content) | Keep existing slugs and numeric IDs stable. Use the year lists for study order and the path’s film ID for artwork and media. Bookmarks and backups depend on the original IDs. |
| Prerequisites and reading | [connections](src/content/connections.js), [reading list](src/content/reading.js) | Pair a lesson with a later application. Check that both links work and the prerequisite comes first in study order. Add a direct reference for the physical model. |
| Generated problems | [course.js](src/course.js), [tests](tests/course.test.js) | A and B range from 2 to 9. X is B/10. Check every combination for physical meaning, unit conversions and rounding. Add an independently calculated answer. |
| Lesson guides | [study/guides](src/study/guides), [model](src/study/model.js), [checks](tests/guides.test.js) | Match each path ID and lesson slug. Label variables in question order. Give a derivation, a second application with three steps, three distinct choices and feedback. Check the zero case and both ends of the graph. |
| Applications | [study/applications](src/study/applications), [checks](tests/applications.test.js) | Use one self-contained question, an output unit, a calculated answer, a hint and a worked solution per slug. Check the result, rounding and zero case. |
| Worked projects | [models](src/solutions/models), [studies](src/solutions/studies.js), [checks](tests/solutions.test.js) | Match the project ID and a related lesson. Return ordered numeric data, a summary and a starting point for each setting. |
| Lesson diagrams | [figures](src/figures), [layout check](tests/figures.js) | Return SVG shapes and an explanatory caption for every setting. The arguments are the two labelled inputs, in question order, and the computed answer. A single input leaves the second slot undefined. Use the course coordinate system of 600 × 280. |
| Experiments | [labs.js](src/labs.js), [experiments](src/experiments), [draw.js](src/draw.js), [player.js](src/player.js) | State idealisations and coordinate conventions. Keep sliders labelled and support keyboard input. Inspect both limits and a midpoint. |
| Project code | [starters](src/starters), [tutorial.js](src/tutorial.js) | Use a named default function of one numeric argument. Keep it dependency-free. Add a reference case for its result. |
| Handbook | [units](src/study/units.js), [constants](src/study/constants.js) | Cite the source for each new physical constant. Keep exact, rounded and measured values distinct. Define a zero and a scale relative to the first unit, then add a known conversion and reverse test. |
| Study records | [progress.js](src/progress.js) | Preserve old exports, validate imports and use plain text for learner notes. Avoid collecting personal information. |
| Navigation and visuals | [main.js](src/main.js), [style.css](src/style.css) | Test relative links under a Pages subdirectory, keyboard focus, reduced motion and long headings. |

For deeper reading, consult the [course references](https://dmoliveira.github.io/physics-atlas/#/resources). Write original explanations, figures and questions. Use names, diagrams and units consistently between text and simulation.

### Feedback on calculations

Write one [starting hint](src/study/hints.js) per lesson that remains true across every generated problem. A student can read the hint without opening the working. For a specific misconception, add a candidate result and a suggested check to [feedback.js](src/study/feedback.js). Match the number without assuming you know the student's reasoning. Grading takes priority because a flawed method can give the correct answer for some inputs. [Tests](tests/feedback.test.js) exercise all 12,288 input pairs with three significant figures. Existing three-decimal-place submissions remain valid.

Keep the [numerical references](tests/answers.test.js) independent from the lesson solver and the graphical model. When editing a question, check the printed units, any fixed constants and both endpoints. All 64 input pairs must agree for every topic.

## Programming exercises

Each [exercise](src/debug/problems.js) specifies two named inputs with five ordered values each, one broken expression, one repair and a reference calculation. Add an independent nonzero benchmark to the [model tests](tests/debug.test.js). Include examples where an incorrect rule passes by coincidence. The plot sweeps the first input continuously with the second held fixed, so pick a continuous quantity for the first axis. The 25 test pairs determine completion.

The [interpreter](src/debug/math.js) parses one arithmetic expression with Acorn, then builds a calculation from a small set of permitted syntax nodes. Keep input and output numeric. Reject other syntax, calls and properties. Keep drafts in form values or text nodes. Generate downloadable programs from the approved nodes and trusted problem metadata. The [runner](src/debug/runner.js) exports the same test inputs and tolerance used in the browser.

Run `node --test tests/debug.test.js` for the numerical and downloadable code checks. The [browser tour](tests/debug.js) exercises every repair and checks failed attempts, undo, keyboard operation, history and exports. Run `npm run test:offline` after building to check the on-demand editor with the network disconnected.

## Worked project models

The [player](src/solutions/player.js) loads the program and its source when a learner opens **Worked solution**. Each model exports a standalone default function with one numeric input. Keep the explanation, prediction and settings in [studies.js](src/solutions/studies.js). Give learners a calculation they can reproduce and a further test to try.

The function returns `columns`, `rows`, `start` and `summary`. Use an increasing first column for the horizontal axis. The second column is plotted by default. The optional `reference` index identifies a comparison in the same units. A missing measurement can be `null`, for example when total internal reflection leaves no transmitted angle. Put units in the column names and keep values numeric. The [exporter](src/solutions/export.js) writes each result to CSV and adds the selected call to the source file.

Use `node --test tests/solutions.test.js`. Check one physical invariant independently and run each setting. The [browser tour](tests/projects.js) exercises the plots, keyboard controls, download links and shared settings. If the model uses random sampling, choose a fixed seed so a student can reproduce the table.

## Check diagrams

Run `npm run test:figures -- 19` to check only the imaging path or omit the ID for all 12,288 settings. Chromium measures the labels in the course font. Inspect the geometry and physics by eye as well. If you change a diagram on the front page of the repository, run `node scripts/figures.js` to refresh the three README examples.

The circular-pupil diagrams use the [Fraunhofer intensity profile](https://www.sjsu.edu/faculty/beyersdorf/Archive/Phys158F06/12-5%20Fraunhofer%20Diffraction.pdf#page=15) with the first-order Bessel function evaluated by quadrature using [NIST DLMF 10.9.2](https://dlmf.nist.gov/10.9.E2). The Airy disk image compresses brightness to reveal the faint rings. Its caption describes the scale.

## Practice and print editions

The [practice generator](src/study/sets.js) uses topic, question type, length, a set number and an edition to reproduce a quiz. Year and whole-course links with `edition=2` draw from all 24 paths. Unversioned links use the original 20. Individual paths have stable sets of eight lessons. Order, answer choices and input pairs must stay stable across browsers. Existing saves refer to question indices. A change to the selection method requires an edition and backup migration.

Application sets use the authored question for each selected lesson. Keep those answers and their progress separate from generated problems. The lesson, set and worksheet all use the same [application record](src/study/application.js). Check the displayed unit and the answer key when a problem changes. A correct answer is recorded once per lesson even if it appears in several sets.

[Workbook editions](src/study/books.js) use the same code and the original permanent path IDs. Each set of eight becomes two printed question pages. The third page compares two lab settings and points to a programming project.

After editing the source questions, diagrams, lab targets or starter functions, use `npm run books` with Playwright Chromium installed. Inspect the affected A4 pages in [the workbook directory](public/workbooks) before committing them. The [renderer](scripts/workbooks.js) checks the diagrams, lab targets, text bounds and page count. Use `npm test` to check that student and teacher files link to the expected material and keep the lab solutions separate. For a fork, change the public URL in the renderer and link test before regenerating the PDFs.

## Rebuild media only when needed

Runtime audio and video are checked in. The ordinary build needs no media generation tools.

### Demonstrations

Install FFmpeg with libx264 and Chromium through Playwright. Run `npm run videos -- 9` to render the orbit guide or `npm run videos` for the full set. Each recording uses three six-second sequences from the lab definitions. Use space-separated lab IDs for a subset. Run `node scripts/posters.js` for fresh WebP previews, or pass one or more lab IDs to refresh a subset. Check captions, units, parameter values and the matching text transcript. Run `python3 scripts/check-media.py` to decode the media collection and check durations.

### Spoken introductions

Use Python 3.12, uv, GitHub CLI and FFmpeg with libmp3lame. The following downloads the open [Kokoro ONNX model files](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) to an ignored directory.

```sh
mkdir -p .work
uv venv --python 3.12 .work/voice
uv pip install --python .work/voice/bin/python kokoro-onnx==0.6.1
gh release download model-files-v1.0 --repo thewh1teagle/kokoro-onnx \
  --pattern kokoro-v1.0.int8.onnx --pattern voices-v1.0.bin --dir .work
.work/voice/bin/python scripts/narrate.py units
```

Pass one or more lesson slugs, use `--missing` for new lessons, or omit the arguments to render every introduction. Listen for mispronounced units or symbols. Keep the introductory paragraph as the text equivalent. Avoid committing model weights, logs, browser profiles or study backups.

### Narrated films and captions

The [story collections](src/film) supply both the spoken text and the site transcript. Films 1–20 follow the first 20 path IDs. Films 21–24 each follow one capstone. Films 25–28 cover paths 21–24. Use `p.film` for the film link and image filename. Each path film alternates between two labs. Each film has a question, five experiments and a calculation with a matching curve. Keep the five sets of inputs on the control grids.

Write [two prediction questions](src/film/prompts.js) for each film. They appear before the third and sixth scenes, with progress stored under the film ID and zero-based scene number. Use distinct plausible alternatives, explain the physics, and supply all numbers needed for a student using just the transcript. The browser suite checks every option group and the media suite checks pausing and resuming on a real chapter boundary.

Use the same Kokoro environment as above. For one film, run the following from the repository root.

```sh
.work/voice/bin/python scripts/film-voice.py 1
npm run films -- --proofs 1
npm run films -- 1
python3 scripts/check-media.py
npm run build
npx playwright install chromium webkit
npm run test:media
```

Check the seven PNG proofs in `.work/films/` before encoding. The speech script caches takes locally, sets WebVTT cues and emits frame offsets. Keep the matching [timings](src/film/times) and [media](public/films) together. Omit film numbers to render the whole course. Use an FFmpeg build with H.264 and AAC. The media test uses browsers with those codecs. It checks playback, captions, resuming and links to the live model. With `ATLAS_URL` it samples nine films on each engine to limit network use.

### Capstones

Each [model](src/capstones/models) exports a standalone function of three numbers. Students download that exact source with a short driver. Keep imports, DOM access and randomness out of the model. Return named columns, samples, goal metrics and pass flags in the order used by the [catalogue](src/capstones/catalog.js). The [canvas renderer](src/capstones/draw.js) serves both the simulator and the walkthrough. Check the first and last sample, the illustrated reference design, the full control grid and the CSV. Document approximations and point readers to original sources.

[Progress](src/capstones/records.js) keeps at most 12 distinct trials, three milestones and private text. Keep links limited to the current input values. If a control changes, consider previously shared URLs and exported records. The [browser tour](tests/capstones.js) exercises each film deep link, task, file format and backup.

### Experiments and private data

The [lab challenges](src/experiments/challenges.js) fix one control and check the displayed outcome. Provide a reachable reference solution, a hint and a different default setup. Preserve input order and stored units. [Setup links](src/experiments/settings.js) accept only validated control values. Keep notes, saved runs and other student data out of these links.

## Workshop comparisons

Each [workshop](src/workshops/catalog.js) contains four lab IDs, one question and extension per lab, an original pair and one highlighted reading. Change exactly one physical control between the original setups. Anchor questions to their stated inputs so students can run other trials without changing the answer. The [player](src/workshops/player.js) uses the existing lab renderer and calculations. Camera angles affect both drawings and never enter the table.

Check both values against a separate calculation in the [reference tests](tests/workshops.test.js). Preserve lab IDs used in links and progress exports. The [partner activity](src/workshops/community.js) builds a template from public prompts. Never insert private notes, scores or backup data into it.

## Offline editions

Use `npm run build` followed by `npm run preview` for the real [offline manager](src/offline). The development server deliberately skips registration. The [inventory builder](scripts/offline.js) groups every output file, checks the allowlist and records byte sizes and SHA-256 digests. Keep paths relative to the deployed base URL. After changing the app mark, regenerate the PNG icons with `node scripts/app-icons.js`.

The initial visit registers no worker. The first successful download installs a module worker scoped to the current Pages subdirectory. The downloader verifies all files in a temporary cache, then replaces that group's pointer. A cancelled or inconsistent download leaves the earlier copy available. Each scope uses a distinct storage prefix. Never clear unrelated caches or local progress when removing an edition.

The [offline tour](tests/offline.js) serves a subdirectory and supplies an inconsistent release before cutting network access. It checks script chunks, data transfer, byte ranges, PDF and caption files, and removal. Use `ATLAS_PLAY=1 npm run test:offline` with Chromium and WebKit to exercise actual MP4 playback in both engines. Use `ATLAS_URL=https://dmoliveira.github.io/physics-atlas/ npm run test:offline` to check just the deployed core in a disposable profile.

## Publishing

The [Pages workflow](.github/workflows/pages.yml) tests pull requests. A passing push to `main` uploads only `dist/` and deploys it through GitHub Pages. For a fork, enable GitHub Actions as the Pages source and update the repository, site and support links before publishing.

## Community

Use [Q&A](https://github.com/dmoliveira/physics-atlas/discussions/categories/q-a) for questions and [Show and tell](https://github.com/dmoliveira/physics-atlas/discussions/categories/show-and-tell) for experiments. Explain your assumptions, credit collaborators, and offer a reproducible check when disagreeing. Keep private notes and personal data out of public posts.
