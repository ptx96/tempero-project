import { initLichens } from './lichens';

const root = document.documentElement;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const readingDial = document.querySelector<SVGSVGElement>('#dial')!;
const pageDial = document.querySelector<SVGSVGElement>('#page-dial')!;
const readingValue = document.querySelector('#reading-value')!;
const readingDescription = document.querySelector('#reading-description')!;
const pageValue = document.querySelector('#page-value')!;
const pageDescription = document.querySelector('#page-description')!;
const levelButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-level]')];
const levelOptions = [...document.querySelectorAll<HTMLButtonElement>('.reading-knob [data-level]')];
const pageLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-page]')];
const pageOptions = [...document.querySelectorAll<HTMLAnchorElement>('.page-knob [data-page]')];
const pages = pageOptions.map((link) => document.getElementById(link.hash.slice(1))!);
const dockNext = document.querySelector<HTMLAnchorElement>('.dock-next')!;
const sheet = document.querySelector<HTMLElement>('#reading-sheet')!;
const sheetToggle = document.querySelector<HTMLButtonElement>('.dock-reading')!;
const stage = document.querySelector<HTMLElement>('.stage')!;
const pads = stage.querySelector<HTMLElement>('.pads')!;
const topicButtons = [...pads.querySelectorAll<HTMLButtonElement>('.pad')];
const subject = document.querySelector<HTMLSelectElement>('#f-amb')!;
const wide = matchMedia('(min-width: 1181px)');
const lichens = initLichens(stage, topicButtons, pages, wide);

let readingLevel = Number(root.dataset.reading ?? 0);
let activePage = -1;
let openTopic: HTMLButtonElement | undefined;

function updateDial(dial: SVGSVGElement, index: number) {
  dial.style.setProperty('--angle', `${index * 60 - 90}deg`);
  dial.querySelectorAll('.tick').forEach((tick, i) => tick.classList.toggle('active', i === index));
}

function pointOnDial(dial: SVGSVGElement, event: PointerEvent) {
  const rect = dial.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height * 64 / 98;
  if (y > 0) return x < 0 ? 0 : 3;
  return Math.round((Math.atan2(x, -y) / Math.PI + .5) * 3);
}

function setLevel(index: number, save = true) {
  const previous = readingLevel;
  readingLevel = Math.max(0, Math.min(index, levelOptions.length - 1));
  const option = levelOptions[readingLevel];
  const label = `Livello ${readingLevel + 1} di ${levelOptions.length}`;
  root.dataset.reading = String(readingLevel);
  readingValue.textContent = `${label} · ${option.dataset.name}`;
  readingDescription.textContent = option.dataset.description!;
  readingDial.setAttribute('aria-valuenow', String(readingLevel + 1));
  readingDial.setAttribute('aria-valuetext', `${label}, ${option.dataset.name}`);
  updateDial(readingDial, readingLevel);
  levelButtons.forEach((button) => button.setAttribute('aria-pressed', String(Number(button.dataset.level) === readingLevel)));
  if (readingLevel === 3 && document.activeElement === readingDial) option.focus();
  syncTopicLayout();
  if (save) {
    try { localStorage.setItem('tp-lv4', String(readingLevel)); } catch { /* Storage can be disabled. */ }
  }
  if (previous !== readingLevel) {
    lichens.refresh();
    updatePageOnScroll();
  }
}

levelButtons.forEach((button) => button.addEventListener('click', () => setLevel(Number(button.dataset.level))));
readingDial.addEventListener('keydown', (event) => {
  const keys: Record<string, number> = {
    ArrowRight: readingLevel + 1, ArrowUp: readingLevel + 1,
    ArrowLeft: readingLevel - 1, ArrowDown: readingLevel - 1,
    Home: 0, End: levelOptions.length - 1,
  };
  if (!Object.hasOwn(keys, event.key)) return;
  event.preventDefault();
  setLevel(keys[event.key]);
});
readingDial.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || !event.isPrimary) return;
  readingDial.setPointerCapture(event.pointerId);
  setLevel(pointOnDial(readingDial, event));
});
readingDial.addEventListener('pointermove', (event) => {
  if (readingDial.hasPointerCapture(event.pointerId)) setLevel(pointOnDial(readingDial, event));
});

