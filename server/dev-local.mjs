import { spawn } from 'node:child_process';

const processes = [];
let stopping = false;

function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const child of processes) {
    if (child.exitCode === null && !child.killed) child.kill('SIGTERM');
  }
}

function launch(args) {
  const child = spawn(process.execPath, args, { stdio: 'inherit' });
  processes.push(child);
  child.once('error', error => {
    console.error(error.message);
    stop(1);
  });
  child.once('exit', code => stop(code ?? 1));
}

process.once('SIGINT', () => stop(0));
process.once('SIGTERM', () => stop(0));
launch(['--env-file-if-exists=.env.local', 'server/main.ts']);
launch(['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', '--port', '3296']);
