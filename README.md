# ScopeSight · local continuous review console

AU SFB hackathon prototype, built with Next.js App Router, React and SQLite. Two different timelines appear in the same console: **security checks on source files you own** and **aggregate observations imported from a saved bank snapshot**. A local scan never refreshes the bank's public infrastructure or reads its source code.

## Run on Windows

Use Node 24. From the workspace root:

```powershell
cd .\scopesight-console
npm.cmd ci --ignore-scripts --no-audit --no-fund
npm.cmd run dev
```

Open **http://127.0.0.1:3000**. `dev` launches Next and the polling worker together. Stop both with Ctrl+C. For the optimized build, use `npm.cmd run build` followed by `npm.cmd start`. The previous static site on port 8787 is a separate application. No Python virtual environment, cloud API key, external fonts or dashboard server other than Next are required by this app.

## Two-minute demo

1. Let the worker create its first baseline. The **local sample** `monitored/example-config.json` contains a deliberately disabled TLS setting. It is inert data, never executed. Select the finding in **Evidence review** for the relative path, line, rule and remediation. It is not a finding on the bank.
2. In that file, change `"rejectUnauthorized": false` to `true` and save. Leave the console open. The worker polls every 10 seconds; a visible dashboard reads status about every 12 seconds. The next snapshot shows a modified file, one cleared match and one fewer open finding. Restoring the sample setting demonstrates the reverse transition.
3. Click **Rescan workspace** with no further edits. It reports no change and does not add a duplicate history entry. Closing the browser does not stop the worker. Stopping the worker makes the heartbeat stale.
4. For a manual-first demo or separate supervision, use `npm.cmd run web` by itself, then click **Create baseline**. `npm.cmd run watch` starts the independent worker. `npm.cmd run baseline` performs one manual scan. Don't run a second watcher alongside `dev` or `start`.

## What it checks

- **Allowlist:** `monitored/` beneath this application directory only. Place copies of approved code or have your own CI write artifacts there. There is no URL input, upload API, external scanner, remote repository connection or writable path supplied by the browser.
- **Static rules:** explicit TLS peer verification overrides, process-wide TLS verification overrides, Python Requests calls disabling verification, and insecure session-cookie flag literals. Supported UTF-8 file extensions: `.js`, `.mjs`, `.cjs`, `.jsx`, `.ts`, `.tsx`, `.py`, `.json`. These are narrow literal checks, not complete language parsing or data-flow analysis. A literal in an example may never execute in production.
- **Dependency reports:** put an already generated npm audit v2 JSON report from approved CI inside `monitored/` with a filename ending **`.npm-audit.json`**. The worker imports direct advisory records with valid package, numeric source ID and severity. It does not run npm on the submitted project, download advisories, or establish installed/runtime applicability. To detect a new advisory with no code change, CI must regenerate the report. No report means no dependency coverage, not a clean bill of health.
- **Passive context:** the worker imports `../dashboard/data.js` as JSON inside its fixed wrapper; it does not execute the script. Only the reported date, inventory-name count, names with an A answer, CT-name count and curated vendor count persist. A new projection yields net count deltas, not named-asset changes. The original ETL must be updated when the source snapshot changes; this app never runs it. `npm.cmd run context` performs one import. A failed import retains the prior data and logs a short worker message.

## How the change loop works

```text
Owner's local files / CI report → bounded read → SHA-256 + rule version
  → reuse unchanged analyses → review new content → atomic SQLite commit
  → Next API → latest changes, finding evidence and run history

Saved passive snapshot → validated numeric projection → separate aggregate history
Selected local evidence → optional bounded model review → citation/schema checks
```

The scan still reads and hashes supported files to detect edits; only changed language/content hashes need new rule analysis. Matching content is reused even across paths. Removing a file clears its matches from this inventory; a cleared match is not a claim of remediation in production. Finding IDs survive line shifts but can change after renames or reordering duplicate matches. The console retains 32 run summaries, details for the most recent comparison, and 12 passive imports. It does not store every past file version or a per-run forensic archive.

## Read-only AI review

