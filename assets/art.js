// Velour studio artwork — bespoke inline SVG product & editorial visuals (no external images).
(function (root) {
  const FINISH = {
    gold:      { hi: '#F6E3B4', mid: '#D2AC66', lo: '#8E6A2E', edge: '#6E5122', name: '18k Gold Vermeil' },
    silver:    { hi: '#FFFFFF', mid: '#D3D5D7', lo: '#8E9297', edge: '#6C7075', name: 'Sterling Silver' },
    brass:     { hi: '#EBD59A', mid: '#B9964F', lo: '#7A5F2A', edge: '#5E481E', name: 'Brushed Brass' },
    porcelain: { hi: '#FFFFFF', mid: '#F1ECE3', lo: '#CFC6B6', edge: '#B3A895', name: 'Porcelain' },
    sand:      { hi: '#F3E6D2', mid: '#DCC4A4', lo: '#B0936F', edge: '#8C7152', name: 'Sand Stoneware' },
    charcoal:  { hi: '#5A5651', mid: '#33302C', lo: '#1B1917', edge: '#0E0D0C', name: 'Charcoal Stoneware' },
    amber:     { hi: '#E2A85A', mid: '#B8742E', lo: '#7A4616', edge: '#5A3210', name: 'Amber Glass' },
    smoke:     { hi: '#9A948C', mid: '#5E5953', lo: '#34302C', edge: '#221F1D', name: 'Smoked Glass' },
    clear:     { hi: '#FFFFFF', mid: '#E6E9E6', lo: '#B9C0BC', edge: '#98A19C', name: 'Clear Glass' },
    sage:      { hi: '#DCE2D2', mid: '#AEB99F', lo: '#7E8A70', edge: '#616C55', name: 'Sage Glaze' },
    ivory:     { hi: '#FFFDF6', mid: '#F3EBD9', lo: '#D8CCB2', edge: '#B9AC90', name: 'Ivory Wax' },
    blush:     { hi: '#F8E6DF', mid: '#E6C3B6', lo: '#C2968A', edge: '#A2766B', name: 'Blush Glaze' }
  };

  const BG = {
    warm:  ['#F4EEE5', '#E6DCCC'],
    stone: ['#EEEAE3', '#DCD5C9'],
    sage:  ['#E9EBE2', '#D3D8C8'],
    blush: ['#F5EBE5', '#E7D5CB'],
    ink:   ['#2A2723', '#151412'],
    linen: ['#F7F3EC', '#EBE3D6']
  };

  let uid = 0;

  function defs(id, f, bg, dark) {
    return '<defs>' +
      '<linearGradient id="bg' + id + '" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="' + bg[0] + '"/><stop offset="1" stop-color="' + bg[1] + '"/></linearGradient>' +
      '<radialGradient id="spot' + id + '" cx="0.38" cy="0.22" r="0.75"><stop offset="0" stop-color="#FFFFFF" stop-opacity="' + (dark ? 0.10 : 0.75) + '"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="m' + id + '" x1="0" y1="0" x2="1" y2="0.15"><stop offset="0" stop-color="' + f.lo + '"/><stop offset="0.22" stop-color="' + f.mid + '"/><stop offset="0.42" stop-color="' + f.hi + '"/><stop offset="0.62" stop-color="' + f.mid + '"/><stop offset="1" stop-color="' + f.lo + '"/></linearGradient>' +
      '<linearGradient id="mv' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + f.hi + '"/><stop offset="0.5" stop-color="' + f.mid + '"/><stop offset="1" stop-color="' + f.lo + '"/></linearGradient>' +
      '<radialGradient id="sh' + id + '" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#1A1612" stop-opacity="' + (dark ? 0.55 : 0.28) + '"/><stop offset="0.7" stop-color="#1A1612" stop-opacity="' + (dark ? 0.25 : 0.10) + '"/><stop offset="1" stop-color="#1A1612" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="gl' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0.08"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.25"/></linearGradient>' +
      '<filter id="grain' + id + '"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.17  0 0 0 0 0.13  0 0 0 0.07 0"/></filter>' +
      '</defs>';
  }

  function stage(id, dark) {
    return '<rect width="800" height="1000" fill="url(#bg' + id + ')"/>' +
      '<rect width="800" height="1000" fill="url(#spot' + id + ')"/>';
  }
  function grain(id) { return '<rect width="800" height="1000" filter="url(#grain' + id + ')" opacity="0.9"/>'; }
  function shadow(id, cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="url(#sh' + id + ')"/>'; }
  function pedestal(id, x, y, w, h, tone) {
    tone = tone || ['#E9E1D4', '#D8CDBB', '#C6B9A4'];
    return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + tone[1] + '"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" fill="' + tone[0] + '"/>' +
      '<rect x="' + (x + w - 18) + '" y="' + (y + 14) + '" width="18" height="' + (h - 14) + '" fill="' + tone[2] + '" opacity="0.6"/></g>';
  }

  // ---------- objects ----------
  function hoops(id, f, view) {
    const s = 'url(#m' + id + ')';
    if (view === 1) {
      // close detail: one hoop large, clasp visible
      return shadow(id, 410, 790, 230, 26) +
        '<circle cx="400" cy="470" r="250" fill="none" stroke="' + s + '" stroke-width="34"/>' +
        '<circle cx="400" cy="470" r="266" fill="none" stroke="' + f.hi + '" stroke-width="2" opacity="0.55"/>' +
        '<path d="M400 220 L400 150" stroke="' + s + '" stroke-width="10" stroke-linecap="round"/>' +
        '<circle cx="400" cy="142" r="12" fill="' + s + '"/>';
    }
    return shadow(id, 400, 800, 270, 28) +
      '<g transform="rotate(-8 300 480)"><circle cx="300" cy="480" r="190" fill="none" stroke="' + s + '" stroke-width="30"/>' +
      '<path d="M300 290 L300 236" stroke="' + s + '" stroke-width="9" stroke-linecap="round"/></g>' +
      '<g transform="rotate(10 520 520)"><circle cx="520" cy="520" r="190" fill="none" stroke="' + s + '" stroke-width="30" opacity="0.96"/>' +
      '<path d="M520 330 L520 276" stroke="' + s + '" stroke-width="9" stroke-linecap="round"/></g>' +
      '<path d="M150 420 A190 190 0 0 1 250 305" stroke="' + f.hi + '" stroke-width="4" fill="none" opacity="0.7" stroke-linecap="round" transform="rotate(-8 300 480)"/>';
  }

  function cuff(id, f, view) {
    const s = 'url(#m' + id + ')';
    if (view === 1) {
      return shadow(id, 400, 760, 260, 26) +
        '<path d="M170 560 C170 330 630 330 630 560" fill="none" stroke="' + s + '" stroke-width="70" stroke-linecap="round"/>' +
        '<path d="M190 520 C210 360 590 360 610 520" fill="none" stroke="' + f.hi + '" stroke-width="3" opacity="0.55"/>' +
        '<circle cx="176" cy="566" r="40" fill="' + s + '"/><circle cx="624" cy="566" r="40" fill="' + s + '"/>';
    }
    return shadow(id, 410, 790, 250, 30) +
      '<ellipse cx="400" cy="520" rx="250" ry="210" fill="none" stroke="' + s + '" stroke-width="64"/>' +
      '<path d="M560 690 A250 210 0 0 1 470 724" stroke="url(#bg' + id + ')" stroke-width="80" fill="none"/>' +
      '<circle cx="548" cy="700" r="36" fill="' + s + '"/><circle cx="470" cy="728" r="36" fill="' + s + '"/>' +
      '<ellipse cx="400" cy="520" rx="282" ry="242" fill="none" stroke="' + f.hi + '" stroke-width="2" opacity="0.45"/>';
  }

  function pendant(id, f, view) {
    const s = 'url(#m' + id + ')';
    const chain = '<path d="M120 120 C220 420 580 420 680 120" fill="none" stroke="' + s + '" stroke-width="5"/>' +
      '<path d="M120 120 C220 420 580 420 680 120" fill="none" stroke="' + f.hi + '" stroke-width="1.5" stroke-dasharray="3 7" opacity="0.8"/>';
    if (view === 1) {
      return shadow(id, 400, 830, 170, 22) + chain +
        '<rect x="384" y="372" width="32" height="60" rx="14" fill="none" stroke="' + s + '" stroke-width="8"/>' +
        '<circle cx="400" cy="600" r="170" fill="' + s + '"/>' +
        '<circle cx="400" cy="600" r="170" fill="none" stroke="' + f.lo + '" stroke-width="3"/>' +
        '<circle cx="400" cy="600" r="128" fill="none" stroke="' + f.lo + '" stroke-width="2" opacity="0.45"/>' +
        '<path d="M300 520 A140 140 0 0 1 420 440" stroke="' + f.hi + '" stroke-width="10" fill="none" opacity="0.6" stroke-linecap="round"/>';
    }
    return shadow(id, 410, 840, 180, 22) + chain +
      '<rect x="384" y="372" width="32" height="60" rx="14" fill="none" stroke="' + s + '" stroke-width="8"/>' +
      '<ellipse cx="400" cy="610" rx="150" ry="190" fill="' + s + '"/>' +
      '<ellipse cx="400" cy="610" rx="150" ry="190" fill="none" stroke="' + f.lo + '" stroke-width="3"/>' +
      '<path d="M320 520 C340 470 380 440 420 432" stroke="' + f.hi + '" stroke-width="10" fill="none" opacity="0.6" stroke-linecap="round"/>' +
      '<path d="M400 430 L400 800" stroke="' + f.lo + '" stroke-width="1.5" opacity="0.35"/>';
  }

  function signet(id, f, view) {
    const s = 'url(#m' + id + ')';
    if (view === 1) {
      return shadow(id, 400, 780, 230, 26) +
        '<ellipse cx="400" cy="520" rx="210" ry="230" fill="' + s + '"/>' +
        '<ellipse cx="400" cy="520" rx="150" ry="170" fill="' + f.lo + '"/>' +
        '<ellipse cx="400" cy="520" rx="140" ry="160" fill="#2A2622" opacity="0.85"/>' +
        '<ellipse cx="400" cy="300" rx="130" ry="60" fill="url(#mv' + id + ')" stroke="' + f.lo + '" stroke-width="3"/>' +
        '<path d="M370 300 L400 276 L430 300 L400 324 Z" fill="none" stroke="' + f.lo + '" stroke-width="3" opacity="0.7"/>';
    }
    return shadow(id, 410, 800, 240, 28) +
      '<circle cx="400" cy="540" r="220" fill="' + s + '"/>' +
      '<circle cx="400" cy="540" r="160" fill="' + f.lo + '"/>' +
      '<circle cx="400" cy="540" r="150" fill="#EDE6DA"/>' +
      '<circle cx="400" cy="540" r="150" fill="url(#sh' + id + ')" opacity="0.5"/>' +
      '<path d="M250 400 A220 220 0 0 1 400 320" stroke="' + f.hi + '" stroke-width="8" fill="none" opacity="0.6" stroke-linecap="round"/>' +
      '<rect x="290" y="300" width="220" height="70" rx="34" fill="url(#mv' + id + ')" opacity="0.9"/>';
  }

  function bowl(id, f, view) {
    const s = 'url(#mv' + id + ')';
    if (view === 1) {
      // top view
      return shadow(id, 410, 520, 300, 300) +
        '<circle cx="400" cy="500" r="290" fill="' + s + '"/>' +
        '<circle cx="400" cy="500" r="262" fill="' + f.lo + '" opacity="0.55"/>' +
        '<circle cx="400" cy="500" r="250" fill="' + f.mid + '"/>' +
        '<circle cx="400" cy="500" r="120" fill="' + f.lo + '" opacity="0.35"/>' +
        '<circle cx="400" cy="500" r="290" fill="none" stroke="' + f.hi + '" stroke-width="4" opacity="0.7"/>';
    }
    return shadow(id, 410, 760, 300, 34) +
      '<path d="M110 420 C120 700 250 760 400 760 C550 760 680 700 690 420 Z" fill="' + s + '"/>' +
      '<ellipse cx="400" cy="420" rx="290" ry="62" fill="' + f.hi + '"/>' +
      '<ellipse cx="400" cy="426" rx="262" ry="48" fill="' + f.lo + '" opacity="0.6"/>' +
      '<ellipse cx="400" cy="430" rx="240" ry="40" fill="' + f.mid + '" opacity="0.8"/>' +
      '<path d="M170 470 C190 640 260 710 350 730" stroke="' + f.hi + '" stroke-width="10" fill="none" opacity="0.35" stroke-linecap="round"/>' +
      '<rect x="330" y="756" width="140" height="18" rx="6" fill="' + f.lo + '"/>';
  }

  function carafe(id, f, view) {
    const glass = f;
    const body = '<path d="M330 200 L330 330 C330 380 230 420 220 540 L214 720 C212 770 250 790 300 790 L500 790 C550 790 588 770 586 720 L580 540 C570 420 470 380 470 330 L470 200 Z"/>';
    if (view === 1) {
      return shadow(id, 410, 810, 240, 28) +
        '<g>' + body.replace('/>', ' fill="' + glass.mid + '" opacity="0.88"/>') + '</g>' +
        '<path d="M226 600 L574 600 L580 720 C582 770 550 790 500 790 L300 790 C250 790 218 770 220 720 Z" fill="' + glass.lo + '" opacity="0.55"/>' +
        '<path d="M262 560 C256 640 258 720 270 760" stroke="#FFFFFF" stroke-width="14" opacity="0.45" fill="none" stroke-linecap="round"/>' +
        '<rect x="322" y="190" width="156" height="26" rx="8" fill="' + glass.lo + '" opacity="0.8"/>' +
        '<ellipse cx="400" cy="192" rx="78" ry="14" fill="' + glass.hi + '" opacity="0.7"/>';
    }
    return shadow(id, 410, 810, 240, 28) +
      '<g>' + body.replace('/>', ' fill="url(#gl' + id + ')"/>') + '</g>' +
      '<g>' + body.replace('/>', ' fill="' + glass.mid + '" opacity="0.42"/>') + '</g>' +
      '<path d="M226 600 L574 600 L580 720 C582 770 550 790 500 790 L300 790 C250 790 218 770 220 720 Z" fill="' + glass.lo + '" opacity="0.35"/>' +
      '<g>' + body.replace('/>', ' fill="none" stroke="' + glass.edge + '" stroke-width="3" opacity="0.55"/>') + '</g>' +
      '<path d="M262 560 C256 640 258 720 270 760" stroke="#FFFFFF" stroke-width="14" opacity="0.6" fill="none" stroke-linecap="round"/>' +
      '<rect x="322" y="190" width="156" height="26" rx="8" fill="' + glass.hi + '" opacity="0.6" stroke="' + glass.edge + '" stroke-width="2"/>';
  }

  function cup(id, f, view) {
    const s = 'url(#mv' + id + ')';
    const one = function (x, y, sc) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
        '<path d="M0 0 C4 150 30 210 110 210 C190 210 216 150 220 0 Z" fill="' + s + '"/>' +
        '<ellipse cx="110" cy="0" rx="110" ry="24" fill="' + f.hi + '"/>' +
        '<ellipse cx="110" cy="3" rx="96" ry="17" fill="' + f.lo + '" opacity="0.6"/>' +
        '<path d="M26 30 C30 130 50 180 90 196" stroke="' + f.hi + '" stroke-width="7" fill="none" opacity="0.4" stroke-linecap="round"/></g>';
    };
    if (view === 1) {
      return shadow(id, 410, 790, 220, 26) + one(290, 560, 1.05);
    }
    return shadow(id, 300, 800, 180, 22) + shadow(id, 560, 760, 170, 20) +
      one(150, 580, 1.0) + one(450, 540, 0.95);
  }

  function plate(id, f, view) {
    const s = 'url(#mv' + id + ')';
    if (view === 1) {
      return shadow(id, 420, 800, 320, 30) +
        '<ellipse cx="400" cy="560" rx="330" ry="200" fill="' + f.lo + '"/>' +
        '<ellipse cx="400" cy="548" rx="330" ry="200" fill="' + s + '"/>' +
        '<ellipse cx="400" cy="548" rx="230" ry="136" fill="' + f.hi + '" opacity="0.55"/>' +
        '<ellipse cx="400" cy="548" rx="230" ry="136" fill="none" stroke="' + f.lo + '" stroke-width="2" opacity="0.5"/>';
    }
    return shadow(id, 410, 520, 320, 320) +
      '<circle cx="400" cy="500" r="310" fill="' + f.lo + '"/>' +
      '<circle cx="400" cy="494" r="310" fill="' + s + '"/>' +
      '<circle cx="400" cy="494" r="220" fill="' + f.hi + '" opacity="0.45"/>' +
      '<circle cx="400" cy="494" r="220" fill="none" stroke="' + f.lo + '" stroke-width="2" opacity="0.5"/>' +
      '<circle cx="400" cy="494" r="300" fill="none" stroke="' + f.hi + '" stroke-width="3" opacity="0.6"/>';
  }

  function bottle(id, f, view) {
    const s = 'url(#m' + id + ')';
    const shape = 'M320 330 L320 290 L480 290 L480 330 C540 350 560 400 560 450 L560 760 C560 790 540 800 510 800 L290 800 C260 800 240 790 240 760 L240 450 C240 400 260 350 320 330 Z';
    const cap = '<rect x="330" y="200" width="140" height="96" rx="6" fill="#1E1B18"/><rect x="344" y="214" width="10" height="70" fill="#3A3530"/>';
    const labelFill = view === 1 ? '#EFE7D8' : '#F6F1E7';
    return shadow(id, 410, 820, 230, 26) + cap +
      '<path d="' + shape + '" fill="' + f.mid + '"/>' +
      '<path d="' + shape + '" fill="url(#m' + id + ')" opacity="0.55"/>' +
      '<path d="M276 440 C270 540 270 680 278 770" stroke="#FFFFFF" stroke-width="16" opacity="0.35" fill="none" stroke-linecap="round"/>' +
      '<path d="' + shape + '" fill="none" stroke="' + f.edge + '" stroke-width="3" opacity="0.6"/>' +
      '<rect x="290" y="500" width="220" height="200" fill="' + labelFill + '"/>' +
      '<rect x="300" y="510" width="200" height="180" fill="none" stroke="#B9AC96" stroke-width="1.5"/>' +
      '<text x="400" y="575" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="40" fill="#2A2622" letter-spacing="6">VELOUR</text>' +
      '<line x1="350" y1="596" x2="450" y2="596" stroke="#8C7F6A" stroke-width="1"/>' +
      '<text x="400" y="630" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" fill="#5A5146" letter-spacing="4">' + (view === 1 ? 'BOTANICAL OIL' : 'NEROLI · 50 ML') + '</text>' +
      '<text x="400" y="662" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#8C7F6A" letter-spacing="3">ATELIER SERIES</text>';
  }

  function vase(id, f, view) {
    const s = 'url(#mv' + id + ')';
    const stems = function (dx) {
      return '<g stroke="#6F7A5E" stroke-width="4" fill="none" stroke-linecap="round">' +
        '<path d="M' + (400 + dx) + ' 330 C' + (390 + dx) + ' 240 ' + (360 + dx) + ' 180 ' + (330 + dx) + ' 110"/>' +
        '<path d="M' + (400 + dx) + ' 330 C' + (410 + dx) + ' 230 ' + (440 + dx) + ' 170 ' + (470 + dx) + ' 90"/>' +
        '<path d="M' + (400 + dx) + ' 330 C' + (400 + dx) + ' 250 ' + (400 + dx) + ' 180 ' + (405 + dx) + ' 70"/></g>' +
        '<g fill="#8C987A" opacity="0.9">' +
        '<ellipse cx="' + (352 + dx) + '" cy="190" rx="14" ry="34" transform="rotate(-35 ' + (352 + dx) + ' 190)"/>' +
        '<ellipse cx="' + (318 + dx) + '" cy="140" rx="12" ry="30" transform="rotate(-40 ' + (318 + dx) + ' 140)"/>' +
        '<ellipse cx="' + (446 + dx) + '" cy="180" rx="14" ry="34" transform="rotate(35 ' + (446 + dx) + ' 180)"/>' +
        '<ellipse cx="' + (478 + dx) + '" cy="120" rx="12" ry="30" transform="rotate(30 ' + (478 + dx) + ' 120)"/>' +
        '<ellipse cx="' + (386 + dx) + '" cy="160" rx="12" ry="32" transform="rotate(-12 ' + (386 + dx) + ' 160)"/>' +
        '<ellipse cx="' + (420 + dx) + '" cy="120" rx="12" ry="32" transform="rotate(14 ' + (420 + dx) + ' 120)"/></g>' +
        '<g fill="#C9B48A"><circle cx="' + (330 + dx) + '" cy="106" r="12"/><circle cx="' + (470 + dx) + '" cy="86" r="12"/><circle cx="' + (405 + dx) + '" cy="66" r="13"/></g>';
    };
    if (view === 1) {
      return shadow(id, 410, 830, 220, 26) +
        '<path d="M300 340 C240 420 230 640 280 800 L520 800 C570 640 560 420 500 340 Z" fill="' + s + '"/>' +
        '<ellipse cx="400" cy="340" rx="100" ry="22" fill="' + f.lo + '"/>' +
        '<path d="M300 420 C280 540 284 680 310 770" stroke="' + f.hi + '" stroke-width="14" opacity="0.35" fill="none" stroke-linecap="round"/>';
    }
    return stems(0) + shadow(id, 410, 830, 220, 26) +
      '<path d="M340 320 L340 360 C280 400 240 520 250 660 C256 750 300 810 400 810 C500 810 544 750 550 660 C560 520 520 400 460 360 L460 320 Z" fill="' + s + '"/>' +
      '<ellipse cx="400" cy="320" rx="60" ry="14" fill="' + f.lo + '"/>' +
      '<path d="M290 520 C282 620 296 720 330 780" stroke="' + f.hi + '" stroke-width="14" opacity="0.35" fill="none" stroke-linecap="round"/>';
  }

  function candle(id, f, view) {
    const s = 'url(#m' + id + ')';
    const vessel = '<path d="M250 420 L250 770 C250 800 270 810 300 810 L500 810 C530 810 550 800 550 770 L550 420 Z" fill="' + s + '"/>' +
      '<ellipse cx="400" cy="420" rx="150" ry="34" fill="' + f.hi + '"/>' +
      '<ellipse cx="400" cy="424" rx="132" ry="26" fill="' + (view === 1 ? '#E9DFC9' : '#F4EDDD') + '"/>';
    if (view === 1) {
      return shadow(id, 410, 830, 220, 26) + vessel +
        '<rect x="394" y="392" width="12" height="34" fill="#2A2622"/>' +
        '<path d="M400 392 C384 370 392 346 400 330 C408 346 416 370 400 392 Z" fill="#F2C46B"/><path d="M400 388 C392 374 396 360 400 350 C404 360 408 374 400 388 Z" fill="#FFF4D6"/>';
    }
    return shadow(id, 410, 830, 220, 26) + vessel +
      '<rect x="394" y="396" width="12" height="30" fill="#2A2622"/>' +
      '<text x="400" y="620" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="44" fill="' + f.edge + '" letter-spacing="8" opacity="0.85">VELOUR</text>' +
      '<text x="400" y="656" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="' + f.edge + '" letter-spacing="4" opacity="0.7">FIG &amp; CEDAR</text>';
  }

  function soap(id, f, view) {
    const s = 'url(#mv' + id + ')';
    const bar = function (x, y, rot) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
        '<rect x="0" y="20" width="300" height="120" rx="40" fill="' + f.lo + '"/>' +
        '<rect x="0" y="0" width="300" height="120" rx="40" fill="' + s + '"/>' +
        '<rect x="30" y="34" width="240" height="52" rx="20" fill="none" stroke="' + f.lo + '" stroke-width="2" opacity="0.5"/>' +
        '<text x="150" y="68" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="30" fill="' + f.edge + '" letter-spacing="6" opacity="0.8">VELOUR</text></g>';
    };
    if (view === 1) return shadow(id, 410, 720, 240, 26) + bar(250, 480, -6);
    return shadow(id, 400, 800, 280, 26) + bar(230, 560, -4) + bar(270, 410, 3);
  }

  const DRAW = { hoops: hoops, cuff: cuff, pendant: pendant, signet: signet, bowl: bowl, carafe: carafe, cup: cup, plate: plate, bottle: bottle, vase: vase, candle: candle, soap: soap };

  function product(kind, finish, view, bgName) {
    const id = 'p' + (++uid);
    const f = FINISH[finish] || FINISH.gold;
    const bg = BG[bgName || 'warm'];
    const dark = bgName === 'ink';
    const draw = DRAW[kind] || hoops;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">' +
      defs(id, f, bg, dark) + stage(id, dark) + draw(id, f, view || 0) + grain(id) + '</svg>';
  }

  // Editorial hero still life: plinth, vase with branches, bowl, jewelry dish
  function hero(tone) {
    const id = 'h' + (++uid);
    const dark = tone === 'ink';
    const bg = dark ? BG.ink : ['#EDE5D8', '#D9CDBA'];
    const f = FINISH.sand, porc = FINISH.porcelain, gold = FINISH.gold;
    let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
    s += '<defs>' +
      '<linearGradient id="bg' + id + '" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="' + bg[0] + '"/><stop offset="1" stop-color="' + bg[1] + '"/></linearGradient>' +
      '<radialGradient id="spot' + id + '" cx="0.7" cy="0.15" r="0.8"><stop offset="0" stop-color="#FFF8EC" stop-opacity="' + (dark ? 0.16 : 0.85) + '"/><stop offset="1" stop-color="#FFF8EC" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="mv' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + f.lo + '"/><stop offset="0.35" stop-color="' + f.hi + '"/><stop offset="0.7" stop-color="' + f.mid + '"/><stop offset="1" stop-color="' + f.lo + '"/></linearGradient>' +
      '<linearGradient id="por' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + porc.lo + '"/><stop offset="0.35" stop-color="#FFFFFF"/><stop offset="1" stop-color="' + porc.lo + '"/></linearGradient>' +
      '<linearGradient id="g' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + gold.lo + '"/><stop offset="0.4" stop-color="' + gold.hi + '"/><stop offset="1" stop-color="' + gold.mid + '"/></linearGradient>' +
      '<linearGradient id="pl' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E4D9C7"/><stop offset="0.6" stop-color="#D3C5AF"/><stop offset="1" stop-color="#BAAA92"/></linearGradient>' +
      '<linearGradient id="wall' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3A2E20" stop-opacity="0.18"/></linearGradient>' +
      '<radialGradient id="sh' + id + '"><stop offset="0" stop-color="#1A1612" stop-opacity="0.32"/><stop offset="1" stop-color="#1A1612" stop-opacity="0"/></radialGradient>' +
      '<filter id="grain' + id + '"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.17  0 0 0 0 0.13  0 0 0 0.08 0"/></filter>' +
      '<filter id="blur' + id + '"><feGaussianBlur stdDeviation="18"/></filter>' +
      '</defs>';
    s += '<rect width="1200" height="1500" fill="url(#bg' + id + ')"/>';
    s += '<rect width="1200" height="1500" fill="url(#spot' + id + ')"/>';
    // window light shadow cast on wall
    s += '<g opacity="0.16" fill="#4A3A28"><polygon points="120,0 300,0 640,1500 380,1500"/><polygon points="420,0 470,0 820,1500 740,1500"/></g>';
    s += '<rect y="900" width="1200" height="600" fill="url(#wall' + id + ')"/>';
    // floor line
    s += '<rect y="1180" width="1200" height="320" fill="#CBBDA7" opacity="0.55"/>';
    s += '<line x1="0" y1="1180" x2="1200" y2="1180" stroke="#A8977F" stroke-width="2" opacity="0.5"/>';
    // branches in vase (behind)
    s += '<g stroke="#5E5646" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.9">' +
      '<path d="M640 640 C620 480 560 360 470 220"/><path d="M650 640 C660 460 720 330 820 180"/><path d="M646 640 C650 470 640 320 610 140"/>' +
      '<path d="M560 380 C520 350 480 350 440 330"/><path d="M720 360 C770 340 800 310 830 300"/><path d="M630 300 C600 270 590 240 580 210"/></g>';
    s += '<g fill="#7E8768" opacity="0.85">' +
      '<ellipse cx="500" cy="270" rx="16" ry="44" transform="rotate(-40 500 270)"/><ellipse cx="540" cy="330" rx="15" ry="40" transform="rotate(-30 540 330)"/>' +
      '<ellipse cx="470" cy="222" rx="13" ry="36" transform="rotate(-45 470 222)"/><ellipse cx="760" cy="250" rx="16" ry="44" transform="rotate(38 760 250)"/>' +
      '<ellipse cx="800" cy="200" rx="13" ry="36" transform="rotate(42 800 200)"/><ellipse cx="700" cy="330" rx="15" ry="40" transform="rotate(28 700 330)"/>' +
      '<ellipse cx="612" cy="200" rx="14" ry="40" transform="rotate(-8 612 200)"/><ellipse cx="626" cy="270" rx="14" ry="40" transform="rotate(10 626 270)"/>' +
      '<ellipse cx="450" cy="330" rx="12" ry="30" transform="rotate(-60 450 330)"/><ellipse cx="826" cy="300" rx="12" ry="30" transform="rotate(60 826 300)"/></g>';
    // tall plinth
    s += '<ellipse cx="660" cy="1190" rx="300" ry="34" fill="url(#sh' + id + ')"/>';
    s += '<rect x="470" y="760" width="360" height="420" fill="url(#pl' + id + ')"/>';
    s += '<polygon points="830,760 880,730 880,1150 830,1180" fill="#B5A58C"/>';
    s += '<polygon points="470,760 520,730 880,730 830,760" fill="#EFE6D6"/>';
    // vase on plinth
    s += '<ellipse cx="650" cy="770" rx="150" ry="20" fill="url(#sh' + id + ')"/>';
    s += '<path d="M590 600 L590 640 C520 680 480 760 540 770 L760 770 C820 760 780 680 710 640 L710 600 Z" fill="url(#mv' + id + ')"/>';
    s += '<ellipse cx="650" cy="600" rx="60" ry="14" fill="' + f.lo + '"/>';
    s += '<path d="M548 690 C540 720 546 746 560 758" stroke="#FFF6E6" stroke-width="12" opacity="0.35" fill="none" stroke-linecap="round"/>';
    // low plinth left with bowl
    s += '<rect x="120" y="980" width="330" height="200" fill="url(#pl' + id + ')"/>';
    s += '<polygon points="450,980 490,956 490,1156 450,1180" fill="#B5A58C"/>';
    s += '<polygon points="120,980 160,956 490,956 450,980" fill="#EFE6D6"/>';
    s += '<ellipse cx="290" cy="985" rx="150" ry="16" fill="url(#sh' + id + ')"/>';
    s += '<path d="M140 860 C146 960 200 984 290 984 C380 984 434 960 440 860 Z" fill="url(#por' + id + ')"/>';
    s += '<ellipse cx="290" cy="860" rx="150" ry="30" fill="#FFFFFF"/>';
    s += '<ellipse cx="290" cy="864" rx="132" ry="22" fill="#D9D0C1"/>';
    // jewelry dish right with hoops
    s += '<ellipse cx="960" cy="1186" rx="200" ry="22" fill="url(#sh' + id + ')"/>';
    s += '<ellipse cx="960" cy="1160" rx="190" ry="40" fill="#CFC2AD"/>';
    s += '<ellipse cx="960" cy="1150" rx="190" ry="40" fill="url(#por' + id + ')"/>';
    s += '<ellipse cx="960" cy="1150" rx="150" ry="28" fill="#E6DED0"/>';
    s += '<g transform="rotate(-12 930 1130)"><ellipse cx="930" cy="1130" rx="70" ry="40" fill="none" stroke="url(#g' + id + ')" stroke-width="12"/></g>';
    s += '<g transform="rotate(14 1000 1140)"><ellipse cx="1000" cy="1140" rx="62" ry="36" fill="none" stroke="url(#g' + id + ')" stroke-width="12"/></g>';
    s += '<rect width="1200" height="1500" filter="url(#grain' + id + ')"/>';
    s += '</svg>';
    return s;
  }

  // Lookbook panels
  function lookbook(variant) {
    const id = 'l' + (++uid);
    if (variant === 'portrait') {
      // tall: pendant on linen with soft shadow
      const f = FINISH.gold;
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + defs(id, f, ['#E8DFD1', '#D2C4AF'], false) +
        '<rect width="800" height="1100" fill="url(#bg' + id + ')"/>' +
        '<g opacity="0.12" fill="#4A3A28"><polygon points="0,0 120,0 420,1100 240,1100"/></g>' +
        '<path d="M0 760 C200 720 600 800 800 740 L800 1100 L0 1100 Z" fill="#D8CBB6" opacity="0.7"/>' +
        '<ellipse cx="410" cy="860" rx="220" ry="30" fill="url(#sh' + id + ')"/>' +
        '<path d="M150 0 C230 420 570 420 650 0" fill="none" stroke="url(#m' + id + ')" stroke-width="5"/>' +
        '<rect x="384" y="372" width="32" height="60" rx="14" fill="none" stroke="url(#m' + id + ')" stroke-width="8"/>' +
        '<ellipse cx="400" cy="640" rx="160" ry="200" fill="url(#m' + id + ')"/>' +
        '<path d="M310 540 C330 480 370 450 420 440" stroke="' + f.hi + '" stroke-width="10" fill="none" opacity="0.6" stroke-linecap="round"/>' +
        grain(id) + '</svg>';
    }
    if (variant === 'table') {
      const f = FINISH.porcelain;
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + defs(id, f, ['#E6E8DF', '#D2D6C7'], false) +
        '<rect width="1200" height="800" fill="url(#bg' + id + ')"/>' +
        '<rect y="520" width="1200" height="280" fill="#C9CDBD" opacity="0.6"/>' +
        '<ellipse cx="600" cy="640" rx="420" ry="40" fill="url(#sh' + id + ')"/>' +
        '<ellipse cx="600" cy="600" rx="400" ry="90" fill="#CFC6B6"/><ellipse cx="600" cy="588" rx="400" ry="90" fill="#FBFAF6"/>' +
        '<ellipse cx="600" cy="588" rx="280" ry="60" fill="#EFEBE2"/>' +
        '<path d="M420 330 C426 520 470 590 600 590 C730 590 774 520 780 330 Z" fill="#E3D2BA"/>' +
        '<ellipse cx="600" cy="330" rx="180" ry="36" fill="#F3E6D2"/><ellipse cx="600" cy="334" rx="160" ry="28" fill="#B0936F" opacity="0.6"/>' +
        '<g transform="translate(880 380)"><path d="M0 0 L0 40 C-50 70 -70 130 -60 200 L60 200 C70 130 50 70 0 40 Z" fill="#B8742E" opacity="0.85"/><rect x="-22" y="-60" width="44" height="64" rx="4" fill="#1E1B18"/></g>' +
        grain(id) + '</svg>';
    }
    // craft: hands-free studio shelf with bottles
    const f = FINISH.amber;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + defs(id, f, ['#EFE7DB', '#DCCFBC'], false) +
      '<rect width="1200" height="800" fill="url(#bg' + id + ')"/>' +
      '<rect x="140" y="560" width="920" height="26" fill="#C7B79F"/><rect x="140" y="586" width="920" height="10" fill="#AE9D84"/>' +
      '<g transform="translate(260 230)"><rect x="30" y="0" width="70" height="50" rx="4" fill="#1E1B18"/><path d="M20 50 L110 50 C140 64 150 90 150 120 L150 320 L-20 320 L-20 120 C-20 90 -10 64 20 50Z" fill="#B8742E"/><rect x="0" y="160" width="130" height="100" fill="#F6F1E7"/></g>' +
      '<g transform="translate(560 160)"><rect x="40" y="0" width="80" height="60" rx="4" fill="#1E1B18"/><path d="M30 60 L130 60 C170 76 180 110 180 140 L180 390 L-20 390 L-20 140 C-20 110 -10 76 30 60Z" fill="#5E5953"/><rect x="10" y="200" width="140" height="110" fill="#F6F1E7"/></g>' +
      '<g transform="translate(860 300)"><path d="M0 60 C-40 90 -50 200 -30 250 L110 250 C130 200 120 90 80 60 L80 20 L0 20 Z" fill="#DCC4A4"/><ellipse cx="40" cy="20" rx="40" ry="10" fill="#B0936F"/></g>' +
      grain(id) + '</svg>';
  }

  root.VelourArt = { product: product, hero: hero, lookbook: lookbook, FINISH: FINISH };
})(typeof window !== 'undefined' ? window : globalThis);
