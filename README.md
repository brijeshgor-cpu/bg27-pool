# BG27 Pool

A 2D, top-down 8-ball pool game against a computer opponent (Alex). One HTML file, no build step: open `index.html` in a browser, on a phone or a desktop.

## Game modes
The game opens on a home screen. The logo button in the header returns to it, and an unfinished game can be continued from there.
- **Quick match:** 8-ball against Alex at the difficulty set in Settings.
- **Tournament:** an 8-player knockout against computer players of rising skill. The quarter-finals and semi-finals are first to 2 frames, the final first to 3. Other matches are simulated by player rating. Progress is saved.
- **Daily challenge:** the same seeded layout for everyone each day, with 6–8 balls and par = balls + 2. Pot them all in any order. A scratch costs a shot. Golf-style result (birdie, par, bogey), your best score, a daily streak, and Copy result.
- **Practice:** a full rack, cue ball in hand, no fouls. Undo, re-rack, and drag any ball to set up a shot.

## Controls
- **Aim:** drag on the table; the cue points at your finger.
- **Fine aim:** drag the ridged wheel (bottom right) up or down.
- **Shoot:** slide the blue button to the right to set power, then let go. Slide back to the start to cancel.
- **Spin:** the cue-ball button (bottom left) sets follow, draw and side spin.
- **Ball in hand:** drag the cue ball.
- **Keyboard:** arrows aim (Shift for fine) and set power, and Space shoots.

## Physics
Units are SI, on a compact 1.52 × 0.76 m table with regulation 57.15 mm balls, stepped at 1,000 Hz.
- **Cloth:** sliding friction (μ 0.2) until the ball rolls, then rolling resistance (μ 0.0085) plus a small drag that grows with speed (cloth deformation). Side spin decays on its own.
- **Ball to ball:** restitution 0.95, with speed-dependent ball-to-ball friction, giving cut-induced throw (about 2–3°) and spin transfer.
- **Cushions:** contact is integrated in small impulse steps, after Mathavan et al. (2010). The nose touches above the ball's centre, friction acts at the cushion and at the table, and restitution falls with impact speed. A rolling ball comes back at 86% of its speed at 0.5 m/s, falling to 69% at 5 m/s, and english bends the rebound as on a real table.
- **Pockets:** a ball drops only when its centre passes over the hole. The corner jaws narrow slightly, so jaw hits can rattle out.
- **Cue:** power runs from 0.15 to 8 m/s on a curve. Off-centre hits make the ball go slower than a centre hit at the same power, using the real cue-to-ball mass ratio. Side spin adds a small squirt.

## Rules (8-ball)
- The first legally potted ball after the break decides solids or stripes.
- These are fouls, and give the opponent ball in hand anywhere: hitting the wrong ball first, no cushion after contact, or a scratch.
- Potting the 8 early, or fouling while potting it, loses the game. If the 8 goes down on the break, it is respotted.

## Computer opponent
For each candidate pot, it simulates the shot with the same physics engine, then scores the result: pot, foul, and position for the next shot. Easy, Medium and Hard change the search depth and the aim error.

## Tests
`node tests/physics.cjs` (needs Playwright) checks stun, cut, throw, draw, follow and the break.
