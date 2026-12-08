import json, subprocess, sys
from pathlib import Path
ROOT = Path.cwd()
def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)
def main():
    base = sys.argv[1] if len(sys.argv)>1 else 'origin/main'
    # Read policy from trusted base, not the proposed change.
    project = json.loads(git('show', f'{base}:factory/project.json'))
    policy = json.loads(git('show', f'{base}:factory/policy.json'))
    if not project.get('configured'):
        raise SystemExit('Configure project on trusted base first')
    paths = set(git('diff','--no-renames','--name-only','-z',base,'--').decode().split('\0'))
    paths.update(git('ls-files','--others','--exclude-standard','-z').decode().split('\0'))
    paths.discard('')
    def matches(path, rule):
        return path.startswith(rule) if rule.endswith('/') else path == rule
    bad = [p for p in paths if any(matches(p,x) for x in policy['protectedPaths']) or not any(matches(p,x) for x in project['allowedPaths'])]
    if bad:
        raise SystemExit('Blocked paths: '+repr(sorted(bad)))
    print('Path policy PASS:', len(paths), 'changed paths; tests and review still required')
if __name__ == '__main__': main()
