// Moyue Moon-Dust Spot the Difference — level data.
// Each scene is a list of simple shapes drawn identically on both panels.
// A difference names one shape and how the right panel changes it:
//   hide   -> shape missing on the right
//   color  -> shape recoloured on the right
//   move   -> shape shifted by dx,dy on the right
//   add    -> extra shape that only exists on the right (x,y = its centre)
// Coordinates live in a 400x300 viewBox shared by both panels.
export const VIEW = { w: 400, h: 300 };

const plum = {
  id: 'plum', name: 'Moonlit Plum Garden', nameZh: '月下梅園',
  sky: ['#1b2a52', '#3a4f86'], ground: '#dfe9f7',
  shapes: [
    { id: 'moon', kind: 'crescent', x: 330, y: 52, r: 30, fill: '#ffe9a8' },
    { id: 'star1', kind: 'star', x: 60, y: 40, r: 7, fill: '#fff6d8' },
    { id: 'star2', kind: 'star', x: 150, y: 70, r: 6, fill: '#fff6d8' },
    { id: 'star3', kind: 'star', x: 235, y: 34, r: 8, fill: '#fff6d8' },
    { id: 'trunk', kind: 'path', d: 'M70 300 C80 230 74 190 58 150 L84 142 C96 190 104 235 112 300 Z', fill: '#5a4034' },
    { id: 'branch', kind: 'path', d: 'M78 180 C130 150 180 138 240 140 L238 154 C182 154 134 166 86 194 Z', fill: '#5a4034' },
    { id: 'blossom1', kind: 'flower', x: 70, y: 128, r: 17, fill: '#ffb7cf' },
    { id: 'blossom2', kind: 'flower', x: 140, y: 146, r: 15, fill: '#ffc9da' },
    { id: 'blossom3', kind: 'flower', x: 212, y: 132, r: 16, fill: '#ffb7cf' },
    { id: 'blossom4', kind: 'flower', x: 258, y: 158, r: 13, fill: '#ffd7e4' },
    { id: 'lantern', kind: 'lantern', x: 318, y: 176, r: 20, fill: '#ffd166' },
    { id: 'fox', kind: 'fox', x: 196, y: 252, r: 26, fill: '#f4f7ff' },
    { id: 'stone', kind: 'ellipse', x: 96, y: 278, rx: 30, ry: 12, fill: '#aebdd4' },
    { id: 'pond', kind: 'ellipse', x: 300, y: 282, rx: 62, ry: 13, fill: '#9fc6e8' },
    { id: 'grass1', kind: 'tuft', x: 150, y: 288, r: 12, fill: '#7fae8e' },
    { id: 'grass2', kind: 'tuft', x: 252, y: 270, r: 11, fill: '#7fae8e' },
  ],
  diffs: [
    { id: 'd-moon', shape: 'moon', type: 'color', fill: '#ffd166', x: 330, y: 52, r: 34, label: 'the moon turned gold' },
    { id: 'd-star2', shape: 'star2', type: 'hide', x: 150, y: 70, r: 20, label: 'a star vanished' },
    { id: 'd-blossom3', shape: 'blossom3', type: 'color', fill: '#c39bff', x: 212, y: 132, r: 26, label: 'a plum blossom turned violet' },
    { id: 'd-lantern', shape: 'lantern', type: 'move', dx: 0, dy: -26, x: 318, y: 163, r: 30, label: 'the lantern floated higher' },
    { id: 'd-fox', shape: 'fox', type: 'color', fill: '#ffd9ec', x: 196, y: 252, r: 32, label: 'the little fox blushed pink' },
    { id: 'd-grass1', shape: 'grass1', type: 'hide', x: 150, y: 288, r: 22, label: 'a grass tuft is gone' },
    { id: 'd-rabbit', shape: 'rabbit', type: 'add', add: { id: 'rabbit', kind: 'rabbit', x: 120, y: 246, r: 15, fill: '#ffffff' }, x: 120, y: 246, r: 26, label: 'a moon rabbit appeared' },
  ],
};

