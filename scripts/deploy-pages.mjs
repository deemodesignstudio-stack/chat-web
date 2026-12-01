/*
 * GitHub Pages 배포: dist/ 를 빌드해서 gh-pages 브랜치에 올린다.
 *   npm run deploy
 *
 * - 404.html = index.html 복사본 → /chat-web/search 같은 주소로 바로 들어오거나
 *   새로고침해도 앱이 뜬다 (SPA 경로 처리).
 * - .nojekyll → GitHub Pages가 Jekyll 처리를 건너뛴다.
 * - gh-pages 브랜치는 배포 결과물만 담는 브랜치라 매번 새로 만들어 강제 push 한다.
 */
import { execSync } from 'node:child_process';
import { copyFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const run = (cmd, cwd = process.cwd()) => execSync(cmd, { cwd, stdio: 'inherit' });
const out = (cmd) => execSync(cmd, { encoding: 'utf8' }).trim();

const remote = out('git remote get-url origin');
const source = out('git rev-parse --short HEAD');
const dist = join(process.cwd(), 'dist');

run('npm run build');
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
writeFileSync(join(dist, '.nojekyll'), '');

rmSync(join(dist, '.git'), { recursive: true, force: true });
run('git init -q -b gh-pages', dist);
run('git add -A', dist);
run(`git -c user.name="${out('git config user.name')}" -c user.email="${out('git config user.email')}" commit -q -m "deploy: main@${source}"`, dist);
run(`git push -f "${remote}" gh-pages`, dist);
rmSync(join(dist, '.git'), { recursive: true, force: true });

console.log(`\n배포 완료: main@${source} → gh-pages`);
