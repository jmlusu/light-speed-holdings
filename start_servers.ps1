param($port1, $port2)
$node = "C:\Program Files\nodejs\node.exe"
$project = "C:\Users\jmlus\light-speed-holdings"

# Start preview server on port 1440
& $node --no-warnings <<'EOF'
import { spawn } from 'child_process';
const proc1 = spawn('vite', ['preview', '--host', '0.0.0.0', '--port', '1440', '--strictPort'], {
  cwd: project,
  stdio: 'inherit',
  shell: true
});
proc1.on('exit', (code) => { process.exit(code); });
EOF

# Start dev server on port 1441
const proc2 = spawn('vite', ['--mode', 'dev', '--host', '0.0.0.0', '--port', '1441', '--strictPort'], {
  cwd: project,
  stdio: 'inherit',
  shell: true
});
proc2.on('exit', (code) => { process.exit(code); });
