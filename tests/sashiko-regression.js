// Run with JavaScriptCore as described in README.md.
const assertions = [];
function check(condition, message) {
  if (!condition) throw new Error(message);
  assertions.push(message);
}
check(['Stencils', 'Tools', 'Needles', 'Notions'].every(cat => matchesGroup({cat}, 'notions')), 'Notions contains its four inventory categories');
check(!matchesGroup({cat:'Reference'}, 'notions') && matchesGroup({cat:'Reference'}, 'all'), 'Reference remains accessible through All Items');
activeGroup = 'notions';
activeCat = 'Tools';
check(matchesCat({cat:'Tools'}) && !matchesCat({cat:'Needles'}) && defaultAddCategory() === 'Tools', 'A Notions subcategory scopes filtering and item entry');
activeGroup = 'all';
activeCat = 'All';
const inventory = (names, version = 3) => ({_version: version, data: names.map(name => ({id:name, name}))});
const start = inventory(['linen', 'thread', 'hoop']);
const edit = inventory(['linen', 'thread', 'hoop', 'needle']);
check(!guardWrite(start, {baseline:start, envelope:edit}), 'Verified baseline permits an edit');
check(guardWrite(edit, {baseline:start, envelope:inventory(['linen'])}), 'Stale baseline blocks a full-file overwrite');
check(guardWrite(start, {baseline:null, envelope:edit}), 'Unverified local work cannot overwrite GitHub');
check(guardWrite(start, {baseline:start, envelope:inventory([])}), 'Bulk reduction is blocked');
check(!guardWrite(start, {baseline:start, envelope:inventory([]), restore:true}), 'Confirmed restore can replace records');
check(guardWrite(inventory(['linen'], 4), {baseline:inventory(['linen'], 4), envelope:edit}), 'Newer schema stays protected');
check(!validEnvelope(inventory(['linen', 'linen'])), 'Duplicate IDs are rejected');
check(!validEnvelope({_version:3, data:[{id:"broken'id", name:'Invalid'}]}), 'Invalid record IDs are rejected');
check(compareOptional('Alpha', '', -1) < 0 && compareOptional('', 'Alpha', 1) > 0, 'Missing sort values stay last');
check(compareOptional('Alpha', 'Zeta', -1) > 0, 'Descending sort reverses populated values');
const legacy = {id:'linen', name:'Linen', role:'Stash', cat:'Fabric', qty:0, colorFamily:'', imageRef:'synthetic'};
const migrated = readEnvelope({_version:2, data:[legacy]});
check(migrated.state === 'migrated' && legacy.use === 'collection', 'Legacy use migrates');
check(legacy.qty === 0 && legacy.colorFamily === '' && legacy.imageRef === 'synthetic', 'Migration keeps zero, explicit blank and metadata');
check(readEnvelope({_version:3, data:[legacy]}).state === 'ok', 'Migration is idempotent');
const initial = {'f-name':'Linen', 'f-use':'collection', 'f-qty':'0', 'f-color':'', reorder:null};
const amended = preserveUnchangedFields(legacy, {name:'New Name', use:'collection', qty:'0', colorFamily:'', reorder:null}, initial,
  field => field === 'f-name' ? 'New Name' : initial[field]);
check(amended.name === 'New Name' && amended.qty === 0 && amended.imageRef === 'synthetic' && amended.colorFamily === '', 'Unrelated edits preserve exact values and metadata');

(async () => {
  const originalRead = readRemote;
  const originalWrite = writeRemote;
  const originalGetPAT = getPAT;
  const originalCache = cacheEnvelope;
  const originalRefresh = refreshAll;
  const originalStatus = setSyncStatus;
  let writes = 0;
  let file = {sha:'verified', envelope:start};
  getPAT = () => 'synthetic';
  refreshAll = () => {};
  setSyncStatus = () => {};
  cacheEnvelope = () => {};
  readRemote = async () => file;
  writeRemote = async (token, remote, value) => {
    writes += 1;
    file = {sha:'updated', envelope:value};
  };

  storeWork({baseline:start, envelope:edit});
  await performSync('synthetic', false);
  check(writes === 1 && !work, 'Successful sync clears the sent pending snapshot');
  storeWork({baseline:start, envelope:inventory(['linen'])});
  try { await performSync('synthetic', false); } catch (error) {
    check(error.message.includes('verified starting inventory'), 'Concurrent remote changes are reported');
  }
  check(writes === 1 && work.envelope.data.length === 1, 'Remote conflict retains local work');
  readRemote = async () => { throw new Error('Unavailable'); };
  try { await performSync('synthetic', false); } catch {}
  check(writes === 1 && !!work, 'Failed read performs no write');
  file = {sha:'verified', envelope:start};
  readRemote = async () => file;
  storeWork({baseline:start, envelope:edit});
  const later = inventory(['linen', 'thread', 'hoop', 'needle', 'scissors']);
  writeRemote = async () => { storeWork({baseline:start, envelope:later}); };
  await performSync('synthetic', false);
  check(sameData(work.baseline, edit) && sameData(work.envelope, later), 'Edits made during the write remain pending against the saved snapshot');
  file = {sha:'verified', envelope:start};
  await performSync('synthetic', true);
  check(!work && sameData(JSON.parse(localStorage.getItem(LS_RECOVERY)), later), 'Explicit reload preserves the pending inventory as a recovery copy');
  getPAT = originalGetPAT;
  readRemote = originalRead;
  writeRemote = originalWrite;
  cacheEnvelope = originalCache;
  refreshAll = originalRefresh;
  setSyncStatus = originalStatus;
  print(assertions.length + ' assertions passed');
})().catch(error => { print(error.stack || error); quit(1); });
