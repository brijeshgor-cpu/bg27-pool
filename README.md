# BG27 Pool

A 2D, top-down 8-ball pool game against a computer opponent (Alex). One HTML file, no build step: open `index.html` in a browser, on a phone or a desktop.

## Controls
- **Aim:** drag on the table; the cue points at your finger.
- **Fine aim:** drag the ridged wheel (bottom right) up or down.
- **Shoot:** slide the blue button to the right to set power, then let go. Slide back to the start to cancel.
- **Spin:** the cue-ball button (bottom left) sets follow, draw and side spin.
- **Ball in hand:** drag the cue ball.
- **Keyboard:** arrows aim (Shift for fine) and set power, and Space shoots.

## Physics
Units are SI, on a compact 1.52 × 0.76 m table with regulation 57.15 mm balls, stepped at 1,000 Hz.
- **Cloth:** sliding friction (μ 0.2) until the ball rolls, then rolling resistance (μ 0.01); side spin decays on its own.
- **Ball to ball:** restitution 0.95, with speed-dependent ball-to-ball friction, giving cut-induced throw (about 2°) and spin-induced throw.
- **Cushions:** speed-dependent restitution (0.86 down to 0.6); the contact point sits above the ball's centre and has friction, so english changes the rebound angle.
- **Cue strike:** tip offset up to half the ball's radius gives follow, draw and side spin, plus a small squirt.
- **Pockets:** shaped jaws, so balls can rattle out.

## Rules (8-ball)
- The first legally potted ball after the break decides solids or stripes.
- These are fouls, and give the opponent ball in hand anywhere: hitting the wrong ball first, no cushion after contact, or a scratch.
- Potting the 8 early, or fouling while potting it, loses the game. If the 8 goes down on the break, it is respotted.

## Computer opponent
For each candidate pot, it simulates the shot with the same physics engine, then scores the result: pot, foul, and position for the next shot. Easy, Medium and Hard change the search depth and the aim error.

## Tests
`node tests/physics.cjs` (needs Playwright) checks stun, cut, throw, draw, follow and the break.
