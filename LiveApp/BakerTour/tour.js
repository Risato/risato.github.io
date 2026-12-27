/*
  Adds a camp map, photo strip, toolbar and slideshow around the Pannellum tour.
  The tour itself (scenes, arrows, map positions) is in tour-config.js.

  1. Page layout
  2. Moving between scenes
  3. Toolbar buttons
  4. Turning and slideshow
  5. Photo strip
  6. Camp map
  7. Hidden scene and snow
  8. Start
*/
{
const $ = selector => document.querySelector(selector);
const { scenes, default: settings } = viewer.getConfig();
const sceneIds = Object.keys(scenes).filter(id => !scenes[id].hidden);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let current = settings.firstScene;


/* ---------- 1. Page layout ---------- */

const ICONS = {
  turn: 'M7 20V9a5 5 0 0 1 10 0v7M13 12l4 4 4-4',
  back: 'M19 12H5M11 6l-6 6 6 6',
  compass: 'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M12 12L7.500 4.500M12 12l4.500-7.500',
  zoomOut: 'M5 12h14',
  zoomIn: 'M5 12h14M12 5v14',
  spin: 'M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5',
  play: 'M8 5l11 7-11 7z',
  fullscreen: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
const toolButton = (name, label) => `<button id="${name}" title="${label}">${icon(name)}</button>`;

$('#panorama').insertAdjacentHTML('beforebegin', `
  <main id="stage">
    <canvas id="snow" hidden></canvas>
    <button id="minimap" title="Open the camp map"><span inert></span></button>
    <button id="turn">${icon('turn')}<span></span></button>
    <div id="toolbar">
      ${toolButton('back', 'Back to the previous place')}
      ${toolButton('compass', 'Back to opening view')}
      ${toolButton('zoomOut', 'Zoom out')}
      ${toolButton('zoomIn', 'Zoom in')}
      ${toolButton('spin', 'Auto-rotate')}
      ${toolButton('play', 'Play the tour')}
      ${toolButton('fullscreen', 'Full screen')}
    </div>
    <section id="map" aria-label="Camp map" hidden>
      <header><h2>Camp map</h2><button id="closeMap">Close map</button></header>
      <div id="mapView"></div>
      <p>Map only demonstrates relative position and is not to scale. Original tour developed in 2011. R. Satomi</p>
    </section>
  </main>
  <nav id="strip" aria-label="Scenes"></nav>
`);
$('#stage').prepend($('#panorama'));


/* ---------- 2. Moving between scenes ---------- */

let loading = false;
let queued = null;      // a scene asked for while another was still loading
let visited = [];       // where you've been and which way you faced, for the Back button
let lastView = null;
let goingBack = false;

function goTo(id, view = {}) {
  if (!scenes[id]) return;
  if (loading) { queued = [id, view]; return; }
  loading = true;
  viewer.loadScene(id, view.pitch, view.yaw);
}

function goBack() {
  if (!visited.length) return;
  stopMoving();
  goingBack = true;
  const view = visited.pop();
  goTo(view.id, view);
}

viewer.on('scenechange', id => {
  loading = true;
  if (lastView && lastView.id !== id && !goingBack) visited.push(lastView);
  goingBack = false;
  current = id;
  history.replaceState(null, '', '#' + id);
  updateButtons();
  updateStrip();
  updateMaps();
});

viewer.on('load', () => {
  loading = false;
  if (queued) {
    goTo(...queued);
    queued = null;
    return;
  }
  fitPhoto();
  setSpinning(spinning);
  scheduleNextSlide();
  showSnow(scenes[current].snow);
  makeArrowsAccessible();
  preloadNeighbors();
});

viewer.on('error', () => { loading = false; });

// Let people reach the arrows with the Tab key
function makeArrowsAccessible() {
  for (const { div, text } of scenes[current].hotSpots || []) {
    div.tabIndex = 0;
    div.setAttribute('role', 'button');
    div.setAttribute('aria-label', text);
    div.onkeydown = event => { if (event.key === 'Enter') div.click(); };
  }
}

// Fetch the photos one step away, so the next move is quick
function preloadNeighbors() {
  for (const { sceneId } of (scenes[current].hotSpots || []).slice(0, 3)) {
    if (sceneId) new Image().src = scenes[sceneId].panorama;
  }
}

// Anything marked data-scene (strip photos, map places) opens that scene
document.addEventListener('click', event => {
  const link = event.target.closest('[data-scene]');
  if (!link) return;
  setPlaying(false);
  $('#map').hidden = true;
  goTo(link.dataset.scene);
});


/* ---------- 3. Toolbar buttons ---------- */

let zoomed = false;     // true once the visitor picks their own zoom

const isFullCircle = () => (scenes[current].haov || 360) === 360;

function updateButtons() {
  const previous = visited.at(-1);
  $('#back').disabled = !previous;
  if (previous) $('#back').title = 'Back to ' + scenes[previous.id].title;
  // A photo that isn't a full circle has nothing behind you, so its button goes back instead
  $('#turn').hidden = !isFullCircle() && !previous;
  $('#turn span').textContent = isFullCircle() ? 'Turn around' : 'Go back';
}

// Pannellum narrows the view so the photo always fills the screen
function fitPhoto() {
  zoomed = false;
  viewer.resize();
  viewer.setHfov(scenes[current].hfov || settings.hfov, false);
}

function zoomBy(degrees) {
  zoomed = true;
  viewer.setHfov(viewer.getHfov() + degrees);
}

$('#back').onclick = goBack;
$('#zoomIn').onclick = () => zoomBy(-15);
$('#zoomOut').onclick = () => zoomBy(15);

$('#turn').onclick = () => {
  if (!isFullCircle()) return goBack();
  stopMoving();
  const yaw = viewer.getYaw();
  viewer.setYaw(yaw > 0 ? yaw - 180 : yaw + 180);
};

$('#compass').onclick = () => {
  stopMoving();
  const { pitch = 0, yaw = 0, hfov = settings.hfov } = scenes[current];
  viewer.lookAt(pitch, yaw, hfov);
};

$('#fullscreen').hidden = !document.fullscreenEnabled;
$('#fullscreen').onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else $('#stage').requestFullscreen();
};

$('#stage').addEventListener('wheel', () => { zoomed = true; }, { passive: true });

new ResizeObserver(() => {
  if (!viewer.isLoaded()) return;
  if (zoomed) viewer.resize();
  else fitPhoto();
}).observe($('#stage'));


/* ---------- 4. Turning and slideshow ---------- */

const SECONDS_PER_SLIDE = 14;
let spinning = !reducedMotion;
let playing = false;
let slideTimer;

function setSpinning(on) {
  spinning = on;
  $('#spin').setAttribute('aria-pressed', on);
  if (!viewer.isLoaded()) return;
  if (on) viewer.startAutoRotate(-3);
  else viewer.stopAutoRotate();
}

function setPlaying(on) {
  playing = on;
  $('#play').setAttribute('aria-pressed', on);
  scheduleNextSlide();
}

function scheduleNextSlide() {
  clearTimeout(slideTimer);
  if (!playing) return;
  const next = sceneIds[(sceneIds.indexOf(current) + 1) % sceneIds.length];
  slideTimer = setTimeout(() => goTo(next), SECONDS_PER_SLIDE * 1000);
}

function stopMoving() {
  setPlaying(false);
  setSpinning(false);
}

$('#spin').onclick = () => setSpinning(!spinning);
$('#play').onclick = () => {
  if (playing) return stopMoving();
  setPlaying(true);
  setSpinning(!reducedMotion);
};
viewer.on('mousedown', stopMoving);
viewer.on('touchstart', stopMoving);


/* ---------- 5. Photo strip ---------- */

// photos/bridge.webp has its thumbnail in thumbs/bridge.jpg, unless the scene names another
const thumbnail = ({ thumbnail, panorama }) => thumbnail || panorama.replace('photos/', 'thumbs/').replace(/\.\w+$/, '.jpg');

$('#strip').innerHTML = sceneIds.map(id => `
  <button data-scene="${id}" title="${scenes[id].title}" style="background-image: url(${thumbnail(scenes[id])})">
    <span>${scenes[id].title}</span>
  </button>`).join('');

function updateStrip() {
  for (const photo of $('#strip').children) {
    const selected = photo.dataset.scene === current;
    photo.setAttribute('aria-current', selected);
    if (selected) $('#strip').scrollLeft = photo.offsetLeft - ($('#strip').clientWidth - photo.clientWidth) / 2;
  }
}


/* ---------- 6. Camp map ---------- */

const places = sceneIds.filter(id => scenes[id].map);
const seen = new Set();

// Every link between two places. Sorting the names makes A-B and B-A match, so each is kept once.
const links = places.flatMap(from => scenes[from].hotSpots.map(({ sceneId: to }) => [from, to]))
  .filter(([, to]) => places.includes(to))
  .map(link => link.sort().join(' '));
const paths = [...new Set(links)].map(link => link.split(' '));

const xs = places.map(id => scenes[id].map[0]);
const ys = places.map(id => scenes[id].map[1]);

// The full map: a frame around every place, with room for the labels
const left = Math.min(...xs) - 75;
const top = Math.min(...ys) - 25;
const FULL_FRAME = [left, top, Math.max(...xs) + 85 - left, Math.max(...ys) + 60 - top];

// The minimap: centred on the first scene, and zoomed out when you're far from it
function minimapFrame() {
  const [centerX, centerY] = scenes[settings.firstScene].map;
  const shape = 1.63;     // width compared to height
  const widthToReach = ([x, y]) => 2.2 * Math.max(Math.abs(x - centerX), Math.abs(y - centerY) * shape);
  const closeUp = 840;
  const here = scenes[current].map;
  const width = !here || widthToReach(here) < closeUp ? closeUp : Math.max(...places.map(id => widthToReach(scenes[id].map)));
  return [centerX - width / 2, centerY - width / shape / 2, width, width / shape];
}

// Splits a name into two lines at the space nearest its middle
function twoLines(name) {
  const spaces = [...name.matchAll(/ /g)].map(match => match.index);
  if (name.length < 12 || !spaces.length) return [name];
  const middle = name.length / 2;
  const split = spaces.reduce((best, space) => Math.abs(space - middle) < Math.abs(best - middle) ? space : best);
  return [name.slice(0, split), name.slice(split + 1)];
}

// Both maps are the same drawing. tour.css hides the labels and north arrow on the small one.
function drawMap([left, top, width, height], dotSize, coneSize) {
  const lines = paths.map(path => `<polyline points="${path.map(id => scenes[id].map).join(' ')}"/>`);

  const dots = places.map(id => {
    const { title, map: [x, y] } = scenes[id];
    const state = id === current ? 'here' : seen.has(id) ? 'seen' : '';
    const label = twoLines(title).map((line, i) => `<text y="${25 + i * 17}">${line}</text>`).join('');
    return `<g class="place ${state}" transform="translate(${x} ${y})" data-scene="${id}" tabindex="0" role="button" aria-label="${title}">
      <circle class="touch-area" r="26"/><circle class="dot" r="${state === 'here' ? dotSize * 1.5 : dotSize}"/>${label}</g>`;
  });

  return `<svg viewBox="${left} ${top} ${width} ${height}" style="--line: ${dotSize / 3}">
    ${lines.join('')}
    <path class="cone" data-size="${coneSize}"/>
    ${dots.join('')}
    <g class="north" transform="translate(${left + 45} ${top + height - 70})"><path d="M0 0l16 52-16-11-16 11z"/><text y="-12">N</text></g>
  </svg>`;
}

function updateMaps() {
  seen.add(current);
  const frame = minimapFrame();
  const width = frame[2];
  $('#minimap span').innerHTML = drawMap(frame, width / 100, width / 7.6);
  $('#mapView').innerHTML = drawMap(FULL_FRAME, 8, 62);
}

// The yellow cone shows which way you're facing. Angles run clockwise from north.
function drawCones(heading, width) {
  if (!scenes[current].map) return;
  const [x, y] = scenes[current].map;
  for (const cone of document.querySelectorAll('.cone')) {
    const size = Number(cone.dataset.size);
    const edge = degrees => {
      const angle = degrees * Math.PI / 180;
      return `${x + size * Math.sin(angle)} ${y - size * Math.cos(angle)}`;
    };
    cone.setAttribute('d', `M${x} ${y}L${edge(heading - width / 2)}A${size} ${size} 0 0 1 ${edge(heading + width / 2)}Z`);
  }
}

$('#minimap').onclick = () => {
  stopMoving();
  $('#map').hidden = false;
  $('#mapView .here')?.scrollIntoView({ block: 'center', inline: 'center' });
  $('#closeMap').focus();
};
$('#closeMap').onclick = () => { $('#map').hidden = true; };
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') $('#map').hidden = true;
  if (event.key === 'Enter' && event.target.matches('.place')) {
    event.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});

