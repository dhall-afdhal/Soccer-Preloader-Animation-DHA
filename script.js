// Fungsi untuk membuat elemen SVG dengan atribut
function createSVGElement(tag, attributes = {}, children = []) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attributes).forEach(([key, value]) => {
    if (key === 'textContent') {
      element.textContent = value;
    } else {
      element.setAttribute(key, value);
    }
  });
  children.forEach(child => {
    if (typeof child === 'string') {
      element.appendChild(document.createTextNode(child));
    } else {
      element.appendChild(child);
    }
  });
  return element;
}

// Fungsi untuk membuat elemen HTML
function createHTMLElement(tag, attributes = {}, children = []) {
  const element = document.createElement(tag);
  Object.entries(attributes).forEach(([key, value]) => {
    if (key === 'textContent') {
      element.textContent = value;
    } else if (key === 'innerHTML') {
      element.innerHTML = value;
    } else {
      element.setAttribute(key, value);
    }
  });
  children.forEach(child => {
    if (typeof child === 'string') {
      element.appendChild(document.createTextNode(child));
    } else {
      element.appendChild(child);
    }
  });
  return element;
}

// Fungsi utama untuk membuat struktur preloader SVG
function createSoccerPreloader() {
  // Membuat SVG utama
  const svg = createSVGElement('svg', {
    class: 'pl',
    viewBox: '0 0 56 56',
    width: '56px',
    height: '56px',
    role: 'img',
    'aria-label': 'Soccer ball'
  });

  // Membuat clipPath
  const clipPath = createSVGElement('clipPath', { id: 'ball-clip' });
  clipPath.appendChild(createSVGElement('circle', { r: '8' }));

  // Membuat defs
  const defs = createSVGElement('defs');

  // Membuat path hex
  const hexPath = createSVGElement('path', {
    id: 'hex',
    d: 'M 0 -9.196 L 8 -4.577 L 8 4.661 L 0 9.28 L -8 4.661 L -8 -4.577 Z'
  });

  // Membuat hex-chunk
  const hexChunk = createSVGElement('g', {
    id: 'hex-chunk',
    fill: 'none',
    stroke: 'hsl(var(--hue),10%,10%)',
    'stroke-width': '0.5'
  });
  hexChunk.appendChild(createSVGElement('use', {
    href: '#hex',
    fill: 'hsl(var(--hue),10%,10%)'
  }));
  hexChunk.appendChild(createSVGElement('use', {
    href: '#hex',
    transform: 'translate(16,0)'
  }));
  hexChunk.appendChild(createSVGElement('use', {
    href: '#hex',
    transform: 'rotate(60) translate(16,0)'
  }));

  // Membuat hex-pattern
  const hexPattern = createSVGElement('g', {
    id: 'hex-pattern',
    transform: 'scale(0.333)'
  });
  
  const hexPatternTransforms = [
    '',
    'rotate(30) translate(0,48) rotate(-30)',
    'rotate(-180) translate(0,27.7) rotate(180)',
    'rotate(-120) translate(0,27.7) rotate(120)',
    'rotate(-60) translate(0,27.7) rotate(60)',
    'translate(0,27.7)',
    'rotate(60) translate(0,27.7) rotate(-60)',
    'rotate(120) translate(0,27.7) rotate(-120)'
  ];

  hexPatternTransforms.forEach(transform => {
    const use = createSVGElement('use', { href: '#hex-chunk' });
    if (transform) {
      use.setAttribute('transform', transform);
    }
    hexPattern.appendChild(use);
  });

  // Membuat ball-texture
  const ballTexture = createSVGElement('g', {
    id: 'ball-texture',
    transform: 'translate(0,-3.5)'
  });
  
  const textureTransforms = [
    'translate(-48,0)',
    'translate(-32,0)',
    'translate(-16,0)',
    'translate(0,0)',
    'translate(16,0)'
  ];

  textureTransforms.forEach(transform => {
    ballTexture.appendChild(createSVGElement('use', {
      href: '#hex-pattern',
      transform: transform
    }));
  });

  // Menambahkan elemen ke defs
  defs.appendChild(hexPath);
  defs.appendChild(hexChunk);
  defs.appendChild(hexPattern);
  defs.appendChild(ballTexture);

  // Membuat filters
  const filterInside = createSVGElement('filter', { id: 'ball-shadow-inside' });
  filterInside.appendChild(createSVGElement('feGaussianBlur', {
    in: 'SourceGraphic',
    stdDeviation: '2'
  }));

  const filterOutside = createSVGElement('filter', { id: 'ball-shadow-outside' });
  filterOutside.appendChild(createSVGElement('feGaussianBlur', {
    in: 'SourceGraphic',
    stdDeviation: '1'
  }));

  // Membuat grup utama dengan transform
  const mainGroup = createSVGElement('g', { transform: 'translate(28,28)' });

  // Membuat stripe dot groups
  const stripeDotGroups = [
    {
      fill: 'var(--red)',
      dots: [
        { rotate: 32, translate: -18.25 },
        { rotate: 87, translate: -18.25 },
        { rotate: 103, translate: -18.25 },
        { rotate: 138, translate: -18.25 },
        { rotate: 228, translate: -18.25 },
        { rotate: 243, translate: -18.25 },
        { rotate: 328, translate: -18.25 }
      ]
    },
    {
      fill: 'var(--white)',
      dots: [
        { rotate: 41, translate: -15.75 },
        { rotate: 77, translate: -15.75 },
        { rotate: 92, translate: -15.75 },
        { rotate: 146, translate: -15.75 },
        { rotate: 175, translate: -15.75 },
        { rotate: 293, translate: -15.75 },
        { rotate: 314, translate: -15.75 },
        { rotate: 340, translate: -15.75 }
      ]
    },
    {
      fill: 'var(--blue)',
      dots: [
        { rotate: 20, translate: -13.25 },
        { rotate: 55, translate: -13.25 },
        { rotate: 77, translate: -13.25 },
        { rotate: 106, translate: -13.25 },
        { rotate: 128, translate: -13.25 },
        { rotate: 174, translate: -13.25 },
        { rotate: 279, translate: -13.25 }
      ]
    }
  ];

  stripeDotGroups.forEach(group => {
    const dotGroup = createSVGElement('g', {
      class: 'pl__stripe-dot-group',
      fill: group.fill
    });
    
    group.dots.forEach(dot => {
      dotGroup.appendChild(createSVGElement('circle', {
        class: 'pl__stripe-dot',
        transform: `rotate(${dot.rotate}) translate(${dot.translate},0)`
      }));
    });
    
    mainGroup.appendChild(dotGroup);
  });

  // Membuat stripe circles
  const stripeGroup = createSVGElement('g', {
    fill: 'none',
    'stroke-linecap': 'round',
    'stroke-width': '2.5',
    transform: 'rotate(-90)'
  });

  const stripes = [
    { class: 'pl__stripe pl__stripe--1', r: '18.25', stroke: 'var(--red)', strokeDasharray: '114.7 114.7' },
    { class: 'pl__stripe pl__stripe--2', r: '15.75', stroke: 'var(--white)', strokeDasharray: '106.8 106.8' },
    { class: 'pl__stripe pl__stripe--3', r: '13.25', stroke: 'var(--blue)', strokeDasharray: '99 99' }
  ];

  stripes.forEach(stripe => {
    const rotateGroup = createSVGElement('g', { class: 'pl__stripe-rotate' });
    rotateGroup.appendChild(createSVGElement('circle', {
      class: stripe.class,
      r: stripe.r,
      stroke: stripe.stroke,
      'stroke-dasharray': stripe.strokeDasharray
    }));
    stripeGroup.appendChild(rotateGroup);
  });

  mainGroup.appendChild(stripeGroup);

  // Membuat ball group
  const ballGroup = createSVGElement('g', {
    class: 'pl__ball',
    transform: 'translate(0,-15.75)'
  });

  // Ball shadow outside
  ballGroup.appendChild(createSVGElement('circle', {
    class: 'pl__ball-shadow',
    filter: 'url(#ball-shadow-outside)',
    fill: 'hsla(var(--hue),10%,10%,0.5)',
    r: '8',
    cx: '1',
    cy: '1'
  }));

  // Ball circle
  ballGroup.appendChild(createSVGElement('circle', {
    fill: 'var(--white)',
    r: '8'
  }));

  // Ball texture dengan clip-path
  const ballTextureGroup = createSVGElement('g', {
    'clip-path': 'url(#ball-clip)'
  });
  ballTextureGroup.appendChild(createSVGElement('use', {
    class: 'pl__ball-texture',
    href: '#ball-texture'
  }));
  ballGroup.appendChild(ballTextureGroup);

  // Ball shadow inside
  ballGroup.appendChild(createSVGElement('circle', {
    class: 'pl__ball-shadow',
    'clip-path': 'url(#ball-clip)',
    filter: 'url(#ball-shadow-inside)',
    fill: 'none',
    stroke: 'hsla(var(--hue),10%,10%,0.3)',
    'stroke-width': '5',
    r: '12',
    cx: '-4',
    cy: '-4'
  }));

  mainGroup.appendChild(ballGroup);

  // Menambahkan semua elemen ke SVG
  svg.appendChild(clipPath);
  svg.appendChild(defs);
  svg.appendChild(filterInside);
  svg.appendChild(filterOutside);
  svg.appendChild(mainGroup);

  return svg;
}

// Inisialisasi ketika DOM siap
function init() {
  // Membuat SVG dan menambahkan ke body
  const svg = createSoccerPreloader();
  document.body.appendChild(svg);
}

// Eksekusi ketika script dimuat
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

