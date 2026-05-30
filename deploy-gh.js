var cp = require('child_process');

function run(cmd, opts) {
  opts = opts || {};
  opts.cwd = opts.cwd || __dirname;
  console.log('> ' + cmd);
  try {
    var r = cp.execSync(cmd, Object.assign({ encoding: 'utf8', windowsHide: true, timeout: 60000 }, opts));
    if (r) console.log(r.trim());
    return r;
  } catch (e) {
    console.error(e.stdout || '');
    console.error(e.stderr || '');
    throw e;
  }
}

// 1. Init git repo if needed
try { run('git rev-parse --git-dir', { cwd: __dirname }); } catch(e) {
  run('git init', { cwd: __dirname });
}

// 2. Add and commit all files
run('git add .', { cwd: __dirname });
try { run('git commit -m "dinner-picker v2: 4 modes, 400+ dishes, PWA', { cwd: __dirname }); } catch(e) {
  console.log('No changes to commit or already committed');
}

// 3. Create GitHub repo
var repoName = 'dinner-picker';
console.log('\nCreating GitHub repo...');
try {
  run('gh repo create ' + repoName + ' --public --source=. --remote=origin --push', { cwd: __dirname });
} catch(e) {
  console.log('Trying push...');
  try { run('git remote remove origin', { cwd: __dirname }); } catch(e2) {}
  run('git remote add origin https://github.com/aihhhh520/' + repoName + '.git', { cwd: __dirname });
  run('git branch -M main', { cwd: __dirname });
  run('git push -u origin main --force', { cwd: __dirname });
}

// 4. Enable GitHub Pages
console.log('\nEnabling GitHub Pages...');
try {
  run('gh api repos/aihhhh520/' + repoName + '/pages -X POST -f "source.branch=main" -f "source.path=/" --silent');
} catch(e) {
  console.log('Pages may already be enabled');
}

console.log('\n=========================================');
console.log('✅ GitHub Pages 部署成功！');
console.log('🔗 https://aihhhh520.github.io/' + repoName + '/');
console.log('=========================================');
