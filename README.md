# OptimusVIS – Node‑RED Fork for OptimusDB & IIoT

> A maintained fork of **Node‑RED 4.0.9** tailored for **OptimusDB operations, industrial/renewable energy telemetry, and IIoT/OPC UA** use‑cases. It ships with an opinionated UI theme, pre‑wired security, and ready‑to‑import simulator flows.

<p align="center">
  <img alt="Swarmchestrate Logo" src="themes/icons/swarmchestratelogo.png" width="140"/>
</p>

<p align="center">
  <a href="#getting-started"><img alt="Get Started" src="https://img.shields.io/badge/-Get%20Started-informational"/></a>
  <a href="#status--roadmap"><img alt="Status" src="https://img.shields.io/badge/status-active-success"/></a>
  <a href="#license"><img alt="License" src="https://img.shields.io/badge/license-Apache%202.0-blue"/></a>
</p>

---

## Table of Contents
- [Overview](#overview)
- [What’s included](#whats-included)
- [What’s different vs upstream Node‑RED](#whats-different-vs-upstream-node‑red)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Repository Structure](#repository-structure)
- [Build & Development](#build--development)
- [Testing](#testing)
- [Release & Versioning](#release--versioning)
- [Security](#security)
- [Recommended Nodes](#recommended-nodes)
- [Sample Flows](#sample-flows)
- [Troubleshooting & FAQ](#troubleshooting--faq)
- [Contributing](#contributing)
- [License](#license)

---

## Overview
**OptimusVIS** packages the familiar low‑code flow editor with opinionated defaults for **OptimusDB** and **industrial telemetry**. It adds:

- A custom **editor theme** (branding, favicon, login CSS) via `optimusvis_settings.js` and `themes/`.
- Hardened **adminAuth** (bcrypt hashes preconfigured) and **credentialSecret**.
- Ready‑to‑use **simulator flows** for **Renewables** and **IIoT OPC UA diagnostics** under `SimulatorFlows/`.
- NPM **installation guidance** for domain nodes (OPC UA, IPFS, InfluxDB, SQLite, maps, dashboard) in `Information`.

You can run it locally with Node.js, in Docker, or deploy behind a reverse proxy.

## What’s included
- **Node‑RED runtime** pinned to **4.0.9** (`package.json`).
- **Custom settings:** `optimusvis_settings.js` (theme, adminAuth, menus, palette tweaks).
- **Theme assets:** `themes/` (icons, login image, CSS).
- **Simulator flows:**
    - `SimulatorFlows/Renewable Energy simulator.json`
    - `SimulatorFlows/IIoT OPC UA Diagnostic.json`
    - `SimulatorFlows/flows.json` (consolidated example)
- **Docs & policies:** `API.md`, `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`.

> ℹ️ The provided `Dockerfile` is illustrative and references `ui/` and `custom-nodes/` paths that are **not present** in this fork. Use the Docker instructions below that mount `optimusvis_settings.js` and `themes/` instead.

## What’s different vs upstream Node‑RED
| Area | Upstream | OptimusVIS |
|---|---|---|
| Version | 4.0.9 | 4.0.9 with custom settings & theme |
| Settings | `settings.js` | `optimusvis_settings.js` (custom adminAuth, menus, theme) |
| UI | Default | Branded **OptimusDB Operations Engine** theme & login |
| Auth | Example only | **bcrypt‑backed users** (change in production) |
| Assets | None | `themes/` favicon, logos, login CSS |
| Flows | None | Renewable & IIoT OPC UA **simulators** |

## Screenshots
- Editor & header branding → `themes/icons/swarmchestratelogo.png`
- Login screen → `themes/swarm-login.png`

## Architecture
```
+-----------------------------+        +------------------+
| Node‑RED Editor (OptimusVIS)|  --->  | Node‑RED Runtime |
+-----------------------------+        +------------------+
           |                                   |
           v                                   v
   Custom Nodes / Palettes            Storage / Telemetry
           |                          (e.g., FS, SQLite, InfluxDB)
           v                                   v
   External Systems (OPC UA, MQTT, HTTP, IPFS, Email, Worldmap)
```
- **Admin UI** themed via `editorTheme` in `optimusvis_settings.js`.
- **Menu hardening**: hides import/export/palette/settings by default.

## Getting Started
### Prerequisites
- Node.js **>= 18** (LTS recommended)
- npm (or yarn)
- Git, Docker (optional)

### Local (Node.js)
```bash
# 1) Clone
git clone <your-fork-url> optimusvis && cd optimusvis

# 2) Install deps
npm ci

# 3) Run with custom settings
npm start
# → serves on http://localhost:1880
```
The start script runs:
```bash
node packages/node_modules/node-red/red.js --settings ./optimusvis_settings.js
```

### Docker (recommended)
Use the official Node‑RED image and mount this repo’s settings & themes:
```bash
docker run -it --rm \
  -p 1880:1880 \
  -v "$PWD/data":/data \
  -v "$PWD/optimusvis_settings.js":/data/settings.js:ro \
  -v "$PWD/themes":/data/public:ro \
  --name optimusvis \
  nodered/node-red:4.0
```
> This maps our custom settings as `/data/settings.js` and exposes `themes/` assets under `/data/public`.

### Docker Compose
```yaml
services:
  optimusvis:
    image: nodered/node-red:4.0
    ports: ["1880:1880"]
    volumes:
      - ./data:/data
      - ./optimusvis_settings.js:/data/settings.js:ro
      - ./themes:/data/public:ro
    environment:
      - NODE_RED_ENABLE_PROJECTS=true
    restart: unless-stopped
```

## Configuration
All runtime options live in **`optimusvis_settings.js`**. Key values:

| Option | Default | Notes |
|---|---:|---|
| `uiPort` | `1880` | HTTP port |
| `credentialSecret` | `"optimusdb-secret-key"` | **Change in production** |
| `httpStatic` | `themes/` | Serves icons/CSS/login assets |
| `adminAuth.users[]` | bcrypt hashes | Predefined `admin`, `iccs` users → **replace** |
| `editorTheme.page` | title/favicon/css | Sets **OptimusDB Visual Operator** branding |
| `editorTheme.menu` | many disabled | Hides import/export/palette/settings by default |
| `palette.theme` | custom colors | Minor palette accents |

> See the file for full color tokens and menu flags.

## Repository Structure
```
/                       Root
├─ optimusvis_settings.js   Custom settings & theme
├─ themes/                  Icons, login image, CSS
├─ SimulatorFlows/          Ready‑to‑import flows
├─ scripts/                 Build/util scripts
├─ Dockerfile               (example – see note above)
├─ package.json             name=node-red, version=4.0.9, start script
├─ README.md (upstream)     Original Node‑RED README
├─ SECURITY.md, API.md, etc Policies & docs
└─ test/, .github/, ...     Upstream project assets
```

## Build & Development
```bash
npm run dev        # Grunt dev
npm run build      # Grunt build
npm run docs       # Generate docs
npm test           # Grunt tests
```

## Testing
- Uses upstream **Grunt** test tasks.
- Add flow fixtures under `test/` as needed.

## Release & Versioning
- Base is upstream **Node‑RED 4.0.9**.
- Use Git tags `vX.Y.Z` for this fork and maintain a CHANGELOG.
- CI can lint/build and publish a Docker image that bakes `optimusvis_settings.js`.

## Security
- Admin users are stored as **bcrypt hashes** in `optimusvis_settings.js`.
- **Immediately change** `credentialSecret` and **replace** default users in production.
- Serve behind TLS (reverse proxy) and restrict access to trusted networks.
- See [`SECURITY.md`](SECURITY.md) for upstream guidelines.

## Recommended Nodes
The `Information` file lists suggested installs:
```
npm install node-red-contrib-ipfs-client
npm install node-red-contrib-opcua
npm install node-red-contrib-http-request-tjey
npm install node-red-node-email
npm install node-red-node-ping
npm install node-red-configurable-ping
npm install node-red-contrib-influxdb
npm install sqlite-plugin-red
npm install node-red-contrib-opcua-server
npm install node-red-dashboard
npm install node-red-contrib-web-worldmap
npm install node-red-contrib-iiot-opcua
```
> Install from the editor (Manage palette) or run these in your `/data` directory.

## Sample Flows
Import from **`SimulatorFlows/`** via *Menu → Import → Select a file*:
- `Renewable Energy simulator.json` – End‑to‑end renewable assets simulator.
- `IIoT OPC UA Diagnostic.json` – Diagnostic/health flows for OPC UA.
- `flows.json` – A consolidated example set.

## Troubleshooting & FAQ
- **Port in use (EADDRINUSE):** change `uiPort` to a free port.
- **Missing node types:** install the packages listed above or re‑deploy flows.
- **Socket hang up (HTTP):** increase request timeout or verify target service.
- **Assets not loading:** ensure `themes/` is mounted to `/data/public` in Docker.

## Contributing
PRs welcome! Follow upstream guidelines:
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [CONTRIBUTING.md](CONTRIBUTING.md)

## License
Apache 2.0. Copyright © Node‑RED contributors and this fork’s authors.

