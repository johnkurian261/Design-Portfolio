const fs = require('fs');
const path = require('path');

const rows = 15;
const cols = 7;
const cellW = 100;
const cellH = 160;
const totalW = rows * cellW;
const totalH = cols * cellH;

const peepsSvgParts = [];

const hats = ['beanie', 'cap', 'fedora', 'headphones', 'afro', 'none', 'beret', 'bun'];
const bodies = ['hoodie', 'blazer', 'tshirt', 'trench', 'sweater', 'vest', 'bomber'];
const accessories = ['glasses', 'shades', 'coffee', 'camera', 'laptop', 'none', 'scarf'];

let count = 0;
for (let c = 0; c < cols; c++) {
  for (let r = 0; r < rows; r++) {
    const x = r * cellW;
    const y = c * cellH;
    const hat = hats[(r + c * 3) % hats.length];
    const body = bodies[(r * 2 + c) % bodies.length];
    const acc = accessories[(r + c * 2) % accessories.length];
    const skinTone = ['#f5d0b0', '#e0ac69', '#c68642', '#8d5524', '#ffdbac'][(r * 7 + c) % 5];
    const shirtColor = ['#111111', '#b62226', '#333333', '#555555', '#222222', '#888888', '#990000'][(r * 3 + c * 2) % 7];
    const pantsColor = ['#1a1c1c', '#000000', '#2a2a2a', '#444444'][(r + c) % 4];

    // Character drawing centered in cell (cellW=100, cellH=160)
    const cx = x + 50;
    const cy = y + 80;

    let peepSvg = `<g id="peep_${count}">`;

    // Legs
    peepSvg += `<rect x="${cx - 16}" y="${cy + 25}" width="12" height="48" rx="4" fill="${pantsColor}" stroke="#111" stroke-width="2"/>`;
    peepSvg += `<rect x="${cx + 4}" y="${cy + 25}" width="12" height="48" rx="4" fill="${pantsColor}" stroke="#111" stroke-width="2"/>`;
    // Shoes
    peepSvg += `<ellipse cx="${cx - 10}" cy="${cy + 75}" rx="9" ry="5" fill="#111"/>`;
    peepSvg += `<ellipse cx="${cx + 10}" cy="${cy + 75}" rx="9" ry="5" fill="#111"/>`;

    // Torso / Body
    if (body === 'blazer') {
      peepSvg += `<path d="M ${cx - 24} ${cy - 15} L ${cx + 24} ${cy - 15} L ${cx + 20} ${cy + 28} L ${cx - 20} ${cy + 28} Z" fill="${shirtColor}" stroke="#111" stroke-width="2"/>`;
      peepSvg += `<polygon points="${cx - 8},${cy - 15} ${cx},${cy + 5} ${cx + 8},${cy - 15}" fill="#ffffff"/>`;
      peepSvg += `<polygon points="${cx - 3},${cy - 10} ${cx},${cy + 8} ${cx + 3},${cy - 10}" fill="#b62226"/>`; // red tie
    } else if (body === 'hoodie') {
      peepSvg += `<path d="M ${cx - 25} ${cy - 15} Q ${cx} ${cy - 20} ${cx + 25} ${cy - 15} L ${cx + 22} ${cy + 28} L ${cx - 22} ${cy + 28} Z" fill="${shirtColor}" stroke="#111" stroke-width="2"/>`;
      peepSvg += `<circle cx="${cx}" cy="${cy + 5}" r="8" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.4"/>`;
    } else {
      peepSvg += `<rect x="${cx - 22}" y="${cy - 15}" width="44" height="43" rx="8" fill="${shirtColor}" stroke="#111" stroke-width="2"/>`;
    }

    // Arms
    peepSvg += `<rect x="${cx - 30}" y="${cy - 12}" width="9" height="34" rx="4.5" fill="${shirtColor}" stroke="#111" stroke-width="1.5"/>`;
    peepSvg += `<rect x="${cx + 21}" y="${cy - 12}" width="9" height="34" rx="4.5" fill="${shirtColor}" stroke="#111" stroke-width="1.5"/>`;

    // Neck & Head
    peepSvg += `<rect x="${cx - 6}" y="${cy - 25}" width="12" height="12" fill="${skinTone}" stroke="#111" stroke-width="1"/>`;
    peepSvg += `<circle cx="${cx}" cy="${cy - 38}" r="18" fill="${skinTone}" stroke="#111" stroke-width="2"/>`;

    // Eyes / Glasses
    if (acc === 'glasses' || acc === 'shades') {
      peepSvg += `<rect x="${cx - 14}" y="${cy - 43}" width="11" height="8" rx="2" fill="${acc === 'shades' ? '#111' : 'none'}" stroke="#111" stroke-width="2"/>`;
      peepSvg += `<rect x="${cx + 3}" y="${cy - 43}" width="11" height="8" rx="2" fill="${acc === 'shades' ? '#111' : 'none'}" stroke="#111" stroke-width="2"/>`;
      peepSvg += `<line x1="${cx - 3}" y1="${cy - 39}" x2="${cx + 3}" y2="${cy - 39}" stroke="#111" stroke-width="2"/>`;
    } else {
      peepSvg += `<circle cx="${cx - 7}" cy="${cy - 39}" r="2.5" fill="#111"/>`;
      peepSvg += `<circle cx="${cx + 7}" cy="${cy - 39}" r="2.5" fill="#111"/>`;
    }

    // Smile / expression
    peepSvg += `<path d="M ${cx - 5} ${cy - 28} Q ${cx} ${cy - 24} ${cx + 5} ${cy - 28}" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/>`;

    // Hair / Hat
    if (hat === 'beanie') {
      peepSvg += `<path d="M ${cx - 19} ${cy - 42} Q ${cx} ${cy - 64} ${cx + 19} ${cy - 42} Z" fill="#b62226" stroke="#111" stroke-width="2"/>`;
      peepSvg += `<rect x="${cx - 20}" y="${cy - 45}" width="40" height="7" rx="3" fill="#990000" stroke="#111" stroke-width="1.5"/>`;
    } else if (hat === 'cap') {
      peepSvg += `<path d="M ${cx - 18} ${cy - 42} Q ${cx} ${cy - 60} ${cx + 18} ${cy - 42} Z" fill="#111" stroke="#111" stroke-width="2"/>`;
      peepSvg += `<path d="M ${cx - 6} ${cy - 43} L ${cx + 25} ${cy - 43}" stroke="#111" stroke-width="4" stroke-linecap="round"/>`;
    } else if (hat === 'headphones') {
      peepSvg += `<path d="M ${cx - 20} ${cy - 38} A 20 20 0 0 1 ${cx + 20} ${cy - 38}" fill="none" stroke="#b62226" stroke-width="4"/>`;
      peepSvg += `<rect x="${cx - 23}" y="${cy - 44}" width="6" height="14" rx="3" fill="#111"/>`;
      peepSvg += `<rect x="${cx + 17}" y="${cy - 44}" width="6" height="14" rx="3" fill="#111"/>`;
    } else if (hat === 'afro') {
      peepSvg += `<circle cx="${cx}" cy="${cy - 44}" r="23" fill="#222" stroke="#111" stroke-width="2"/>`;
      peepSvg += `<circle cx="${cx}" cy="${cy - 38}" r="16" fill="${skinTone}"/>`;
      peepSvg += `<circle cx="${cx - 7}" cy="${cy - 39}" r="2" fill="#111"/>`;
      peepSvg += `<circle cx="${cx + 7}" cy="${cy - 39}" r="2" fill="#111"/>`;
      peepSvg += `<path d="M ${cx - 5} ${cy - 28} Q ${cx} ${cy - 24} ${cx + 5} ${cy - 28}" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/>`;
    } else {
      // Modern hairstyle
      peepSvg += `<path d="M ${cx - 19} ${cy - 44} Q ${cx - 5} ${cy - 60} ${cx + 20} ${cy - 46} Q ${cx + 10} ${cy - 38} ${cx - 19} ${cy - 44} Z" fill="#2b1d0c" stroke="#111" stroke-width="2"/>`;
    }

    // Accessory in hand
    if (acc === 'coffee') {
      peepSvg += `<rect x="${cx + 20}" y="${cy + 8}" width="10" height="14" rx="2" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
      peepSvg += `<rect x="${cx + 19}" y="${cy + 6}" width="12" height="3" fill="#b62226"/>`;
    } else if (acc === 'camera') {
      peepSvg += `<rect x="${cx - 10}" y="${cy}" width="20" height="13" rx="2" fill="#111" stroke="#333" stroke-width="1.5"/>`;
      peepSvg += `<circle cx="${cx}" cy="${cy + 6.5}" r="4" fill="#666" stroke="#fff" stroke-width="1"/>`;
      peepSvg += `<line x1="${cx - 14}" y1="${cy - 12}" x2="${cx - 6}" y2="${cy}" stroke="#111" stroke-width="1.5"/>`;
    }

    peepSvg += `</g>`;
    peepsSvgParts.push(peepSvg);
    count++;
  }
}

const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">
  <rect width="${totalW}" height="${totalH}" fill="none"/>
  ${peepsSvgParts.join('\n')}
</svg>`;

const targetDir = path.join(__dirname, 'public', 'images', 'peeps');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

fs.writeFileSync(path.join(targetDir, 'all-peeps.svg'), fullSvg);
console.log(`Successfully generated SVG sprite with ${count} peeps at public/images/peeps/all-peeps.svg`);
