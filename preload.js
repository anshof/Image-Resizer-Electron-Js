const os = require('os');
const path = require('path');
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  homedir: () => os.homedir(),
  join: (...args) => path.join(...args),
});