const room = {
  id: 'room', name: "Moyue's Cozy Room", nameZh: '沫月的房間',
  sky: ['#f7e3c8', '#f3cf9f'], ground: '#c98d5f',
  shapes: [
    { id: 'window', kind: 'rect', x: 262, y: 34, w: 104, h: 104, fill: '#bfe3f2' },
    { id: 'winmoon', kind: 'crescent', x: 330, y: 72, r: 17, fill: '#ffe9a8' },
    { id: 'curtainL', kind: 'path', d: 'M262 34 h24 v104 h-24 Z', fill: '#e58bb1' },
    { id: 'curtainR', kind: 'path', d: 'M342 34 h24 v104 h-24 Z', fill: '#e58bb1' },
    { id: 'shelf', kind: 'rect', x: 34, y: 84, w: 132, h: 10, fill: '#8a5a3b' },
    { id: 'book1', kind: 'rect', x: 46, y: 48, w: 16, h: 36, fill: '#d95f5f' },
    { id: 'book2', kind: 'rect', x: 66, y: 54, w: 14, h: 30, fill: '#5f8dd9' },
    { id: 'book3', kind: 'rect', x: 84, y: 44, w: 18, h: 40, fill: '#6fbf73' },
    { id: 'plant', kind: 'plant', x: 140, y: 62, r: 18, fill: '#4e9a51' },
    { id: 'clock', kind: 'clock', x: 206, y: 66, r: 24, fill: '#fff8ec' },
    { id: 'bed', kind: 'rect', x: 36, y: 214, w: 196, h: 46, fill: '#7fb2e5' },
    { id: 'pillow', kind: 'rect', x: 48, y: 196, w: 56, h: 26, fill: '#ffffff' },
    { id: 'blanket', kind: 'path', d: 'M118 214 h114 v46 h-114 Z', fill: '#a8d8ff' },
    { id: 'fox', kind: 'fox', x: 176, y: 196, r: 22, fill: '#f4f7ff' },
    { id: 'lamp', kind: 'lantern', x: 300, y: 196, r: 19, fill: '#ffd166' },
    { id: 'desk', kind: 'rect', x: 268, y: 232, w: 104, h: 12, fill: '#8a5a3b' },
    { id: 'cup', kind: 'cup', x: 336, y: 218, r: 12, fill: '#ff8fab' },
    { id: 'rug', kind: 'ellipse', x: 200, y: 284, rx: 110, ry: 13, fill: '#e58bb1' },
    { id: 'cat', kind: 'cat', x: 96, y: 262, r: 17, fill: '#f2b879' },
  ],
  diffs: [
    { id: 'd-winmoon', shape: 'winmoon', type: 'hide', x: 330, y: 72, r: 24, label: 'the moon left the window' },
    { id: 'd-book2', shape: 'book2', type: 'color', fill: '#ffd166', x: 73, y: 69, r: 24, label: 'a book changed colour' },
    { id: 'd-plant', shape: 'plant', type: 'move', dx: -18, dy: 0, x: 131, y: 62, r: 26, label: 'the plant slid left' },
    { id: 'd-clock', shape: 'clock', type: 'color', fill: '#ffd9ec', x: 206, y: 66, r: 30, label: 'the clock face turned pink' },
    { id: 'd-blanket', shape: 'blanket', type: 'color', fill: '#c3a6ff', x: 175, y: 237, r: 34, label: 'the blanket turned lavender' },
    { id: 'd-cup', shape: 'cup', type: 'hide', x: 336, y: 218, r: 22, label: 'the teacup is gone' },
    { id: 'd-star', shape: 'wallstar', type: 'add', add: { id: 'wallstar', kind: 'star', x: 206, y: 132, r: 13, fill: '#ffb703' }, x: 206, y: 132, r: 24, label: 'a star sticker appeared' },
  ],
};

const festival = {
  id: 'festival', name: 'Winter Lantern Festival', nameZh: '冬日燈會',
  sky: ['#14213d', '#27406e'], ground: '#e8eef7',
  shapes: [
    { id: 'moon', kind: 'crescent', x: 56, y: 48, r: 24, fill: '#ffe9a8' },
    { id: 'stall', kind: 'rect', x: 128, y: 168, w: 144, h: 92, fill: '#a9744f' },
    { id: 'roof', kind: 'path', d: 'M112 170 L200 116 L288 170 Z', fill: '#c94f4f' },
    { id: 'sign', kind: 'rect', x: 176, y: 140, w: 48, h: 24, fill: '#ffe9a8' },
    { id: 'lamp1', kind: 'lantern', x: 92, y: 108, r: 17, fill: '#ff8fab' },
    { id: 'lamp2', kind: 'lantern', x: 200, y: 84, r: 19, fill: '#ffd166' },
    { id: 'lamp3', kind: 'lantern', x: 308, y: 108, r: 17, fill: '#8fd0ff' },
    { id: 'snowman', kind: 'snowman', x: 76, y: 238, r: 26, fill: '#ffffff' },
    { id: 'fox', kind: 'fox', x: 200, y: 262, r: 24, fill: '#f4f7ff' },
    { id: 'tree', kind: 'pine', x: 332, y: 216, r: 34, fill: '#2e7d5b' },
    { id: 'gift1', kind: 'gift', x: 300, y: 272, r: 15, fill: '#d95f5f' },
    { id: 'gift2', kind: 'gift', x: 116, y: 278, r: 13, fill: '#5f8dd9' },
    { id: 'flake1', kind: 'flake', x: 140, y: 44, r: 8, fill: '#ffffff' },
    { id: 'flake2', kind: 'flake', x: 262, y: 58, r: 9, fill: '#ffffff' },
    { id: 'flake3', kind: 'flake', x: 348, y: 36, r: 7, fill: '#ffffff' },
    { id: 'banner', kind: 'path', d: 'M60 92 Q200 122 340 92 L340 106 Q200 136 60 106 Z', fill: '#ffd166' },
  ],
  diffs: [
    { id: 'd-lamp1', shape: 'lamp1', type: 'color', fill: '#b8f1cc', x: 92, y: 108, r: 26, label: 'a lantern turned mint' },
    { id: 'd-sign', shape: 'sign', type: 'hide', x: 200, y: 152, r: 28, label: 'the stall sign vanished' },
    { id: 'd-snowman', shape: 'snowman', type: 'move', dx: 22, dy: 0, x: 87, y: 238, r: 34, label: 'the snowman shuffled right' },
    { id: 'd-tree', shape: 'tree', type: 'color', fill: '#7fb069', x: 332, y: 216, r: 38, label: 'the pine turned spring green' },
    { id: 'd-gift2', shape: 'gift2', type: 'hide', x: 116, y: 278, r: 22, label: 'a gift box is missing' },
    { id: 'd-flake2', shape: 'flake2', type: 'color', fill: '#ffd166', x: 262, y: 58, r: 20, label: 'a snowflake turned gold' },
    { id: 'd-cat', shape: 'festcat', type: 'add', add: { id: 'festcat', kind: 'cat', x: 262, y: 272, r: 16, fill: '#f2b879' }, x: 262, y: 272, r: 26, label: 'a cat joined the festival' },
  ],
};

export const LEVELS = [plum, room, festival];
export const DIFFS_PER_LEVEL = 7;
export const HINTS_PER_LEVEL = 3;
