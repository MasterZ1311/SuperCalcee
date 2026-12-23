<p align="center">
  <img src="docs/assets/logo.png" alt="SuperCalcee Logo" width="128" height="128" />
</p>

<h1 align="center">SuperCalcee</h1>

<p align="center">
  <strong>Domain-aware scientific calculator and symbolic CAS desktop platform built with React 19, Electron, FastAPI, and SymPy.</strong>
</p>

<p align="center">
  <a href="https://github.com/MasterZ1311/SuperCalcee/actions/workflows/ci.yml"><img src="https://github.com/MasterZ1311/SuperCalcee/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://www.python.org/"><img src="https://img.shields.io/badge/python-3.10%20%7C%203.11%20%7C%203.12%20%7C%203.13-blue.svg" alt="Python 3.10+" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/react-19-61dafb.svg" alt="React 19" /></a>
  <a href="https://www.electronjs.org/"><img src="https://img.shields.io/badge/electron-41-47848F.svg" alt="Electron 41" /></a>
  <a href="https://github.com/MasterZ1311/SuperCalcee/releases/tag/v1.0.0"><img src="https://img.shields.io/badge/release-v1.0.0-FF9500.svg" alt="Release v1.0.0" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" /></a>
</p>

<p align="center">
  <a href="brag-output/brag.mp4">
    <img src="brag-output/brag.jpg" alt="SuperCalcee Launch Video Preview" width="840" />
  </a>
  <br />
  <sub>Click preview to watch the 20-second launch demo (<code>brag-output/brag.mp4</code>).</sub>
</p>

SuperCalcee pairs a hardened **React 19 / Electron** desktop interface with a local **FastAPI / SymPy / SciPy** computational server. Run exact symbolic calculus, verified numerical solvers, Boolean logic simplification, compound unit conversions, and **368** scientific/financial formulas offline on your machine.

---

## Screenshots

| Scientific Mode (7-Column OLED Keypad) | Symbolic CAS Studio (SymPy) |
| :---: | :---: |
| ![SuperCalcee Scientific Mode](docs/assets/scientific-mode.png) | ![SuperCalcee Symbolic CAS Studio](docs/assets/cas-studio.png) |

---

## Features

| Capability | Details |
| --- | --- |
| **Standard & Scientific Keypad** | iOS-inspired OLED keypad with 12-significant-digit precision, DEG/RAD toggle, memory registers (`MC`/`M+`/`M-`/`MR`), repeated equals, and keyboard input |
| **Symbolic CAS Studio** | SymPy-powered `Simplify`, `Factor`, `Expand`, `Differentiate`, `Integrate`, `Limit`, and `Solve Equation` with `^` → `**` normalization, latency badge, and cancellation (`AbortController`) |
| **Verified Numerical Solvers** | SciPy/NumPy root finding, adaptive quadrature, Richardson extrapolation derivatives, and directional limits with residual and error metadata |
| **Logic & Big-O Studio** | Propositional Boolean expression simplification (`&`, `|`, `~`, `∧`, `∨`, `→`) and asymptotic growth rate classification |
| **Compound Unit Converter** | 12 instant offline conversion categories plus a SymPy-backed free-form dimensional converter (e.g., `100 * kilometer / hour` → `meter / second`) |
| **368 Domain Formulas** | 71 built-in presets + 297 modular formulas across 14 offline `.zip` packs covering Physics, Astrophysics, Chemistry, Biology, Finance, Computer Science, and Math |
| **85+ CODATA Constants** | Searchable constant popover plus domain-aware auto-binding (`CONST` badge) so formulas prefill `G`, `c`, `h`, `hbar`, `sigma`, `k_B`, and `R` without clashing with geometry or finance variables |
| **Custom Formula Builder** | Define, test-run, edit, and persist custom formulas with inline validation in `localStorage` |
| **Security Hardening** | AST allowlist expression parser (zero `eval()`), CORS allowlist (`GET`, `POST`, `DELETE`, `OPTIONS`), loopback/token-gated `/shutdown`, Electron `contextIsolation` + `sandbox` + CSP, and CI Gitleaks/audit gates |

---

## Architecture

```text
+-----------------------------------------------------------------------+
|                    React 19 / Electron Desktop Shell                  |
|  Standard · Units · CAS · Numerical · Logic · 7 Domains · Pack Store  |
+-----------------------------------------------------------------------+
                                   |
                        HTTP REST API (40 endpoints)
                                   |
+-----------------------------------------------------------------------+
|                    FastAPI Scientific Python Backend                  |
|  AST Allowlist Parser · SymPy CAS · SciPy Numerical · Pint/SymPy Units|
|  CODATA 2022 Constants · Formula Pack Manager · Request ID Redaction  |
+-----------------------------------------------------------------------+
```

---

## Quick Start

### Prerequisites
- **Python 3.10+** (tested in CI on 3.10, 3.11, 3.12, and 3.13)
- **Node.js 22+** and **npm 10+**

### 1. Clone and install

```bash
git clone https://github.com/MasterZ1311/SuperCalcee.git
cd SuperCalcee

python -m venv venv

# Windows (PowerShell): .\venv\Scripts\activate
# macOS / Linux:        source venv/bin/activate
pip install -r requirements.txt

npm install
```

### 2. Launch the desktop app

```bash
npm start
```

This starts Vite (`http://localhost:5173`), spawns the local FastAPI backend (`http://127.0.0.1:8000`), and opens the Electron window once `/health` responds.

### 3. Try the Python API directly

```bash
curl -s -X POST http://127.0.0.1:8000/api/v1/cas/differentiate \
  -H "Content-Type: application/json" \
  -d '{"expr":"x**3 * sin(x)","variable":"x"}'
```