// Keeps the compass and cones pointing the way you're looking
function followView() {
  if (viewer.isLoaded()) {
    lastView = { id: current, pitch: viewer.getPitch(), yaw: viewer.getYaw() };
    const heading = lastView.yaw + (scenes[current].northOffset || 0);
    $('#compass svg').style.transform = `rotate(${heading}deg)`;
    drawCones(heading, viewer.getHfov());
  }
  requestAnimationFrame(followView);
}


/* ---------- 7. Hidden scene and snow ---------- */

// "clickAreas" in tour-config.js: clicking that part of the photo opens a scene. Dragging doesn't count.
let pressedAt = null;

$('#panorama').addEventListener('pointerdown', event => {
  pressedAt = [event.clientX, event.clientY];
}, true);

$('#panorama').addEventListener('pointerup', event => {
  if (loading || !pressedAt || event.target.closest('.pnlm-hotspot')) return;
  const dragged = Math.hypot(event.clientX - pressedAt[0], event.clientY - pressedAt[1]) > 8;
  if (dragged) return;
  const [pitch, yaw] = viewer.mouseEventToCoords(event);
  const between = (value, [low, high]) => value >= low && value <= high;
  const area = (scenes[current].clickAreas || []).find(area => between(pitch, area.pitch) && between(yaw, area.yaw));
  if (area) goTo(area.sceneId);
}, true);

