// Runs after `next build` (npm "postbuild").
//
// On Windows, Next.js 16.5 writes the router's prefetch files as folders, for example
//   out/contact/__next.contact/__PAGE__.txt
// because a backslash in the segment path is treated as a folder separator. The browser asks for
//   out/contact/__next.contact.__PAGE__.txt
// so every in-app link prefetch gets a 404. This script flattens those folders into the file names
// the browser expects. On macOS/Linux there is nothing to fix and it does nothing.
import fs from 'node:fs';
import path from 'node:path';

const out = path.join(process.cwd(), 'out');
if (!fs.existsSync(out)) process.exit(0);

let moved = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) flatten(full, dir, entry.name);
    else if (entry.name !== '_next' && entry.name !== 'assets') walk(full);
  }
}
// out/x/__next.a/b/c.txt  ->  out/x/__next.a.b.c.txt
function flatten(folder, parent, prefix) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(full, parent, name);
    else {
      fs.renameSync(full, path.join(parent, name));
      moved++;
    }
  }
  fs.rmdirSync(folder);
}
walk(out);
if (moved) console.log(`fix-export-windows: renamed ${moved} prefetch files`);
