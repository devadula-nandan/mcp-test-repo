import { spawn } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const isV11Only = process.argv.includes('--v11');
const isV12Only = process.argv.includes('--v12');

const allApps = [
  { name: 'v11 React', cwd: resolve(rootDir, 'v11/carbon-react'), port: 5171, v11: true, cmd: 'npx vite --port 5171' },
  { name: 'v11 Web Components', cwd: resolve(rootDir, 'v11/carbon-wc'), port: 5172, v11: true, cmd: 'npx vite --port 5172' },
  { name: 'v11 Plain HTML', cwd: resolve(rootDir, 'v11/carbon-html'), port: 5173, v11: true, cmd: 'npx vite --port 5173' },
  { name: 'v12 React', cwd: resolve(rootDir, 'v12/carbon-react'), port: 5181, v12: true, cmd: 'npx vite --port 5181' },
  { name: 'v12 Web Components', cwd: resolve(rootDir, 'v12/carbon-wc'), port: 5182, v12: true, cmd: 'npx vite --port 5182' },
  { name: 'v12 Angular', cwd: resolve(rootDir, 'v12/carbon-angular'), port: 5183, v12: true, cmd: 'npx ng serve --port 5183' }
];

const targetApps = allApps.filter((app) => {
  if (isV11Only) return app.v11;
  if (isV12Only) return app.v12;
  return true;
});

const children = [];

function cleanup() {
  for (const child of children) {
    if (!child.killed) {
      try {
        child.kill('SIGTERM');
      } catch {}
    }
  }
}

process.on('SIGINT', () => {
  cleanup();
  process.exit(0);
});

process.on('SIGTERM', () => {
  cleanup();
  process.exit(0);
});

process.on('exit', () => {
  cleanup();
});

async function start() {
  console.log(`Starting ${targetApps.length} Carbon applications...\n`);

  for (let i = 0; i < targetApps.length; i++) {
    const app = targetApps[i];
    console.log(`[${i + 1}/${targetApps.length}] Starting ${app.name} on http://localhost:${app.port}...`);

    const child = spawn(app.cmd, {
      cwd: app.cwd,
      stdio: 'inherit',
      shell: true,
      env: { ...process.env, PORT: String(app.port) }
    });

    children.push(child);

    child.on('error', (err) => {
      console.error(`[${app.name}] Error:`, err);
    });

    // Stagger starts to ensure clean, readable log output
    await new Promise((r) => setTimeout(r, 1000));
  }
}

start();
