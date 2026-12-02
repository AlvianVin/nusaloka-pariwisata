import { spawn, execFileSync } from 'child_process';
import fs from 'fs';
import net from 'net';

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

const PG_CTL = 'D:\\postgresql\\pgsql\\bin\\pg_ctl.exe';
const PG_DATA = 'D:\\postgresql\\data';
const PG_LOG = 'D:\\postgresql\\postgres.log';

function isPortOpen(port, host = '127.0.0.1') {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(800);
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('timeout', () => {
      socket.destroy();
      resolve(false);
    });
    socket.once('error', () => {
      resolve(false);
    });
    socket.connect(port, host);
  });
}

async function ensureLocalPostgresRunning() {
  if (await isPortOpen(5432)) {
    return;
  }

  if (isWin && fs.existsSync(PG_CTL) && fs.existsSync(PG_DATA)) {
    console.log('Menyalakan PostgreSQL lokal di D:\\postgresql...');
    try {
      execFileSync(PG_CTL, ['-D', PG_DATA, '-l', PG_LOG, '-w', 'start'], {
        stdio: 'inherit',
      });
    } catch (err) {
      console.warn('Gagal menyalakan PostgreSQL lokal otomatis:', err.message);
    }
  }
}

await ensureLocalPostgresRunning();

const server = spawn(npmCmd, ['run', 'dev', '--prefix', 'server'], {
  stdio: 'inherit',
  shell: isWin,
});

const client = spawn(npmCmd, ['run', 'dev', '--prefix', 'client'], {
  stdio: 'inherit',
  shell: isWin,
});

function shutdown() {
  server.kill();
  client.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
