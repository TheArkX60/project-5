// Temporary diagnostic readout, shown only when the page is opened with ?debug on the end of the link.
// It shows which audio.js loaded, the audio state after each touch event, and what play() did.
// Remove this file and its one line in main.js once the iPhone first-tap issue is understood.
import { getDebugInfo } from './audio.js';

const panel = document.createElement('pre');
panel.style.cssText = 'position:fixed;left:4px;bottom:4px;z-index:99;margin:0;padding:6px;max-width:96vw;' +
  'font:11px/1.35 monospace;color:#9f9;background:rgba(0,0,0,.75);pointer-events:none;white-space:pre-wrap';
document.body.appendChild(panel);

const events = [];   // "event -> audio state" for the latest touch events, newest last
let count = 0;
function record(type) {
  count++;
  const stateNow = () => getDebugInfo().state;
  const row = { n: count, type, now: stateNow(), later: '?' };
  events.push(row);
  if (events.length > 8) events.shift();
  setTimeout(() => { row.later = stateNow(); }, 400);   // state 0.4 s after the event
}
for (const type of ['pointerdown', 'pointerup', 'touchend', 'click']) {
  document.addEventListener(type, () => record(type), true);
}

function draw() {
  const info = getDebugInfo();
  panel.textContent =
    `${info.build} | audio now: ${info.state}\n` +
    'event -> state at event / 0.4 s later\n' +
    events.map(e => `#${e.n} ${e.type}: ${e.now} / ${e.later}`).join('\n') + '\n' +
    'play():\n' + info.playLog.join('\n');
}
setInterval(draw, 200);
draw();
