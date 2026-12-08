# E-logistics Cold Chain — MSF

An academic group project for the E-logistics course (Group 7). This repository presents a **design proposal and interactive financial simulation** for a fictional Vietnamese frozen-shrimp exporter, Mekong Shrimp Foods (MSF), serving the US market.

**Live demo:** https://haha03092006.github.io/FINAL-ASSIGNMENT---Group-7/

**Publication status:** The first web release preserves the research text, calculator and data dictionary; diagrams are lightweight web redraws. Original binary figures, Excel and full technical source files are available in the separately packaged source and should be uploaded to complete the repository.

## Scope

- WMS / OMS / CRM, ocean transport, cold-chain monitoring and digital export documents.
- Proposed integration architecture and OpenAPI 3.0.3 contract (eight paths), BPMN 2.0 collaboration model, sample telemetry event and data dictionary.
- Incremental cash-flow simulation with three scenarios, annual cash flow, NPV, ROI and payback; Original workbook in the full source package; model inputs included on the web.
- Illustrative logistics emissions model, risk register, KPI targets and rollout plan in the Vietnamese research appendix.

The website is a static front-end (HTML, CSS, JavaScript ES modules). Odoo, Cargoo, Tive, FastAPI, PostgreSQL and Power BI are **proposed integration components**, not deployed services. All operational and financial assumptions are synthetic teaching inputs. The proposed API endpoints use reserved `.example` domains. No real shipment or customer data is included. No production system or physical pilot has been implemented or validated.

## Run locally

From the repository root (Python 3):

```sh
python -m http.server 8000
```

Open `http://localhost:8000/`. Serve over HTTP rather than double-clicking the HTML because the simulation fetches a local JSON file.

Run the dependency-free calculation tests with Node.js:

```sh
node tests/model.test.mjs
```

Tests compare all three scenario calculations against the original financial model.

## Publish with GitHub Pages

1. Create a public repository named `FINAL-ASSIGNMENT---Group-7` (GitHub Free supports Pages on public repositories).
2. Copy the **contents** of this directory into the repository root, including `.nojekyll` and `.gitignore`.
3. Commit and push to `main`.
4. Open repository **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**.
5. Open the URL shown by GitHub Pages and check the scenario selector, diagrams, references and downloads on mobile and desktop. The expected project URL is `https://haha03092006.github.io/FINAL-ASSIGNMENT---Group-7/` (verify before submitting the QR).

See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Repository structure

```text
index.html          # public landing page and interactive simulation
research.html       # Vietnamese report body and technical appendix
assets/             # stylesheet and research figures
app.mjs             # UI rendering and scenario selection
model.mjs           # reusable calculation logic
technical/          # OpenAPI, BPMN, diagrams, CSV, JSON and Excel
tests/              # numerical regression tests
.nojekyll           # deploy static assets without Jekyll
```

## Attribution and limitations

Group 7 academic work, with AI-assisted preparation and static-web conversion. The research body and technical files derive from the group's Final Assignment package. This version reconstructs the public appendix rather than exporting the original hosted website. Names, student IDs, contribution records and the internal submission guide are excluded from the public repository. Review and obtain consent from the group before publishing. Add an appropriate license only with the group's agreement. For a CV or portfolio, identify your actual contributions, describe the project as a prototype/design and distinguish simulated results from production outcomes. Follow course rules on AI disclosure.
