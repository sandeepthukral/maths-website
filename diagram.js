// Draws a supply and demand diagram as an SVG string from the functions in a mark scheme.
// Lines are P = intercept + slope * Q. Patterns and dashes keep it readable in black and white.
function renderDiagram(spec) {
  const W = 680, LEFT = 150, RIGHT = 110, TOP = 34, PLOT_H = 440;
  const PLOT_W = W - LEFT - RIGHT;
  const areas = spec.areas || [];
  const bottom = TOP + PLOT_H;
  const H = bottom + 84 + areas.length * 24;
  const px = x => LEFT + x / spec.xAxis.max * PLOT_W;
  const py = y => bottom - y / spec.yAxis.max * PLOT_H;
  const fmt = n => n.toLocaleString('en-GB');
  const attrs = (x1, y1, x2, y2) => `x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"`;
  const text = (x, y, content, extra = '') => `<text x="${x}" y="${y}" ${extra}>${content}</text>`;
  const out = [];

  // Values with their own bold label, so the plain tick label next to it can be left out.
  const keyX = spec.points.filter(p => p.xLabel);
  const keyY = spec.points.filter(p => p.yLabel).sort((a, b) => b.y - a.y);

  /* Shaded areas, under everything else */
  areas.forEach(a => {
    const points = a.polygon.map(([x, y]) => `${px(x)},${py(y)}`).join(' ');
    out.push(`<polygon class="dg-area" points="${points}" fill="url(#dg-${a.pattern})" stroke="#111" stroke-width="0.75"/>`);
  });

  /* Axes and ticks */
  out.push(`<line class="dg-axis" ${attrs(LEFT, TOP - 12, LEFT, bottom)}/>`);
  out.push(`<line class="dg-axis" ${attrs(LEFT, bottom, LEFT + PLOT_W + 12, bottom)}/>`);
  for (let x = 0; x <= spec.xAxis.max; x += spec.xAxis.step) {
    out.push(`<line class="dg-tick" ${attrs(px(x), bottom, px(x), bottom + 5)}/>`);
    if (!keyX.some(p => Math.abs(px(p.x) - px(x)) < 24)) out.push(text(px(x), bottom + 20, fmt(x), 'text-anchor="middle"'));
  }
  for (let y = spec.yAxis.step; y <= spec.yAxis.max; y += spec.yAxis.step) {
    out.push(`<line class="dg-tick" ${attrs(LEFT - 5, py(y), LEFT, py(y))}/>`);
    if (!keyY.some(p => Math.abs(py(p.y) - py(y)) < 14)) out.push(text(LEFT - 9, py(y) + 4, fmt(y), 'text-anchor="end"'));
  }
  out.push(text(LEFT, 14, spec.yAxis.label, 'text-anchor="middle" class="dg-strong"'));
  out.push(text(LEFT + PLOT_W / 2, bottom + 66, spec.xAxis.label, 'text-anchor="middle" class="dg-strong"'));

  /* Dashed guides from the key points to the axes */
  spec.points.forEach(p => {
    const guides = p.guides || '';
    if (guides.includes('x')) out.push(`<line class="dg-guide" ${attrs(px(p.x), py(p.y), px(p.x), bottom)}/>`);
    if (guides.includes('y')) out.push(`<line class="dg-guide" ${attrs(LEFT, py(p.y), px(p.x), py(p.y))}/>`);
  });

  /* Key values sit outside the ticks, joined to the axis by a thin line */
  keyX.forEach(p => {
    out.push(`<line class="dg-tick" ${attrs(px(p.x), bottom, px(p.x), bottom + 28)}/>`);
    out.push(text(px(p.x), bottom + 42, p.xLabel, 'text-anchor="middle" class="dg-strong"'));
  });
  let lastY = -Infinity;
  keyY.forEach(p => {
    const labelY = Math.max(py(p.y), lastY + 17);
    out.push(`<polyline class="dg-tick" points="${LEFT},${py(p.y)} ${LEFT - 40},${py(p.y)} ${LEFT - 48},${labelY}"/>`);
    p.yLabel.split('\n').forEach((part, i) => {
      lastY = labelY + i * 14;
      out.push(text(LEFT - 52, lastY + 4, part, `text-anchor="end"${i ? ' class="dg-small"' : ' class="dg-strong"'}`));
    });
  });

  /* Curves */
  spec.lines.forEach(l => {
    const at = x => l.intercept + l.slope * x;
    out.push(`<line class="dg-curve${l.dash ? ' dg-curve--dash' : ''}" data-curve="${l.label}" ${attrs(px(l.xFrom), py(at(l.xFrom)), px(l.xTo), py(at(l.xTo)))}/>`);
    if (l.labelAt !== undefined) out.push(text(px(l.labelAt) + 10, py(at(l.labelAt)) - 6, l.label, 'class="dg-name"'));
    else if (l.xTo < spec.xAxis.max) out.push(text(px(l.xTo) + 4, py(at(l.xTo)) - 8, l.label, 'class="dg-name"'));
    else out.push(text(px(l.xTo) + 8, py(at(l.xTo)) + 5, l.label, 'class="dg-name"'));
  });
  (spec.hlines || []).forEach(h => {
    out.push(`<line class="dg-curve dg-curve--limit" data-curve="${h.label}" ${attrs(LEFT, py(h.y), LEFT + PLOT_W, py(h.y))}/>`);
    out.push(text(LEFT + PLOT_W + 8, py(h.y) + 5, h.label, 'class="dg-strong"'));
  });

  /* Arrows and points */
  (spec.arrows || []).forEach(a => {
    const [x1, y1, x2, y2] = [px(a.from[0]), py(a.from[1]), px(a.to[0]), py(a.to[1])];
    const [dx, dy] = a.labelOffset || [0, 0];
    out.push(`<line class="dg-arrow" ${attrs(x1, y1, x2, y2)} marker-start="url(#dg-head)" marker-end="url(#dg-head)"/>`);
    // A thin line joins the label to its arrow when the label sits apart from it.
    if (a.leader) out.push(`<line class="dg-tick" ${attrs((x1 + x2) / 2 + dx / 2, (y1 + y2) / 2 + dy + 4, (x1 + x2) / 2, (y1 + y2) / 2)}/>`);
    out.push(text((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, a.label, 'text-anchor="middle" class="dg-strong"'));
  });
  spec.points.forEach(p => {
    out.push(`<circle class="dg-point" cx="${px(p.x)}" cy="${py(p.y)}" r="4"/>`);
    if (p.label) out.push(text(px(p.x) + p.labelOffset[0], py(p.y) + p.labelOffset[1], p.label, 'text-anchor="middle" class="dg-name"'));
  });

  /* Legend */
  areas.forEach((a, i) => {
    const y = bottom + 84 + i * 24;
    out.push(`<rect x="${LEFT}" y="${y}" width="26" height="16" fill="url(#dg-${a.pattern})" stroke="#111" stroke-width="0.75"/>`);
    out.push(text(LEFT + 34, y + 13, a.label));
  });

  return `
    <svg class="diagram" viewBox="0 0 ${W} ${H}" role="img" aria-label="${spec.alt}"
         data-plot="${[LEFT, TOP, PLOT_W, PLOT_H].join(' ')}" data-max="${spec.xAxis.max} ${spec.yAxis.max}">
      <defs>
        <pattern id="dg-A" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#2563eb" fill-opacity="0.16"/><line y2="8" stroke="#1e3a8a" stroke-width="1.5"/>
        </pattern>
        <pattern id="dg-B" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#ea580c" fill-opacity="0.35"/><path d="M0 0H4M0 0V4" stroke="#7c2d12" stroke-width="1"/>
        </pattern>
        <pattern id="dg-C" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#64748b" fill-opacity="0.12"/><circle cx="3" cy="3" r="1.1" fill="#334155"/>
        </pattern>
        <marker id="dg-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z"/>
        </marker>
      </defs>
      ${out.join('\n      ')}
    </svg>`;
}
