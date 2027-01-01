# Scott's Game

A game my brother Scott had me build when I was 13. It ran on a Commodore 64, written in BASIC, using the C64 character set.

Decades later, I described it from memory to two AI models: Muse and Gemma 4 12B QAT (running locally) starting with the same prompt. Each rebuilt it for the browser. Both versions are in this repo. Muse opted for a modern look and feel with cross-platform support while Gemma opted for the strictly retro experience.

## The game

A bordered, blank screen. A ball (character 81 or 87) in the center. An X (character 86) at a random location.

- Press an arrow key and the ball moves in that direction — only vertically or horizontally.
- **There is no friction in the world of Scott's Game.** Once moving, the ball moves forever until it hits an obstacle: the border, a block, or the X. Any of them bounces it back the way it came.
- Hit the X and it turns into a block (character 102). Another X appears somewhere else.
- You can switch "lanes" at any time by pressing an arrow key, which is how you line up with the next X.

That's it. That's the game. The screen gradually fills with blocks, your own blocks start cutting lanes in half, and maneuvering gets harder until you're boxed in.

## The two versions

|  | [`muse/`](muse/) | [`gemma/`](gemma/) |
| --- | --- | --- |
| Look | Commodore blue color scheme, captured and updated | Black and white |
| Movement | Smooth | Blocky, cell-to-cell, like a BASIC loop |
| Extras | Touch pad, swipe, WASD, score HUD, pause, optional blips | Keeps it spare |
| Feel | More complete, more modern | More authentically retro |

Muse's version also has one deliberate deviation from the original, added after playtesting: the ball speeds up a little with each point (starting at 8.5 cells/sec, +0.12 per block, capped at 18). The original, as far as anyone remembers, did not do this. Blame modern hardware.

## Running it

Muse's version is a single self-contained HTML file. Gemma's is Javascript embedded in HTML. Open `muse/scotts-game.html` or `gemma/index.html` in a browser to play.

## Credits

- Game design: Scott, who presumably knew exactly what he was doing.
- Original BASIC implementation: Jeff, age 13.
- Browser versions: Muse and Gemma, from Jeff's description.
