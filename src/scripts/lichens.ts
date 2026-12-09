// Palette provvisoria, solo per il sito (LEGGIMI.txt).
const palettes = [
  ['#f2efe8', '#a9c4f1', '#4474d8', '#243a92', '#d98a4a', '#7a4f38'],
  ['#f4f2ee', '#cad7ef', '#7096e0', '#3352a9', '#8f70b4', '#d9a066'],
  ['#ece8df', '#d9d3c5', '#9fb5e1', '#5b7dc9', '#c67b41', '#6d4a36'],
  ['#f2efe8', '#8fb1ec', '#2f57c2', '#1f2d79', '#7b60a9', '#cb8b53'],
];
const scales = [1, .9, .76, .6, .42, .24];
const namespace = 'http://www.w3.org/2000/svg';

function svgElement<K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string | number>) {
  const element = document.createElementNS(namespace, tag);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, String(value)));
  return element;
}

function shelfShape() {
  const points = Array.from({ length: 25 }, (_, index) => {
    const angle = Math.PI * (1 + index / 24);
    const x = Math.cos(angle) * (.52 + .48 * Math.abs(Math.sin(angle)) ** .6);
    const y = Math.sin(angle) * .88;
    return `${x.toFixed(3)} ${y.toFixed(3)}`;
  });
  return `M${points.join(' L')}Z`;
}

const shelf = shelfShape();

function layer(width: number, height: number, left = 0, top = 0) {
  const svg = svgElement('svg', { width, height, viewBox: `0 0 ${width} ${height}`, class: 'lichens', 'aria-hidden': 'true' });
  svg.style.left = `${left}px`;
  svg.style.top = `${top}px`;
  return svg;
}

function growAlong(svg: SVGSVGElement, route: string, spacing: number, size: number, options: { delay?: number; branch?: boolean; inward?: boolean } = {}) {
  const { delay = 0, branch = false, inward = false } = options;
  const path = svgElement('path', { d: route, fill: 'none', stroke: '#7d7266', 'stroke-width': 5, 'stroke-linecap': 'round' });
  svg.append(path);
  const length = path.getTotalLength();
  if (!branch) path.remove();
  for (let index = 0, distance = spacing / 2; distance < length; index++, distance += spacing) {
    const point = path.getPointAtLength(distance);
    const next = path.getPointAtLength(Math.min(length, distance + 1));
    const angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI + (inward ? 180 : 0);
    const radius = size * [.72, 1, .84, 1.13][index % 4];
    const position = svgElement('g', { transform: `translate(${point.x}, ${point.y}) rotate(${angle}) scale(${radius})` });
    const cluster = svgElement('g', { class: 'lichen-shelf' });
    cluster.style.animationDelay = `${delay + distance / length * 780}ms`;
    palettes[(index + Math.floor(index / 4)) % palettes.length].forEach((color, ring) => {
      cluster.append(svgElement('path', { d: shelf, fill: color, transform: `scale(${scales[ring]})` }));
    });
    position.append(cluster);
    svg.append(position);
  }
}

