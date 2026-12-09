'use strict';

const screenPages = new Map();
const fitLayouts = new Map();
let fitFrame = 0;
const fitObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleFitScreens) : null;

function showFitPage(layout, index) {
  const page = Math.max(0, Math.min(index, layout.count - 1));
  layout.viewport.scrollLeft = page * layout.width;
  layout.viewport.scrollTop = 0;
  layout.previous.disabled = page === 0;
  layout.next.disabled = page === layout.count - 1;
  layout.label.textContent = `${page + 1} / ${layout.count}`;
  screenPages.set(layout.key, page);
}

function layoutFitScreen(layout) {
  const {root, viewport, content, controls} = layout;
  if (!root.isConnected) return;
  const modal = root.classList.contains('modal');
  if (modal) root.style.removeProperty('height');
  controls.hidden = true;
  content.classList.remove('fit-paged');
  content.removeAttribute('style');
  viewport.scrollLeft = 0;
  const natural = content.getBoundingClientRect().height;
  const available = viewport.clientHeight;
  const scale = natural ? Math.min(1, available / natural) : 1;
  layout.width = viewport.getBoundingClientRect().width;
  layout.count = 1;
  if (scale >= .80 || !layout.width || !available) {
    content.style.transform = `scale(${scale})`;
    if (modal && available && natural) root.style.height = `${Math.ceil(root.offsetHeight - available + natural * scale)}px`;
    showFitPage(layout, 0);
    return;
  }

  controls.hidden = false;
  content.classList.add('fit-paged');
  const height = viewport.clientHeight;
  const width = layout.width;
  const density = height < 300 ? .76 : .88;
  function applyColumns(zoom) {
    Object.assign(content.style, {
      zoom,
      height: `${Math.floor(height / zoom)}px`,
      width: `${width / zoom}px`,
      columnWidth: `${width / zoom}px`,
    });
  }
  applyColumns(density);
  // Keep the entire footprint of indivisible blocks on one page, including on short screens.
  const unbroken = [...content.querySelectorAll('button, input, select, tr, .blue-hero, .selected-player, .academy-player, .tile, .portrait-detail, .item, figure')];
  const largest = Math.max(height, ...unbroken.filter(node=>!node.closest('details:not([open])'))
    .map(node=>Math.max(0,...[...node.getClientRects()].map(rect=>rect.height))));
  if (largest > height) applyColumns(density * height / (largest + 2));
  layout.count = Math.max(1, Math.ceil((viewport.scrollWidth - 1) / width));
  controls.hidden = layout.count === 1;
  showFitPage(layout, screenPages.get(layout.key) ?? 0);
}

function scheduleFitScreens() {
  cancelAnimationFrame(fitFrame);
  fitFrame = requestAnimationFrame(() => {
    for (const [root, layout] of fitLayouts) {
      if (root.isConnected) layoutFitScreen(layout);
      else {
        fitObserver?.unobserve(root);
        fitLayouts.delete(root);
      }
    }
  });
}

function fitScreen(root, key) {
  if (!root) return;
  const viewport = document.createElement('div');
  viewport.className = 'fit-viewport';
  const content = document.createElement('div');
  content.className = 'fit-flow';
  const controls = document.createElement('nav');
  controls.className = 'fit-controls';
  controls.setAttribute('aria-label', 'Seitenwechsel');
  controls.innerHTML = '<button type="button" aria-label="Vorherige Seite">‹</button><output aria-live="polite"></output><button type="button" aria-label="Nächste Seite">›</button>';
  const [previous, label, next] = controls.children;
  const title = root.classList.contains('modal') ? root.firstElementChild : null;
  for (const node of [...root.childNodes]) if (node !== title) content.append(node);
  root.classList.add('fixed-fit');
  viewport.append(content);
  root.append(viewport, controls);
  const layout = {root, viewport, content, controls, previous, label, next, key, width:0, count:1};
  for (const element of fitLayouts.keys()) if (!element.isConnected) {
    fitObserver?.unobserve(element);
    fitLayouts.delete(element);
  }
  fitLayouts.set(root, layout);
  fitObserver?.observe(root);
  previous.onclick = () => showFitPage(layout, (screenPages.get(key) ?? 0) - 1);
  next.onclick = () => showFitPage(layout, (screenPages.get(key) ?? 0) + 1);
  viewport.addEventListener('focusin', event => revealFitElement(event.target));
  layoutFitScreen(layout);
}

function revealFitElement(element) {
  const layout = [...fitLayouts.values()].find(item => item.viewport.contains(element));
  if (!layout || layout.count < 2) return;
  const left = element.getBoundingClientRect().left - layout.viewport.getBoundingClientRect().left + layout.viewport.scrollLeft;
  showFitPage(layout, Math.floor((left + 1) / layout.width));
}

window.addEventListener('resize', scheduleFitScreens);
window.visualViewport?.addEventListener('resize', () => {
  const {height, scale} = window.visualViewport;
  if (scale === 1) document.documentElement.style.setProperty('--app-height', `${height}px`);
  scheduleFitScreens();
});
document.addEventListener('toggle', event => {
  if (!event.target.matches?.('details')) return;
  scheduleFitScreens();
  if (event.target.open) requestAnimationFrame(() => revealFitElement(event.target));
}, true);
for (const name of ['gesturestart','gesturechange']) {
  document.addEventListener(name, event => event.preventDefault(), {passive:false});
}
document.addEventListener('touchstart', event => {
  if (event.touches.length > 1) event.preventDefault();
}, {passive:false});
document.addEventListener('wheel', event => {
  if (event.ctrlKey || event.metaKey) event.preventDefault();
}, {passive:false});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && ['+','=','-','0'].includes(event.key)) event.preventDefault();
});
