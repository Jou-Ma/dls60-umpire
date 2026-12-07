const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

let mainWindow;

function getPortableDirectory() {
  // electron-builder's portable launcher sets this to the folder containing
  // the USB-hosted executable. Fall back to the executable's folder.
  return process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(process.execPath);
}

ipcMain.handle('portable:save-export', async (_event, { filename, content }) => {
  if (typeof filename !== 'string' || !/^[a-zA-Z0-9 _.-]+$/.test(filename) || filename.includes('..')) {
    throw new Error('Invalid export filename.');
  }
  if (typeof content !== 'string') throw new Error('Invalid export content.');
  const directory = getPortableDirectory();
  const destination = path.join(directory, filename);
  try {
    await fs.writeFile(destination, content, { encoding: 'utf8', flag: 'w' });
    return { success: true, path: destination };
  } catch (error) {
    if (error.code === 'EROFS' || error.code === 'EACCES' || error.code === 'EPERM') {
      throw new Error('The flash drive cannot be written to. Check that it is not write-protected and that there is enough free space.');
    }
    if (error.code === 'ENOSPC') throw new Error('The flash drive is full. Free up space and try again.');
    throw new Error(`Could not save to the flash drive: ${error.message}`);
  }
});

ipcMain.handle('portable:open-export-folder', async () => {
  const directory = getPortableDirectory();
  const { shell } = require('electron');
  await shell.openPath(directory);
});

// Keep Chromium profile, local storage and other app state on the USB drive.
// The portable launcher supplies PORTABLE_EXECUTABLE_DIR at runtime.
app.setPath('userData', path.join(getPortableDirectory(), 'ToolkitData'));

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 1024,
    minHeight: 700,
    show: false,
    autoHideMenuBar: true,
    title: 'Electronic Cricket Toolkit',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  mainWindow.loadFile(path.join(__dirname, '..', 'index.html'));
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('closed', () => { mainWindow = null; });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