function setSheet(open: boolean, returnFocus = false) {
  sheet.hidden = !open;
  sheetToggle.setAttribute('aria-expanded', String(open));
  if (open) sheet.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus();
  if (returnFocus) sheetToggle.focus();
}

sheetToggle.addEventListener('click', () => setSheet(sheet.hasAttribute('hidden')));
document.addEventListener('click', (event) => {
  if (!sheet.hidden && event.target instanceof Node && !sheet.contains(event.target) && !sheetToggle.contains(event.target)) setSheet(false);
});

function getPanel(button: HTMLButtonElement) {
  return document.getElementById(button.getAttribute('aria-controls')!)!;
}

function syncTopicLayout() {
  const overlay = Boolean(openTopic) && wide.matches && readingLevel !== 3;
  pads.inert = overlay;
  if (overlay && openTopic && pads.contains(document.activeElement)) getPanel(openTopic).querySelector('button')?.focus();
}

function closeTopic(returnFocus = false) {
  if (!openTopic) return;
  const previous = openTopic;
  openTopic = undefined;
  previous.setAttribute('aria-expanded', 'false');
  getPanel(previous).hidden = true;
  syncTopicLayout();
  if (returnFocus) previous.focus();
  lichens.topicChanged();
}

topicButtons.forEach((button) => {
  const panel = getPanel(button);
  panel.querySelector('.x-close')?.addEventListener('click', () => closeTopic(true));
  panel.querySelector<HTMLAnchorElement>('.go')?.addEventListener('click', (event) => {
    subject.value = (event.currentTarget as HTMLAnchorElement).dataset.a!;
  });
  button.addEventListener('click', () => {
    if (openTopic === button) {
      closeTopic(true);
      return;
    }
    closeTopic();
    openTopic = button;
    button.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    syncTopicLayout();
    if (pads.inert) panel.querySelector('button')?.focus();
    else button.scrollIntoView({ block: 'nearest', behavior: motion.matches ? 'instant' : 'smooth' });
    lichens.topicChanged();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!sheet.hidden) setSheet(false, true);
  else if (openTopic && stage.contains(document.activeElement)) closeTopic(true);
});
wide.addEventListener('change', () => {
  syncTopicLayout();
  if (wide.matches && !sheet.hidden) setSheet(false);
});

function markPage(index: number) {
  if (index === activePage) return;
  activePage = index;
  const page = pageOptions[index];
  const atEnd = index === pages.length - 1;
  const next = (index + 1) % pages.length;
  updateDial(pageDial, index);
  pageValue.textContent = `Pagina ${index + 1} di ${pages.length} · ${page.dataset.name}`;
  pageDescription.textContent = page.dataset.description!;
  pageLinks.forEach((link) => {
    if (Number(link.dataset.page) === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  dockNext.hash = atEnd ? 'inizio' : pages[next].id;
  dockNext.querySelector('span')!.textContent = atEnd ? 'Su ↑' : 'Avanti ↓';
  const nextName = atEnd ? "Torna all'inizio" : pageOptions[next].dataset.name!;
  dockNext.querySelector('small')!.textContent = nextName;
  dockNext.setAttribute('aria-label', atEnd ? nextName : `Vai a: ${nextName}`);
  lichens.pageChanged(index);
}

let scrollFrame = 0;
function updatePageOnScroll() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    const threshold = innerHeight * .45;
    const atEnd = scrollY > 0 && innerHeight + scrollY >= root.scrollHeight - 2;
    const index = atEnd ? pages.length - 1 : pages.findLastIndex((page) => page.getBoundingClientRect().top <= threshold);
    markPage(Math.max(0, index));
  });
}

pageDial.addEventListener('pointerdown', (event) => {
  if (event.button === 0) pageOptions[pointOnDial(pageDial, event)].click();
});

function revealDetails() {
  const target = document.getElementById(location.hash.slice(1));
  const details = target?.closest('details');
  if (target && details) {
    details.open = true;
    target.scrollIntoView();
  }
}

window.addEventListener('hashchange', revealDetails);
document.querySelector('#privacy-link')?.addEventListener('click', () => {
  document.querySelector<HTMLDetailsElement>('#privacy')!.open = true;
});
window.addEventListener('scroll', updatePageOnScroll, { passive: true });
window.addEventListener('resize', updatePageOnScroll);
setLevel(readingLevel, false);
revealDetails();
updatePageOnScroll();