Default: deterministic rules review. To enable the **optional** evidence and remediation agents, run your own approved local Ollama service with a locally installed, structured-output-capable model. Before starting Next, set `$env:SCOPESIGHT_LOCAL_MODEL` to the installed model's exact tag. No model is downloaded by the app. Do not enable cloud forwarding on that inference service.

The two stages receive only an evidence ID, fixed rule label, priority, confidence and allowed decision codes. They do not receive source code, file paths, bank data, report narratives or prompts from documents. The only model destination is `127.0.0.1:11434`; redirects are refused. No model tools, shell, filesystem access or scanner calls. The server checks the evidence ID and allowed decision at each stage and renders a predefined explanation. A timeout, invalid response, or unavailable model produces a clearly marked rules fallback. A model cannot create findings, change severity, close evidence or approve new targets. Reviews are on demand, one concurrent local review per server process, with a bounded in-memory cache.

## Operational boundaries

- The standard launcher binds to **127.0.0.1 only**. API mutations require matching loopback Host/Origin plus an explicit custom header. This is a single-user local trust model, not user authentication. Do not proxy this app publicly or deploy it as a bank service without identity, RBAC, tenant isolation and a separately supervised worker.
- Only grant the local account access to the app directory and private `.state/` and `.context/` stores. The monitor does not follow symlinks or accept hardlinked/special files. Keep project dependencies, private keys and large binaries out of `monitored/`. Do not rename the `scopesight-console` folder: the root guard checks its name and manifest.
- The scan is bounded to 512 supported files, 512 KiB per file, 8 MiB of supported content, and 1,024 current findings. A rejected scan rolls back; old evidence remains visible. Watcher heartbeat indicates the most recent *successful* watcher pass. No-change cycles do not masquerade as new discoveries.
- The old dashboard and raw evidence are not copied to `public/` or sent to reviewers. Historic counts are labeled with the source's reported snapshot date, not today's import time. There is no continuous coverage of the actual bank network.

## Layout

`app/` analyst UI and local API routes; `lib/engine.mjs` review rules and SQLite persistence; `lib/context*.mjs` archived aggregate projection; `lib/reviewer.mjs` constrained AI stages; `lib/http.mjs` request guards; `scripts/` server/worker lifecycle; `monitored/` approved local inputs. SQLite data, build output, local environment settings and additional monitored files are ignored by Git.

## Website review and PDF report

Choose **Website review** in the sidebar, or open `http://127.0.0.1:3000/#website-review`. This section has its own evidence, scope, dates and limitations. It does not turn the local Rescan button into a network scanner. The worker rechecks the two fixed local archives and the separately saved PDF inspection on each poll. Sources missing at import time are marked unavailable, not counted as zero. A PDF export is a point-in-time copy; the panel’s Print action prints the current review.

To regenerate from the workspace root (optional PDF tools require the project’s `.venv` with pypdf 7.4.0):

```powershell
.\.venv\Scripts\python.exe .\scopesight-console\scripts\review-saved-pdf.py
npm.cmd --prefix .\scopesight-console run website
.\.venv\Scripts\python.exe .\scopesight-console\scripts\export-website-report.py
```

Output: `scopesight-console/reports/website-security-review.pdf`. If replacing an earlier ScopeSight export intentionally, append `--replace` to the last command. The first command inspects **only** the saved NSE filing; rerun it if that local file changes. The filing is not evidence about PDFs on the bank host. The dashboard reports the SHA-256 of the specific specimen inspected. It does not render PDF actions, infer PII from public filings, certify redaction, or publish filename/URL lists. No custom host, PDF upload, arbitrary URL or probe is accepted.

The report maps observations to [OWASP ASVS 5.0.0](https://asvs.owasp.org/downloads/), [OWASP file-handling guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html), [W3C SRI](https://www.w3.org/TR/2016/REC-SRI-20160623/), [CSP](https://www.w3.org/TR/CSP3/), [HSTS](https://www.rfc-editor.org/info/rfc6797/) and [cookie semantics](https://www.rfc-editor.org/info/rfc6265/). It is a **coverage review**, not an ASVS certification or proof against future compromise. Each row identifies the evidence needed for a defensible owner decision.