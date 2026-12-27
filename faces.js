// Пиксельные лица стикеров: # — клетка лица.
(() => {
  const maps = {
    g: ['.##..##.', '.##..##.', '........', '#......#', '##....##', '.######.'],
    y: ['.##..##.', '.##..##.', '........', '........', '.######.', '.######.'],
    r: ['.##..##.', '.##..##.', '........', '.######.', '##....##', '#......#'],
  };
  window.face = kind => {
    const cells = maps[kind].flatMap((row, y) => [...row].map((c, x) =>
      c === '#' ? `<rect x="${x * 10 + .6}" y="${y * 10 + .6}" width="8.8" height="8.8" rx="2"/>` : '')).join('');
    return `<svg class="face" viewBox="0 0 80 60" aria-hidden="true">${cells}</svg>`;
  };
  // Гирлянда и снег одинаковы на обеих страницах.
  window.festive = flakes => {
    const g = document.createElement('div');
    g.className = 'garland'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = '<i></i>'.repeat(40);
    const s = document.createElement('div');
    s.className = 'snow'; s.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < flakes; i++) {
      const f = document.createElement('i'), size = 3 + Math.random() * 6;
      f.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;opacity:${.25 + Math.random() * .5};` +
        `animation-duration:${9 + Math.random() * 14}s;animation-delay:-${Math.random() * 23}s`;
      s.append(f);
    }
    document.body.prepend(s, g);
  };
})();
