const { contextBridge, ipcRenderer } = require("electron");

console.log("[PRELOAD] Loaded ✅");

contextBridge.exposeInMainWorld("electronAPI", {
  showFileInFolder: (filePath) => {
    console.log("[PRELOAD] Sending IPC to main with:", filePath);
    ipcRenderer.send("show-file", filePath);
  },
  onFileError: (callback) => {
    ipcRenderer.on("show-file-error", (event, filePath) => callback(filePath));
  },
});
