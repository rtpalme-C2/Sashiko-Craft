import os
from pathlib import Path
import subprocess
import tempfile

root = Path(__file__).resolve().parents[1]
source = (root / 'sashiko-craft-inventory.html').read_text()
script = source.split('<script>', 1)[1].split('</script>', 1)[0].split('// ── Init', 1)[0]
harness = """
const memory = new Map();
const element = {classList:{contains:() => false}, addEventListener() {}};
const document = {getElementById:() => element, addEventListener() {}};
const window = {addEventListener() {}};
const localStorage = {
  getItem:key => memory.get(key) ?? null,
  setItem:(key,value) => memory.set(key,value),
  removeItem:key => memory.delete(key)
};
"""
default_engine = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
with tempfile.TemporaryDirectory() as directory:
    test = Path(directory) / 'regression.js'
    test.write_text(harness + script + (root / 'tests/sashiko-regression.js').read_text())
    subprocess.run([os.environ.get('SASHIKO_JSC', default_engine), str(test)], check=True)
