const os = require('os');
const path = require('path');
const { contextBridge } = require('electron');
const Toastify = require('toastify-js');

contextBridge.exposeInMainWorld('electronAPI', {
  homedir: () => os.homedir(),
  join: (...args) => path.join(...args),
  toast: (options) => Toastify(options).showToast(),
});
