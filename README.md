# Nissho Bookkeeping Level 2 — Complete 2D Spatial Map Textbook

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

An offline-first, zero-dependency interactive web textbook that maps the entire Japanese Nissho Bookkeeping curriculum—from Level 3 fundamentals to Commercial and Industrial Bookkeeping Level 2—onto a single infinite 2D spatial canvas.

---

## 1. Features

- **Spatial Memory 2D Learning Canvas**: Arranges 22 curriculum islands (`isl01`–`isl22`) and 82 study cards across a `16,800 × 11,400` canvas, connected by recommended route arrows and cross-topic knowledge links.
- **4-Stage Semantic Zoom (LOD) & DOM Virtualization**: Automatically transitions across 4 Level-of-Detail stages (*World Map → Island Overview → Standard Study → Deep Reading & Drills*) while mounting only visible cards in the DOM for smooth performance.
- **Dedicated Accounting Visual Components**: Built-in renderers for color-coded 5-element journal entries, T-accounts, 8-column worksheets, consolidated worksheets, process costing boxes, Schlatter overhead diagrams (SVG), standard cost variance boxes (SVG), and CVP break-even charts (SVG).
- **Inline Quizzes & Auto-Mastery Tracking**: Supports instant multiple-choice and numeric-input verification quizzes inside study cards, automatically marking cards as mastered upon a correct answer.
- **100% Offline & Zero Installation**: Runs directly via `file://` by opening `index.html` in any modern browser—no build step, web server, CDN, or internet connection required.

| Spatial Zone | Island Range | Curriculum Coverage |
| :--- | :--- | :--- |
| **West Zone (Left)** | Island 01 – Island 04 | **Bookkeeping Level 3 Basics**: 5 accounting elements, journal entries, T-account posting, routine transactions, closing adjustments, and 8-column worksheets |
| **Northeast Zone (Top-Right)** | Island 05 – Island 13 | **Commercial Bookkeeping Level 2**: Bank reconciliation, revenue recognition, securities, leases, foreign currency, tax effect accounting, head-branch, and consolidated accounting (top-right boss) |
| **Southeast Zone (Bottom-Right)** | Island 14 – Island 22 | **Industrial Bookkeeping Level 2**: Cost flows, element/departmental costing, job-order & process costing, head-office/factory accounting, standard costing, and direct costing / CVP analysis (bottom-right goal) |

---

## 2. Requirements

- **Supported Browsers**: Any modern desktop browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari)
- **Runtime / Local Server**: None required (no Node.js or HTTP server needed)
- **Network Connection**: None required (works completely offline, including all SVG diagrams)

---

## 3. Installation & Usage

### 3.1 Launch

- Simply open `index.html` directly in your web browser (double-click the file or drag and drop it into a browser window).
- No installation, package download, or build command is necessary.

### 3.2 Basic Controls

- **Drag (Left Mouse Button)**: Pan freely across the 2D canvas
- **Mouse Wheel**: Zoom in and out centered on the cursor (supports internal card scrolling when zoomed in over scrollable card bodies)
- **Double-Click Card / Island Header**: Smoothly fly to the optimal reading zoom level for that card or island
- **Top Bar (`◀ Prev / Unit Select / Next ▶`)**: Step through or jump along the recommended learning route (Island 01 to Island 22)
- **Bottom-Right Minimap**: Click or drag on the overview map to jump instantly to any area
- **Bottom-Left Search Box**: Search Japanese accounting topics or keywords (e.g., `シュラッター`, `のれん`, `しーくり`) to fly straight to matching cards
- **Bottom-Left Arrow Toggle (`関連矢印 ON/OFF`)**: Show or hide the SVG relationship arrow layer
- **Keyboard Shortcuts**: `0` = Fit full overview / `+` = Zoom in / `-` = Zoom out / `←` `→` = Previous / Next island

---

## 4. Configuration & Data Management

- **Automatic Persistence (`localStorage`)**: Mastered card checkmarks, quiz results, camera position, and edge visibility are saved automatically in browser `localStorage` under key `boki2_2d_canvas_state_v1`. No API keys or environment variables are used.
- **JSON Backup (Export / Import)**: Use the top bar **Save (`保存`)** button to export your progress as `boki2_progress.json`, and **Load (`読込`)** to restore or migrate progress across browsers or devices.
- **Direct Deep-Link Query Parameters**: Append `?view=overview` (full map), `?island=isl13` (focus specific island), or `?card=c21_02` (focus specific card) to `index.html` to launch directly at a target location.

---

## 5. Notes & Limitations

- **Browser-Scoped Storage**: `localStorage` data is isolated per browser profile and will be cleared if you wipe browser site data. Periodic JSON backups via the Save button are recommended.
- **Recommended Form Factor**: Designed primarily for desktop, laptop, or landscape tablet screens with mouse or trackpad pan/zoom navigation to view wide accounting tables and diagrams comfortably.
- **Syllabus Revision Notes**: Study content is written in Japanese for the Nissho Bookkeeping exam and includes `2027改定注記` badges on topics affected by the 2027 syllabus updates; always cross-check with official exam guidelines for your test date.
