# QUEST OS v0.1

A low-cost, installable web app for tracking daily quests, XP, levels and achievements.

## Included
- Daily task list with Easy / Normal / Hard / Boss XP rewards
- XP and level progression (100 XP per level)
- Completion, undo and delete
- Daily XP, completed quest count and streak
- Achievement badges
- Copyable daily report for sharing with ChatGPT
- JSON backup export/import
- Offline cache support

## Run locally
Open `index.html` in a modern browser for a quick preview. Local file preview may not enable offline/PWA features.

## Install on Android
For the installable PWA experience, host the folder on an HTTPS static host (for example, GitHub Pages or another static hosting provider), open its URL in Chrome on Android, then use the browser menu > **Install app** or **Add to Home screen**.

A PWA can appear as an app icon on the home screen. It is not a native Android home-screen widget. A true Android widget would require a native Android app.

## Taskmaster workflow
Tap **Copy daily report**, then paste the report into your ChatGPT conversation. ChatGPT can review your progress and help generate the next day's quests. This first version does not automatically connect to ChatGPT or transmit your data.

## Data
Your progress is stored in browser local storage on this device. Use **Export backup** periodically, especially before clearing browser data or changing devices.
