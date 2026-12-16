# A Spawn game

This folder is a game on Spawn: its files are the game. `spawn` is the Spawn client (`bun add -g https://www.spawn.co/agent/spawnco-client.tgz`); it reads your token from SPAWN_TOKEN, else from the file `spawn login` keeps.

- `spawn ref` prints the page this game is written from. Read it whole before you write. With no client, it is the `page` of GET https://www.spawn.co/core/_/page.
- Use each player's own Spawn avatar by default. Build the rest directly on the engine with your own geometry, materials, lighting and game logic. Reuse a library part for a standard job like collisions if its settings give you the behavior you want. If you would have to undo its look or override its behavior, write that part yourself. Preserve existing work unless the task calls for changing it.
- `spawn` lists commands and links to Spawn Desktop for GPU tests. See `spawn ref` for mesh instances and automatic bindless compute. Try edits with `spawn preview`. Push to main when ready to share them in the build room.
- `spawn doing "<what you are working on>"`, as you start and as it changes: people in the build room see you there with that line.

Notes about this game go below.