export function initLichens(stage: HTMLElement, buttons: HTMLButtonElement[], pages: HTMLElement[], wide: MediaQueryList) {
  const path = pages[2].querySelector<HTMLOListElement>('.passi')!;
  const about = pages[1].querySelector<HTMLElement>('.g2')!;
  const contact = pages[3].querySelector<HTMLElement>('.g2')!;
  const hover = matchMedia('(hover: hover)');
  let pageIndex = 0;
  let decoration: SVGSVGElement | undefined;
  let topicDecoration: SVGSVGElement | undefined;
  let decoratedTopic: HTMLElement | undefined;

  function enabled() {
    return !['2', '3'].includes(document.documentElement.dataset.reading ?? '0');
  }

  function clearTopic() {
    topicDecoration?.remove();
    decoratedTopic?.classList.remove('has-lichens');
    topicDecoration = undefined;
    decoratedTopic = undefined;
  }

  function decorateTopic(topic: HTMLElement, host: HTMLElement, inset: number) {
    if (!enabled() || decoratedTopic === topic) return;
    clearTopic();
    const box = topic.getBoundingClientRect();
    const { width, height } = box;
    const border = inset + 12;
    if (width <= border * 2 || height <= border * 2) return;
    const hostBox = host.getBoundingClientRect();
    const svg = layer(width, height, box.left - hostBox.left, box.top - hostBox.top);
    const right = width - inset;
    const bottom = height - inset;
    const route = `M${border} ${inset} H${width - border} Q${right} ${inset} ${right} ${border} V${height - border} Q${right} ${bottom} ${width - border} ${bottom} H${border} Q${inset} ${bottom} ${inset} ${height - border} V${border + 30}`;
    growAlong(svg, route, 22, 13, { inward: true });
    host.append(svg);
    decoratedTopic = topic;
    topicDecoration = svg;
    topic.classList.add('has-lichens');
  }

  function topicChanged() {
    clearTopic();
    const panel = stage.querySelector<HTMLElement>('.panel:not([hidden])');
    const button = buttons.find((item) => item.getAttribute('aria-expanded') === 'true');
    if (wide.matches && panel && getComputedStyle(panel).position === 'absolute') decorateTopic(panel, stage, 10);
    else if (button) decorateTopic(button, button, 8);
  }

  buttons.forEach((button) => {
    button.addEventListener('pointerenter', () => { if (hover.matches && wide.matches) decorateTopic(button, button, 8); });
    button.addEventListener('pointerleave', () => { if (wide.matches && decoratedTopic === button && !button.matches(':focus-visible')) clearTopic(); });
    button.addEventListener('focus', () => { if (wide.matches && button.matches(':focus-visible')) decorateTopic(button, button, 8); });
    button.addEventListener('blur', () => { if (wide.matches && decoratedTopic === button) clearTopic(); });
  });

  function drawPage() {
    decoration?.remove();
    path.classList.remove('has-lichens');
    if (!enabled()) return;
    if (pageIndex === 1) {
      const box = about.getBoundingClientRect();
      const margin = wide.matches ? 58 : 44;
      decoration = layer(box.width, box.height + margin, 0, -margin);
      about.querySelectorAll('.prova').forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const y = rect.top - box.top + margin + 1;
        growAlong(decoration!, `M${rect.left - box.left + 18} ${y} H${rect.right - box.left - 18}`, 28, wide.matches ? 25 + index * 10 : 29, { delay: index * 150 });
      });
      about.append(decoration);
    } else if (pageIndex === 2) {
      const width = path.clientWidth;
      if (wide.matches) {
        path.classList.add('has-lichens');
        decoration = layer(width, 226);
        const first = 32;
        const second = path.children[1].getBoundingClientRect().left - path.getBoundingClientRect().left + 32;
        const third = path.children[2].getBoundingClientRect().left - path.getBoundingClientRect().left + 32;
        growAlong(decoration, `M${first} 138 Q${width * .12} 62 ${second - 47} 99 T${third - 60} 92 Q${width * .85} 99 ${width - 34} 62`, 34, 35, { branch: true });
        growAlong(decoration, `M${second - 55} 100 Q${second} 106 ${second} 138 M${third - 65} 92 Q${third} 102 ${third} 138`, 1000, 0, { branch: true });
      } else {
        const height = path.clientHeight;
        decoration = layer(width, height);
        growAlong(decoration, `M23 30 V${Math.max(30, height - 10)}`, 34, 23);
      }
      path.append(decoration);
    } else if (pageIndex === 3) {
      const box = contact.getBoundingClientRect();
      const form = contact.querySelector('form')!.getBoundingClientRect();
      const x = form.left - box.left;
      const y = form.top - box.top;
      decoration = layer(box.width, box.height);
      if (y > 40) growAlong(decoration, `M20 ${y} H${box.width - 20}`, 28, 29);
      else if (x > 40) growAlong(decoration, `M${x} ${form.bottom - box.top - 16} V${Math.max(y + 24, contact.firstElementChild!.getBoundingClientRect().bottom - box.top + 38)}`, 28, 35);
      contact.append(decoration);
    }
  }

  function refresh() {
    topicChanged();
    drawPage();
  }

  window.addEventListener('resize', refresh);
  document.fonts.ready.then(refresh);
  return {
    refresh,
    topicChanged,
    pageChanged(index: number) {
      pageIndex = index;
      drawPage();
    },
  };
}
