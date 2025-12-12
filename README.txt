
PURPLEify Chrome Extension
==========================

Files included:
- manifest.json
- background/service_worker.js
- popup/* (popup UI)
- content/* (content script that injects overlay and floating UI)
- icons/*

How to install (Developer mode) in Chrome:
1. Download and unzip this folder.
2. Open Chrome and go to chrome://extensions
3. Enable Developer mode (top-right).
4. Click "Load unpacked" and select the unzipped folder (the folder that contains manifest.json).
5. The extension icon appears in the toolbar. Click to open popup and enable a theme, or open the floating control.

Notes and behavior:
- Uses WebAudio + SpeechSynthesis for the cute ding + female voice. Some browsers require user interaction before speech will work.
- The script injects a floating draggable control directly into pages. You can open it via the popup "Open Floating Control" button.
- The overlay uses a blend tint; we attempt to keep images/videos normal by setting their mix-blend-mode to normal.
- If a page uses very custom CSS, some elements may require manual tweaks. This is a best-effort implementation optimized for readability.

Troubleshooting:
- If the floating control doesn't appear, reload the page and use the popup's "Open Floating Control".
- If speech doesn't play, ensure your page allows audio and that you interacted with the tab before.
- To fully remove the effect, choose "Off" in the popup or floating UI.
