# Parallel Earth

[Play in your browser](https://parallel.ayushojha.com/) · [Explore the atlas](https://parallel.ayushojha.com/atlas.html)

An action RPG about three broken timelines. Hunt raptors, recover stolen manuscripts and confront a mothership in orbit. Giving the shards away heals you over time. Keeping them makes your next attacks stronger.

## Play

Walk with WASD or the arrow keys. Press E near Mira, follow the gold arrow, hold Space to strike, press Q to blast nearby enemies and Shift to dash. On mobile, use the stick and action buttons. Select the world name to switch realms or replay a cutscene. Atlas lets you compare two fictional histories at the same moment.

## Run locally

Serve the repository with any static HTTP server. For example, run `python -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/. No build or credentials required.

## Build notes

Built for the Fireworks Ultra-fast Buildathon using Codex and build-time requests to Fireworks Nexus Auto. Ultra-fast supplied JavaScript drafts for animated characters, terrain, globe projection, route interpolation and story scripts. The game runs entirely in the browser. The Nexus credential and private proof are excluded.

Gameplay and cinematics use 2D canvas. The 3D button opens a separate real-time ray-marched knight scene. That preview and the atlas use WebGL 2. The globe uses [NASA Blue Marble imagery](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/). Progress is local to this browser. The game and branching stories are fiction. The three quests share the same combat mechanics.
