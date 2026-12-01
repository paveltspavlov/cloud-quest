# Cloud Quest

A static, D&D-flavoured learning app for **general cloud theory**, **general AI theory**, **Microsoft AZ-900** (Azure Fundamentals), and **Microsoft AI-901** (Azure AI Fundamentals). It is built to be published on **GitHub Pages**, to run locally, and to work **offline** after the first load.

Progress is stored in the browser (`localStorage`) only. There is no backend, no account, and no analytics.

## Disclaimer

Cloud Quest is an **unofficial study aid**. It is **not affiliated with, endorsed by, or sponsored by Microsoft**. Microsoft, Azure, Microsoft Foundry, Microsoft Entra, and the names of Microsoft exams and services are trademarks of their respective owners.

The questions and explanations are **original practice material**. They are not copied from Microsoft Learn, official practice assessments, or third-party question banks, and they are not a dump of any exam. Always verify important facts on [Microsoft Learn](https://learn.microsoft.com/).

Exam coverage follows the official study guides:

- [AZ-900 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900) — skills measured as of **20 July 2026**
- [AI-901 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901) — skills measured as of **15 April 2026** (AI-901 replaced AI-900)

## Realms and encounter counts

| Realm | Topic | Encounters |
| --- | --- | ---: |
| The Cloud Commons | General cloud theory | 26 |
| The Arcane Grove | General AI theory | 34 |
| The Azure Citadel | AZ-900 | 64 |
| The Foundry of Minds | AI-901 | 57 |
| **Total** |  | **181** |

AI-901 implementation topics (Foundry SDK, agents, Azure Language, Speech and Voice Live, vision and image generation, Content Understanding, Foundry IQ, and voice agents) are kept beginner-friendly. Items that are more technical are marked in the encounter.

### Content update — 1 December 2026

The four realms were checked against the current study guides and Microsoft Learn learning paths, as published on 1 December 2026:

- **AZ-900:** the three "Introduction to Cloud Infrastructure" paths (cloud concepts; architecture and services; management and governance). This adds encounters for the newer Learn units on sustainability, encryption and Azure Key Vault, cost optimisation (reservations, savings plan, Spot), and AI/ML/IoT/edge services, and for containers, Durable Functions, IaC, Service Health, lock types, and policy initiatives. Distractors were rewritten. Learn notes that the TCO calculator has been retired. Learn still covers the Service Trust Portal, although the study guide no longer lists it.
- **AI-901:** "AI concepts for developers and technology professionals" and "Get started with AI apps and agents", including the new Foundry IQ and Foundry voice agents modules. Items now cover the Responses API, deployment types and TPM, publishing agents, the Azure Language SDK and MCP server, Voice Live, GPT-Image and Sora video jobs, Content Understanding analyzers, Foundry IQ knowledge bases, and voice-agent turn detection.
- **General realms:** Responsible AI links now point to the Learn unit, not the Azure Machine Learning docs page. New encounters cover multicloud, sustainability, CNNs, vision transformers, the speech recognition pipeline, RAG chunking and vector search, multi-agent systems, conversation history, and OCR.

Encounter IDs were kept wherever a skill was rewritten, so saved progress still applies. The service worker cache name was bumped to `cloud-quest-v3`, so returning visitors get the new content. `build_data.py` now also prints a soft lint, which is only a warning. It reports answer-position spread and cases where the correct option is much longer than the others.

## How to run it locally

The app is plain HTML, CSS, and JavaScript. You only need a static file server (GitHub Pages, or any local server). Opening `index.html` directly as a `file://` URL may work for basic browsing, but the service worker (offline cache) requires `http://` or `https://`.

From this folder:

```bash
python3 -m http.server 8080
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

Any other static server is fine, for example:

```bash
npx --yes serve -p 8080
```

## Publish on GitHub Pages

The site uses **relative paths** (`./css/...`, `./js/...`, hash routes such as `#/map`), so it can live at the root of a Pages site or at a project-pages subpath such as `https://<user>.github.io/<repo>/`.

1. Put this project in a GitHub repository (the contents of this folder should be the site root, or the `/docs` folder — see below).
2. In the repository on GitHub: **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source:** Deploy from a branch.
   - **Branch:** `main` (or `gh-pages`, if you prefer a dedicated branch).
   - **Folder:** `/ (root)` if this folder is the repository root, or `/docs` if you copy or keep the site in a `docs` folder.
4. Save, wait for the Pages deployment to finish, and open the published URL.

A `.nojekyll` file is included so GitHub’s Jekyll build does not skip any folders.

If the site is served from a project subpath, do not move the files behind an absolute `/` base. Relative links and the service worker already use `./`.

## What you can do in the app

- On a first visit you get a short class picker (you can skip it). Every class is flavour only and walks the same encounters.
- Open the parchment quest map and tap a region to enter that realm, then work through encounters in any order.
- Use **Continue where you left off** to resume.
- After each answer, read the explanation and follow the Microsoft Learn module when one is linked.
- Check XP, levels, badges, and a short journal on the **Journal** page.
- Reset progress from the journal, on this device only.

## Updating the questions

Question text lives in Python sources under `_src/`:

- `_src/encounters_cloud.py`
- `_src/encounters_ai.py`
- `_src/encounters_az900.py`
- `_src/encounters_ai901.py`
- `_src/learn.py` (Microsoft Learn URLs)

Regenerate the committed JavaScript with:

```bash
python3 _src/build_data.py
```

That script validates IDs, answers, and Learn URLs, then writes `js/encounters-*.js` and `js/meta.js`. Those generated files are what GitHub Pages serves; there is no build step at publish time.

## Accessibility and offline use

- Keyboard-accessible controls, visible focus, skip link, and `aria-live` for short status messages.
- Large tap targets for phones.
- `prefers-reduced-motion` is respected.
- Light and dark themes (toggle in the header; the choice is saved locally).
- Fonts are self-hosted (Cinzel and Atkinson Hyperlegible, SIL Open Font License — see `fonts/`).
- After one visit over HTTPS or localhost, a service worker caches the app shell so later visits still work offline. Microsoft Learn links still need a network connection.

## Licence and trademarks

The original code and practice questions in this repository may be used and adapted for teaching and personal study. Fonts remain under their SIL Open Font License files in `fonts/`. Microsoft trademarks remain Microsoft’s. Do not present this app as official Microsoft material.