```json
{
  "success": true,
  "result": "x**3*cos(x) + 3*x**2*sin(x)"
}
```

---

## Available Scripts

| Command | Action |
| --- | --- |
| `npm start` | Launch Vite dev server + Electron desktop shell with auto-spawned backend |
| `npm run dev` | Run Vite frontend dev server only (triggers `predev` formula pack sync) |
| `npm run dev:lan` | Expose Vite dev server on local Wi-Fi LAN (`--host 0.0.0.0`) |
| `npm run backend:lan` | Start FastAPI backend bound to `0.0.0.0:8000` for mobile/LAN clients |
| `npm run build` | Copy canonical `formula_packs_archive/` and build production Vite assets |
| `npm run package` | Build assets and run `electron-builder --dir` |
| `npm run lint` | Run ESLint (`src_electron`) and `ruff check` (`src_python`, `tests`) |
| `npm run format:check` | Verify backend formatting with `ruff format --check` |
| `npm run typecheck` | Run `mypy src_python` |
| `npm test` | Run frontend `node:test` suite (84 tests) and backend `pytest` suite (367 tests) |
| `npm run test:security` | Run AST allowlist & input sanitization regression tests |
| `npm run audit` | Run `npm audit --audit-level=high` and `pip_audit` |

---

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `HOST` / `BACKEND_HOST` | `127.0.0.1` | FastAPI bind address |
| `PORT` / `BACKEND_PORT` | `8000` | FastAPI bind port |
| `ALLOWED_ORIGINS` | Loopback + RFC-1918 LAN regex | Comma-separated CORS origin allowlist |
| `SUPERCALCEE_SHUTDOWN_TOKEN` | unset | Optional header token (`X-Shutdown-Token`) permitting remote `POST /shutdown` (loopback callers are allowed by default) |
| `SUPERCALCEE_STORAGE_DIR` | OS AppData / `~/.config/SuperCalcee/installed_packs` | Override extracted formula pack directory |
| `VITE_API_BASE_URL` | `http://127.0.0.1:8000` | Override frontend backend base URL at build time |

---

## Repository Structure

```text
SuperCalcee/
├── formula_packs_archive/   # Canonical 14 .zip formula packs + catalog.json
├── src_python/              # FastAPI API (40 endpoints), SymPy CAS, SciPy solvers,
│   ├── cas/                 #   AST parser, CODATA constants, units, validation,
│   ├── constants/           #   domain modules, and pack_manager.py
│   ├── domains/
│   ├── formula_engine/
│   ├── numerical/
│   ├── security/
│   ├── units/
│   └── validation/
├── src_electron/            # React 19 + Electron 41 shell
│   ├── scripts/             # copy-formula-packs.mjs (syncs canonical archives on dev/build/test)
│   ├── public/              # Brand SVG/PNG/ICO icons + manifest.json
│   ├── src/components/      # Keypad, CASStudio, NumericalSolvers, LogicStudio, UnitConverter, Store
│   ├── src/data/            # 85+ constants, 71 presets, 14 pack JSONs, packRegistry
│   └── test/                # 84 node:test unit & Electron security tests
├── tests/                   # 367 pytest backend & security regression tests
├── docs/                    # Architecture, API, security, deployment & testing guides
├── brag-output/             # 20s launch video (brag.mp4), poster, storyboard & share copy
└── .github/workflows/ci.yml # Python 3.10–3.13, Node 22, Electron check, audits, Gitleaks
```

---

## Documentation Index

| Guide | Description |
| --- | --- |
| [Architecture Guide](docs/ARCHITECTURE.md) | 7-layer core engine and dual-stack design |
| [Setup & Execution](docs/HOW_TO_RUN.md) | Install, run, and package instructions |
| [API Reference](docs/API.md) | REST endpoints, request/response envelopes, and error codes |
| [Numerical Solver Guide](docs/NUMERICAL_SOLVER_GUIDE.md) | Root finding, quadrature, differentiation, and limits |
| [Secure Expression Language](docs/SECURE_EXPRESSION_LANGUAGE.md) | AST allowlist and input sanitization model |
| [Electron Security](docs/ELECTRON_SECURITY.md) | Context isolation, sandbox, CSP, and IPC allowlist |
| [Desktop UI Module Guide](docs/ELECTRON_FRONTEND.md) | React 19 components and state flow |
| [Python Backend Guide](docs/PYTHON_BACKEND.md) | FastAPI services and SymPy integration |
| [Mobile Setup Guide](docs/MOBILE_GUIDE.md) | Wi-Fi LAN and PWA usage |
| [Deployment Guide](docs/DEPLOYMENT.md) | Desktop packaging and Docker deployment |
| [CI Pipeline](docs/CI.md) | Multi-matrix GitHub Actions workflow |
| [Testing Guide](docs/TESTING.md) | `pytest` and `node:test` layout |
| [Validation Rules](docs/VALIDATION_RULES.md) | Domain and numeric constraint checks |
| [Domain Specifications](docs/SUPERCALCEE.md) | Scientific and financial equations |
| [Engineering Audit](docs/ENGINEERING_AUDIT.md) | Technical review notes |
| [Design Philosophy](docs/UNDERSTANDING_SUPERCALCEE.md) | Dimensional awareness and symbolic exactness |
| [Future Scope](docs/FUTURE_SCOPE.md) | Upcoming roadmap ideas |
| [Refactor Walkthrough](docs/WALKTHROUGH.md) | Modularization history |

---

## Author & License

Built by **Thenappan T** ([@MasterZ1311](https://github.com/MasterZ1311)).

Licensed under the [MIT License](LICENSE).
