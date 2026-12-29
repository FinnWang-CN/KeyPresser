English | [简体中文](readme.zh-CN.md)

# KeyPresser

Windows automation suite for keyboard scheduling, image-based triggers, auto-clicking, window-relative macro recording, and optional Arduino USB-HID hardware keyboard simulation.

[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20(x64)-0078D4?logo=windows&logoColor=white)](https://keypresser.onepeak.cn/index-en.html#download)
[![License](https://img.shields.io/badge/Open--Source%20License-MIT-green)](LICENSE)
[![Latest Release](https://img.shields.io/badge/Pro%20Release-v6.7.7-2ea44f)](https://github.com/FinnWang-CN/KeyPresser/releases)
[![itch.io](https://img.shields.io/badge/itch.io-%2414.99%20One--Time-FA5C5C?logo=itch.io&logoColor=white)](https://finnwang.itch.io/keypresser)
[![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-7--Day%20Trial-0078D4?logo=windows&logoColor=white)](https://apps.microsoft.com/detail/9N5JXLCS8M0L)
[![KeyPresserNext](https://img.shields.io/badge/KeyPresserNext-MCP%20%2F%20AI%20%2419.99-10B981)](https://finnwang.itch.io/keypressernext)
[![YouTube](https://img.shields.io/badge/YouTube-Watch%20Demo-FF0000?logo=youtube&logoColor=white)](https://youtu.be/mELIWQ57JWo)
[![Website](https://img.shields.io/badge/Website-keypresser.onepeak.cn-1d7bf2)](https://keypresser.onepeak.cn/index-en.html)

<p align="center">
  <img src="website/carousel/keypresser-professional-en.png" alt="KeyPresser Home UI" width="330" />
  &nbsp;&nbsp;
  <img src="website/carousel/mod-keypresser-en.webp" alt="KeyPresser Keyboard Module" width="330" />
</p>

## Video Overview

<p align="center">
  <a href="https://youtu.be/mELIWQ57JWo">
    <img src="website/carousel/keypresser-youtube-thumb.png" alt="Watch KeyPresser v1.0 6-in-1 Windows Automation Suite Demo on YouTube" width="680" />
  </a>
</p>

## Editions at a Glance

| Edition | Price | Format & Account | Modules Included | Link |
| --- | --- | --- | --- | --- |
| **Open-Source Edition (MIT)** | Free | Build from source (`KeyPresser.pro` / Qt) | Basic background window key-pressing | Source code in this repo |
| **Standalone Portable Edition** | **$14.99 USD** (one-time) | 100% local offline portable ZIP, no account required | **6 core modules** (Keyboard, Image-to-Key, Mouse Assistant, Mouse Image, Window Recorder, Arduino HID) | [Get on itch.io](https://finnwang.itch.io/keypresser) |
| **Microsoft Store Edition** | One-time (**7-day free trial**) | MSIX package via Microsoft Store, sandbox-safe updates | **6 core modules** (injection-free WGC/DXGI/GDI capture & Win32 input) | [Microsoft Store](https://apps.microsoft.com/detail/9N5JXLCS8M0L) |
| **KeyPresserNext (AI / MCP)** | **$19.99 USD** (one-time) | 100% local portable ZIP + MCP & DSH 0.2.1+/0.2.2 plugin | Unified action-row editor (keyboard, mouse, image match) + AI agent control | [Get on itch.io](https://finnwang.itch.io/keypressernext) |
| **Professional Edition (v6.7.7)** | 3-day free trial | Installer with online updates & account | **Full 8 modules** (6 core + `KeyMouseGo` + `Python Scripting`) | [Download](https://keypresser.onepeak.cn/index-en.html#download) · [Pricing](https://keypresser.onepeak.cn/pricing.html) · [Releases & Checksums](https://github.com/FinnWang-CN/KeyPresser/releases) |

## Core Modules & Highlights

### 6 Core Modules (Standalone & Professional)

- **KeyPresser (Keyboard)**: Background, Windows, and DirectX key scheduling with independent parallel or sequential triggers, key hold / press duration, randomized intervals, bulk `.txt`/`.csv` import, and a scheduled timer popup.
- **KeyPresser Image**: Injection-free WGC, DXGI, and GDI screen capture triggers keystrokes when a template icon matches (with similarity, color tolerance, random offset, and 1-click test match).
- **Mouse Assistant**: Fixed-coordinate auto-clicker supporting Left/Right/Middle click, async double-click, scroll wheel, and a crosshair coordinate picker.
- **Mouse Assistant Image**: Matches template icons in memory and clicks their center with optional random pixel offset.
- **Window Recorder**: Records and replays mouse and keyboard macros relative to a target window.
- **Hardware HID (Arduino Leonardo)**: Simulates hardware-level USB-HID keyboard input via an Arduino Leonardo — use when the Standard or Image editions don't work with a target app.

### Professional-Only Extras

- **KeyMouseGo**: Full keyboard and mouse action recorder and replay tool.
- **Python Scripting**: Write and run custom Python automation scripts directly inside the app.

### Built for Safe Automation

- Dark and Light themes with bilingual UI (**English / 简体中文**).
- Triple emergency stop protection for safe, predictable playback.
- Designed for desktop and QA automation, RSI/accessibility relief, and single-player/idle games. Background input compatibility depends on the target application and input mode.

## Open-Source Edition (Build from Source)

The MIT-licensed open-source edition lives at the root of this repository (`KeyPresser.pro`, `keypresser.cpp`, `main.cpp`, etc.). It provides a lightweight background window key-presser that you can build yourself on Windows with **Qt** (`qmake` or Qt Creator).

Choose a target window, select which keyboard messages to send, pick a key and interval, and control playback with **Start** and **Stop**.

> The [MIT License](LICENSE) applies to the open-source edition in this repository, not the separate Standalone Portable or Professional builds.

## Guides & Resources

- [Official Website](https://keypresser.onepeak.cn/index-en.html) · [Download (3-day trial)](https://keypresser.onepeak.cn/index-en.html#download) · [Pricing](https://keypresser.onepeak.cn/pricing.html)
- [itch.io Standalone Portable Edition ($14.99)](https://finnwang.itch.io/keypresser)
- [Microsoft Store Edition (7-day free trial)](https://apps.microsoft.com/detail/9N5JXLCS8M0L)
- [KeyPresserNext — AI-Ready / MCP Visual Automation ($19.99 on itch.io)](https://finnwang.itch.io/keypressernext)
- [Release Notes & Checksums](https://github.com/FinnWang-CN/KeyPresser/releases)
- [Notepad++ Macro Recording Tutorial](https://keypresser.onepeak.cn/notepad-plus-plus-macro-tutorial.html)
- [Privacy Policy](https://keypresser.onepeak.cn/privacy.html)

## Support & Custom Development

- **Email**: `finnsoft@qq.com`
- **WeChat**: `FinnSoft`

## Website Maintenance

The official website is deployed from [`website/`](website/README.md) in this repository using GitHub Pages. Its public address remains https://keypresser.onepeak.cn/.
