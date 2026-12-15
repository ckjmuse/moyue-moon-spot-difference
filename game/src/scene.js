// Scene renderer: turns level shape data into one SVG panel.
// variant 'left' draws the original; variant 'right' applies every diff.
import { VIEW } from './levels.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function starPoints(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function shapeSvg(s) {
  const f = `fill="${s.fill}"`;
  switch (s.kind) {
    case 'crescent':
      return `<path fill-rule="evenodd" d="M ${s.x - s.r} ${s.y} a ${s.r} ${s.r} 0 1 0 ${s.r * 2} 0 a ${s.r} ${s.r} 0 1 0 ${-s.r * 2} 0 M ${s.x - s.r * 0.25} ${s.y - s.r * 0.82} a ${s.r * 0.82} ${s.r * 0.82} 0 1 0 0 ${s.r * 1.64} a ${s.r * 0.82} ${s.r * 0.82} 0 1 0 0 ${-s.r * 1.64} Z" ${f}/>`;
    case 'star':
      return `<polygon points="${starPoints(s.x, s.y, s.r)}" ${f}/>`;
    case 'flower': {
      let petals = '';
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        petals += `<circle cx="${(s.x + s.r * 0.55 * Math.cos(a)).toFixed(1)}" cy="${(s.y + s.r * 0.55 * Math.sin(a)).toFixed(1)}" r="${(s.r * 0.52).toFixed(1)}" ${f}/>`;
      }
      return petals + `<circle cx="${s.x}" cy="${s.y}" r="${(s.r * 0.34).toFixed(1)}" fill="#fff3b0"/>`;
    }
    case 'lantern':
      return `<line x1="${s.x}" y1="${s.y - s.r - 16}" x2="${s.x}" y2="${s.y - s.r}" stroke="#8a5a3b" stroke-width="2"/>`
        + `<ellipse cx="${s.x}" cy="${s.y}" rx="${s.r * 0.8}" ry="${s.r}" ${f}/>`
        + `<ellipse cx="${s.x}" cy="${s.y}" rx="${s.r * 0.42}" ry="${s.r}" fill="none" stroke="#00000022" stroke-width="2"/>`
        + `<rect x="${s.x - 6}" y="${s.y + s.r}" width="12" height="5" fill="#c94f4f"/>`
        + `<line x1="${s.x}" y1="${s.y + s.r + 5}" x2="${s.x}" y2="${s.y + s.r + 15}" stroke="#c94f4f" stroke-width="2"/>`;
    case 'fox':
      return `<polygon points="${s.x - s.r * 0.72},${s.y - s.r * 0.55} ${s.x - s.r * 0.95},${s.y - s.r * 1.25} ${s.x - s.r * 0.18},${s.y - s.r * 0.85}" ${f}/>`
        + `<polygon points="${s.x + s.r * 0.72},${s.y - s.r * 0.55} ${s.x + s.r * 0.95},${s.y - s.r * 1.25} ${s.x + s.r * 0.18},${s.y - s.r * 0.85}" ${f}/>`
        + `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" ${f}/>`
        + `<circle cx="${s.x - s.r * 0.36}" cy="${s.y - s.r * 0.1}" r="${s.r * 0.11}" fill="#33415c"/>`
        + `<circle cx="${s.x + s.r * 0.36}" cy="${s.y - s.r * 0.1}" r="${s.r * 0.11}" fill="#33415c"/>`
        + `<ellipse cx="${s.x}" cy="${s.y + s.r * 0.34}" rx="${s.r * 0.16}" ry="${s.r * 0.11}" fill="#e58bb1"/>`
        + `<circle cx="${s.x - s.r * 0.62}" cy="${s.y + s.r * 0.28}" r="${s.r * 0.18}" fill="#ffc9da" opacity="0.8"/>`
        + `<circle cx="${s.x + s.r * 0.62}" cy="${s.y + s.r * 0.28}" r="${s.r * 0.18}" fill="#ffc9da" opacity="0.8"/>`;
    case 'rabbit':
      return `<ellipse cx="${s.x - s.r * 0.4}" cy="${s.y - s.r * 1.15}" rx="${s.r * 0.26}" ry="${s.r * 0.85}" ${f}/>`
        + `<ellipse cx="${s.x + s.r * 0.4}" cy="${s.y - s.r * 1.15}" rx="${s.r * 0.26}" ry="${s.r * 0.85}" ${f}/>`
        + `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" ${f}/>`
        + `<circle cx="${s.x - s.r * 0.34}" cy="${s.y - s.r * 0.08}" r="${s.r * 0.1}" fill="#33415c"/>`
        + `<circle cx="${s.x + s.r * 0.34}" cy="${s.y - s.r * 0.08}" r="${s.r * 0.1}" fill="#33415c"/>`;
    case 'cat':
      return `<polygon points="${s.x - s.r * 0.8},${s.y - s.r * 0.4} ${s.x - s.r * 0.85},${s.y - s.r * 1.1} ${s.x - s.r * 0.15},${s.y - s.r * 0.8}" ${f}/>`
        + `<polygon points="${s.x + s.r * 0.8},${s.y - s.r * 0.4} ${s.x + s.r * 0.85},${s.y - s.r * 1.1} ${s.x + s.r * 0.15},${s.y - s.r * 0.8}" ${f}/>`
        + `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" ${f}/>`
        + `<circle cx="${s.x - s.r * 0.36}" cy="${s.y - s.r * 0.08}" r="${s.r * 0.1}" fill="#33415c"/>`
        + `<circle cx="${s.x + s.r * 0.36}" cy="${s.y - s.r * 0.08}" r="${s.r * 0.1}" fill="#33415c"/>`
        + `<path d="M ${s.x - s.r * 0.2} ${s.y + s.r * 0.35} Q ${s.x} ${s.y + s.r * 0.55} ${s.x + s.r * 0.2} ${s.y + s.r * 0.35}" fill="none" stroke="#33415c" stroke-width="2"/>`;
    case 'ellipse':
      return `<ellipse cx="${s.x}" cy="${s.y}" rx="${s.rx}" ry="${s.ry}" ${f}/>`;
    case 'rect':
      return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="4" ${f}/>`;
    case 'path':
      return `<path d="${s.d}" ${f}/>`;
    case 'tuft':
      return `<path d="M ${s.x - s.r} ${s.y} Q ${s.x - s.r * 0.4} ${s.y - s.r * 1.4} ${s.x - s.r * 0.1} ${s.y} Q ${s.x + s.r * 0.3} ${s.y - s.r * 1.7} ${s.x + s.r * 0.55} ${s.y} Q ${s.x + s.r * 0.8} ${s.y - s.r} ${s.x + s.r} ${s.y} Z" ${f}/>`;
    case 'plant':
      return `<path d="M ${s.x - 12} ${s.y + 14} h24 l-4 16 h-16 Z" fill="#c96f4a"/>`
        + `<circle cx="${s.x - 10}" cy="${s.y}" r="${s.r * 0.62}" ${f}/>`
        + `<circle cx="${s.x + 10}" cy="${s.y}" r="${s.r * 0.62}" ${f}/>`
        + `<circle cx="${s.x}" cy="${s.y - 12}" r="${s.r * 0.7}" ${f}/>`;
    case 'clock':
      return `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" ${f} stroke="#8a5a3b" stroke-width="4"/>`
        + `<line x1="${s.x}" y1="${s.y}" x2="${s.x}" y2="${s.y - s.r * 0.62}" stroke="#33415c" stroke-width="3" stroke-linecap="round"/>`
        + `<line x1="${s.x}" y1="${s.y}" x2="${s.x + s.r * 0.5}" y2="${s.y + s.r * 0.3}" stroke="#33415c" stroke-width="3" stroke-linecap="round"/>`;
    case 'cup':
      return `<path d="M ${s.x - s.r} ${s.y - s.r * 0.7} h${s.r * 2} l-3 ${s.r * 1.4} h-${s.r * 2 - 6} Z" ${f}/>`
        + `<path d="M ${s.x + s.r} ${s.y - s.r * 0.4} q ${s.r * 0.9} ${s.r * 0.5} 0 ${s.r}" fill="none" stroke="${s.fill}" stroke-width="3"/>`;
    case 'snowman':
      return `<circle cx="${s.x}" cy="${s.y + s.r * 0.55}" r="${s.r * 0.85}" ${f}/>`
        + `<circle cx="${s.x}" cy="${s.y - s.r * 0.55}" r="${s.r * 0.58}" ${f}/>`
        + `<circle cx="${s.x - s.r * 0.2}" cy="${s.y - s.r * 0.68}" r="2.6" fill="#33415c"/>`
        + `<circle cx="${s.x + s.r * 0.2}" cy="${s.y - s.r * 0.68}" r="2.6" fill="#33415c"/>`
        + `<polygon points="${s.x},${s.y - s.r * 0.55} ${s.x + s.r * 0.62},${s.y - s.r * 0.42} ${s.x},${s.y - s.r * 0.34}" fill="#f2994a"/>`
        + `<rect x="${s.x - s.r * 0.5}" y="${s.y - s.r * 1.28}" width="${s.r}" height="${s.r * 0.34}" rx="4" fill="#c94f4f"/>`;
    case 'pine':
      return `<rect x="${s.x - 5}" y="${s.y + s.r * 0.9}" width="10" height="22" fill="#8a5a3b"/>`
        + `<polygon points="${s.x},${s.y - s.r * 1.5} ${s.x - s.r * 0.62},${s.y - s.r * 0.3} ${s.x + s.r * 0.62},${s.y - s.r * 0.3}" ${f}/>`
        + `<polygon points="${s.x},${s.y - s.r * 0.85} ${s.x - s.r * 0.85},${s.y + s.r * 0.55} ${s.x + s.r * 0.85},${s.y + s.r * 0.55}" ${f}/>`
        + `<polygon points="${s.x},${s.y - s.r * 0.15} ${s.x - s.r * 1.05},${s.y + s.r * 1.05} ${s.x + s.r * 1.05},${s.y + s.r * 1.05}" ${f}/>`
        + `<polygon points="${starPoints(s.x, s.y - s.r * 1.62, 9)}" fill="#ffd166"/>`;
    case 'gift':
      return `<rect x="${s.x - s.r}" y="${s.y - s.r * 0.7}" width="${s.r * 2}" height="${s.r * 1.5}" rx="3" ${f}/>`
        + `<rect x="${s.x - 3}" y="${s.y - s.r * 0.7}" width="6" height="${s.r * 1.5}" fill="#ffe9a8"/>`
        + `<rect x="${s.x - s.r}" y="${s.y - s.r * 0.95}" width="${s.r * 2}" height="${s.r * 0.4}" rx="3" ${f}/>`;
    case 'flake': {
      let arms = '';
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI) / 3;
        arms += `<line x1="${(s.x - s.r * Math.cos(a)).toFixed(1)}" y1="${(s.y - s.r * Math.sin(a)).toFixed(1)}" x2="${(s.x + s.r * Math.cos(a)).toFixed(1)}" y2="${(s.y + s.r * Math.sin(a)).toFixed(1)}" stroke="${s.fill}" stroke-width="2.4" stroke-linecap="round"/>`;
      }
      return arms;
    }
    default:
      return `<circle cx="${s.x}" cy="${s.y}" r="${s.r || 10}" ${f}/>`;
  }
}

