# Session 43 — Set up React with Vite

Before class, create and run a starter React page on your laptop. You’ll need Node.js, a code editor, a browser, and internet access for the initial download.

- **Node.js** runs the tools we use to develop React apps.
- **npm** comes with the standard Node.js installer and installs the packages your project needs.
- **Vite** creates the starter project and runs it on your laptop. npm installs Vite inside the project, so there’s no separate Vite installer or global setup.

## 1. Check Node.js and npm

Open a new terminal in VS Code (**Terminal → New Terminal**). You can also use Terminal on macOS or Command Prompt on Windows. Run these commands one at a time.

```sh
node -v
npm -v
```

Both commands should print a version number. For this course, use **Node.js 24 LTS, version 24.12.0 or later**. If you need to install or update it, use the [official Node.js download page](https://nodejs.org/en/download). Close and reopen your terminal after installing.

## 2. Create your React project

Open the folder where you keep your class projects in your editor, then open its terminal. Run:

```sh
npm create vite@latest session-43-react -- --template react --no-interactive
```

If npm asks for permission to install `create-vite`, type `y` and press Enter. This creates a new folder called `session-43-react` with the **React + JavaScript** template. Use a new folder name if you already have a project with that name.

## 3. Install and run it

Run these commands one at a time. Wait for each command to finish before running the next one.

```sh
cd session-43-react
npm install
npm run dev
```

- `cd` moves your terminal into the project folder.
- `npm install` downloads React, Vite, and the other packages listed in `package.json`.
- `npm run dev` starts the local server. Open the **Local** URL printed in your terminal, usually `http://localhost:5173`.

Keep the terminal running while you use the page. Press **Ctrl+C** in the terminal when you want to stop the server.

## 4. Check that editing works

Open `session-43-react/src/App.jsx` in your editor. Change the text inside the main `<h1>` to **Hello, React!** and save. Your browser should show the new heading.

**You’re ready for Session 43 when the starter page opens and your edit appears in the browser.**

If npm says it can’t find `package.json`, check that your terminal is inside `session-43-react`. If PowerShell blocks `npm.ps1` on Windows, switch your terminal profile to **Command Prompt** and try again. If the browser can’t connect, check that the server is still running and use the exact URL printed in the terminal.

When you return to this project later, open its folder and run `npm run dev` again.

[Official Vite setup guide](https://vite.dev/guide/)