let snowing = false;
const flakes = Array.from({ length: 130 }, () => ({ x: Math.random(), y: Math.random(), size: 1 + Math.random() * 2.5 }));

function showSnow(on) {
  const wasSnowing = snowing;
  snowing = Boolean(on) && !reducedMotion;
  $('#snow').hidden = !snowing;
  if (snowing && !wasSnowing) drawSnow(0);
}

function drawSnow(time) {
  if (!snowing) return;
  const canvas = $('#snow');
  const pen = canvas.getContext('2d');
  canvas.width = canvas.clientWidth;      // also clears the last frame
  canvas.height = canvas.clientHeight;
  pen.fillStyle = 'white';
  for (const flake of flakes) {
    flake.y = (flake.y + flake.size * 0.0006) % 1;
    const sway = Math.sin(time / 1800 + flake.size * 9) * 0.012;
    pen.beginPath();
    pen.arc((flake.x + sway) * canvas.width, flake.y * canvas.height, flake.size, 0, 2 * Math.PI);
    pen.fill();
  }
  requestAnimationFrame(drawSnow);
}


/* ---------- 8. Start ---------- */

// Open the scene named in the address, such as #bridge, or the first one
const sceneInAddress = () => location.hash.slice(1);
addEventListener('hashchange', () => { if (sceneInAddress() !== current) goTo(sceneInAddress()); });

if (reducedMotion) settings.sceneFadeDuration = 0;
followView();
goTo(sceneInAddress() in scenes ? sceneInAddress() : settings.firstScene);
}
