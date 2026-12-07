const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('toolkitPortable', Object.freeze({
  saveExport: (filename, content) => ipcRenderer.invoke('portable:save-export', { filename, content }),
  openExportFolder: () => ipcRenderer.invoke('portable:open-export-folder')
}));