// Apply the diff list to a copy of the shapes for the right-hand panel.
export function rightShapes(level) {
  const byId = new Map(level.shapes.map((s) => [s.id, { ...s }]));
  for (const d of level.diffs) {
    if (d.type === 'hide') byId.delete(d.shape);
    else if (d.type === 'add') byId.set(d.add.id, { ...d.add });
    else if (byId.has(d.shape)) {
      const s = byId.get(d.shape);
      if (d.type === 'color') s.fill = d.fill;
      if (d.type === 'move') {
        if (s.x !== undefined) s.x += d.dx || 0;
        if (s.y !== undefined) s.y += d.dy || 0;
      }
    }
  }
  return [...byId.values()];
}

export function sceneSvg(level, variant, marks, hintId) {
  const shapes = variant === 'right' ? rightShapes(level) : level.shapes;
  const gid = `${level.id}-${variant}`;
  let out = `<svg viewBox="0 0 ${VIEW.w} ${VIEW.h}" role="img" aria-label="${esc(level.name)} ${variant} picture" preserveAspectRatio="xMidYMid meet">`;
  out += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">`
    + `<stop offset="0" stop-color="${level.sky[0]}"/><stop offset="1" stop-color="${level.sky[1]}"/></linearGradient></defs>`;
  out += `<rect width="${VIEW.w}" height="${VIEW.h}" fill="url(#${gid})"/>`;
  out += `<rect y="${VIEW.h - 42}" width="${VIEW.w}" height="42" fill="${level.ground}"/>`;
  for (const s of shapes) out += shapeSvg(s);
  for (const d of level.diffs) {
    if (marks.has(d.id)) {
      out += `<circle class="mark" cx="${d.x}" cy="${d.y}" r="${Math.max(20, d.r * 0.82)}" fill="none" stroke="#ff4d6d" stroke-width="4"/>`
        + `<circle cx="${d.x}" cy="${d.y}" r="4" fill="#ff4d6d"/>`;
    } else if (hintId === d.id) {
      out += `<circle class="hint-ring" cx="${d.x}" cy="${d.y}" r="${Math.max(26, d.r)}" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="8 6"/>`;
    }
  }
  out += '</svg>';
  return out;
}
