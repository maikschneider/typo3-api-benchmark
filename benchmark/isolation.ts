import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Contender } from './contenders';

// APIs that change every request of the install (global hooks, XCLASSes) are not installed by
// default. activate() adds one for its own measurement phase; deactivate() restores composer.json,
// composer.lock and the site config from git, so uncommitted changes to those files are lost.

const root = join(import.meta.dir, '..');
const siteConfigPath = 'config/sites/main/config.yaml';
const siteConfig = join(root, siteConfigPath);

const run = (...cmd: string[]): void => {
  const result = Bun.spawnSync(cmd, { cwd: root, stderr: 'pipe', stdout: 'pipe' });
  if (result.exitCode !== 0) {
    throw new Error(`${cmd.join(' ')} failed:\n${result.stderr.toString()}`);
  }
};

// With Mutagen, files changed on the host reach the container with a delay, so a composer run
// right after a host-side write would still see the old file. Writing the same content inside
// the container as well makes it independent of the sync, which can also stall for hours.
const write = (path: string, content: string): void => {
  writeFileSync(join(root, path), content);
  const result = Bun.spawnSync(['ddev', 'exec', 'sh', '-c', `cat > ${path}`], { cwd: root, stdin: Buffer.from(content), stderr: 'pipe', stdout: 'pipe' });
  if (result.exitCode !== 0) {
    throw new Error(`Writing ${path} in the container failed:\n${result.stderr.toString()}`);
  }
};

const committed = (path: string): string => {
  const result = Bun.spawnSync(['git', 'show', `HEAD:${path}`], { cwd: root, stderr: 'pipe', stdout: 'pipe' });
  if (result.exitCode !== 0) {
    throw new Error(`git show HEAD:${path} failed:\n${result.stderr.toString()}`);
  }
  return result.stdout.toString();
};

const packageName = (requirement: string): string => requirement.split(':')[0];

const isInstalled = (requirement: string): boolean =>
  Bun.spawnSync(['ddev', 'composer', 'show', packageName(requirement)], { cwd: root, stderr: 'pipe', stdout: 'pipe' }).exitCode === 0;

const isProd = (): boolean => existsSync(join(root, '.ddev/php/zz-bench-prod.ini'));
const composerFlags = (): string[] => (isProd() ? ['--update-no-dev', '--classmap-authoritative'] : []);

function refresh(contender: Contender): void {
  for (const dir of contender.isolated?.cacheDirs ?? []) {
    rmSync(join(root, dir), { recursive: true, force: true });
  }
  run('ddev', 'exec', 'vendor/bin/typo3', 'extension:setup');
  run('ddev', 'exec', 'vendor/bin/typo3', 'cache:flush');
  // OPcache does not revalidate files in prod mode, so added and removed classes need a fresh PHP.
  if (isProd()) {
    run('ddev', 'restart');
  }
}

function addUnder(yaml: string, key: string, lines: string[]): string {
  const missing = lines.filter((line) => !yaml.includes(line));
  if (missing.length === 0) return yaml;
  return yaml.replace(new RegExp(`^${key}:.*$`, 'm'), (match) => [match.replace(/\s*\{\s*\}\s*$/, ''), ...missing.map((line) => `  - ${line}`)].join('\n'));
}

export function activate(contender: Contender): void {
  if (!contender.isolated) return;
  console.error(`Installing ${contender.label} for its own phase`);
  run('ddev', 'composer', 'require', '--no-interaction', ...composerFlags(), ...contender.isolated.packages);
  let yaml = readFileSync(siteConfig, 'utf8');
  yaml = addUnder(yaml, 'imports', contender.isolated.siteImports);
  yaml = addUnder(yaml, 'dependencies', contender.isolated.siteDependencies);
  write(siteConfigPath, yaml);
  refresh(contender);
}

export function deactivate(contender: Contender): void {
  if (!contender.isolated) return;
  console.error(`Removing ${contender.label} again`);
  for (const path of ['composer.json', 'composer.lock', siteConfigPath]) {
    write(path, committed(path));
  }
  run('ddev', 'composer', 'install', '--no-interaction', ...(isProd() ? ['--no-dev', '--classmap-authoritative'] : []));
  const leftover = contender.isolated.packages.filter(isInstalled);
  if (leftover.length > 0) {
    throw new Error(`${contender.label} is still installed after its phase: ${leftover.map(packageName).join(', ')}`);
  }
  refresh(contender);
}
