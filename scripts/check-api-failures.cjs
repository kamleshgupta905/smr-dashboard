// Offline regression checks. No HTTP requests or real database connections.
const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
const path = require('path');
let mode = 'payload';
let responseHandler;
const saved = new Map();
const request = async () => {
  if (mode === 'network') throw new Error('offline');
  const response = { data: { success: false, error: 'Database rejected request' } };
  return responseHandler(response);
};
const api = { interceptors: { request: { use() {} }, response: { use(fn) { responseHandler = fn; } } }, get: request, post: request, put: request, delete: request };
let source = fs.readFileSync(path.join(__dirname, '../client/src/services/api.js'), 'utf8')
  .replace(/^import .*;\r?\n/gm, '').replace(/export default api;/g, '').replace(/export /g, '').replace(/import\.meta/g, '__importMeta');
source += '\nglobalThis.checks = { deleteVendor, createVendor, updateVendor, createProject, deleteProject, deleteClient, generateVendorLink, getSurveys, syncClientInventory };';
const sandbox = { axios: { create: () => api }, sha3_256: () => '', LIVE_ZAMPLIA_SNAPSHOT: [{ survey_id: 'saved' }], __importMeta: { env: {} }, localStorage: { getItem: key => saved.get(key) || null, setItem: (key, value) => saved.set(key, value) }, console: { error() {} }, fetch: () => { throw new Error('Unexpected external access'); } };
vm.createContext(sandbox); vm.runInContext(source, sandbox);
(async () => {
  for (const failure of ['payload', 'network']) {
    mode = failure;
    for (const name of ['deleteVendor', 'createVendor', 'updateVendor', 'createProject', 'deleteProject', 'deleteClient', 'generateVendorLink', 'syncClientInventory']) {
      await assert.rejects(() => sandbox.checks[name]('OFFLINE_ONLY', {}), undefined, `${name}: ${failure}`);
    }
    const surveys = await sandbox.checks.getSurveys();
    assert.equal(surveys.success, false);
    assert.equal(surveys.stale, true);
  }
  assert.equal(saved.has('smr_custom_projects'), false);
  assert.equal(saved.has('smr_custom_vendors'), false);
  console.log('PASS: 16 failed writes reject; cached surveys disclose stale status; failed writes do not change local records.');
})().catch(error => { console.error(error); process.exitCode = 1; });
