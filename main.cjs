const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("path");
const fs = require("fs");
const os = require("os"); // For user home folder

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL);
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, "dist", "index.html"));
  }
}

// IPC listener to open file/folder
ipcMain.on("show-file", (event, filePath) => {
  const resolvedPath = path.resolve(filePath);

  if (!fs.existsSync(resolvedPath)) {
    console.warn("[MAIN] File/folder does NOT exist:", resolvedPath);
    const homeDir = os.homedir(); // fallback to home
    console.log("[MAIN] Opening home folder instead:", homeDir);
    shell.openPath(homeDir);
    return;
  }

  const stats = fs.statSync(resolvedPath);
  if (stats.isDirectory()) {
    shell.openPath(resolvedPath); // open folder
  } else {
    shell.showItemInFolder(resolvedPath); // open file location
  }

  console.log("[MAIN] Opened:", resolvedPath);
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
