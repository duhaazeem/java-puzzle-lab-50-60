# Puzzle Lab 50–60

Eleven DSA games adapted from puzzles 50–60 in *Algorithmic Puzzles* by Anany and Maria Levitin, Oxford University Press, 2011. The games include hints, explanations, and progress saved in the browser.

## Play locally

Open `web/index.html` in your browser. The site files and puzzle data are ready to use.

## Java source

`PuzzleData.java` calculates the answer keys and generates the exercise data. It includes simple checks and Roman Urdu comments. JavaScript handles the interactive boards, choices, and answer feedback using the generated data.

With Java 17 or newer, run these commands inside this folder.

```powershell
./build.ps1
java PuzzleData.java
```

The first command refreshes `web/puzzle-data.js`. The second runs the checks and verifies that the generated file is current. Keep that file in GitHub so Vercel can publish it directly.

## Deploy on Vercel

1. Create or import a separate Vercel project for this site.
2. If your GitHub repository contains both sites, set **Root Directory** to `puzzle-lab-50-60`. If you uploaded the files from this folder to a separate repository, keep its root directory at the default.
3. Use **Other** as the Framework Preset and leave Build Command empty.
4. Deploy. The included `vercel.json` sets **Output Directory** to `web`, where `index.html` and its assets live.

The Vercel deployment uses the checked-in static files. Java runs when you regenerate the data locally.
