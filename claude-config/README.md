# Claude Code settings for sessions that start in /home/user

Spawn refuses a `.claude` folder inside a game, so these live here. To install in a new container:

    mkdir -p /home/user/.claude && cp -r /home/user/test/claude-config/hooks /home/user/test/claude-config/settings.json /home/user/.claude/

- Deny rules: force-pushes, `git reset --hard`, reading the Spawn token file, and editing these settings or `spawn-bfg/tools/check.sh`. `spawn publish` is not denied (owner, 23 Dec): run it when the owner asks, never otherwise.
- Stop hook (cloud sessions only): runs `QUICK=1 tools/check.sh` in spawn-bfg (about a second) when code changed since the last pass, sends Claude back to fix a failure, and gives up after three tries. The full check runs once per batch of tasks, not here.
