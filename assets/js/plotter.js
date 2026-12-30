(() => {
  'use strict';

  function fields(line) {
    let separator = /\s+/;
    if (line.includes(';')) separator = ';';
    else if (line.includes(',')) separator = ',';
    else if (line.includes('\t') && !/\d +[+\-.\d]/.test(line)) separator = '\t';
    return line.split(separator).map(value => value.trim().replace(/^"(.*)"$/, '$1').trim());
  }

  function numeric(value) {
    if (/^(?:|na|n\/a|nan|null|[+-]?inf(?:inity)?|\.|\?)$/i.test(value)) return null;
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[ed][+-]?\d+)?$/i.test(value)
      ? Number(value.replace(/d/i, 'e')) : NaN;
  }

  function parseTable(text) {
    // Infer the width from the most common numeric row, not the preamble.
    const lines = text.split(/\r\n?|\n/);
    const rows = [];
    const counts = new Map();
    let width = 0;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim().replace(/(?:^|\s)(?:#|!|%|\/\/|@).*$/, '').trim();
      if (!line || line.startsWith(';')) continue;
      const values = fields(line).map(numeric);
      if (values.length < 2 || !Number.isFinite(values[0]) ||
          values.some(v => v !== null && !Number.isFinite(v))) continue;
      rows.push({ i, values });
      const n = values.length;
      counts.set(n, (counts.get(n) || 0) + 1);
      if (counts.get(n) >= (counts.get(width) || 0)) width = n;
    }
    if (!width) throw new Error('Expected at least two numeric columns.');
    let data = rows.filter(row => row.values.length === width);
    // A numeric timestamp can have the same width as the table. Check for a
    // column heading between an isolated first record and the remaining rows.
    function headingBefore(row, allowComment) {
      for (let i = row.i - 1; i >= 0; i--) {
        let line = lines[i].trim();
        if (!allowComment && /^[#%!;@/]/.test(line)) return [];
        line = line.replace(/^[#%!;@/]+\s*/, '');
        if (!line || /^[-=\s,;]+$/.test(line)) continue;
        const names = fields(line);
        if (names.length === width && names.every(name => name && Number.isNaN(numeric(name)))) return names;
        break;
      }
      return [];
    }
    if (data.length > 1 && headingBefore(data[1], false).length) data = data.slice(1);
    const labels = headingBefore(data[0], true);
    const columns = Array.from({ length: width }, (_, j) => data.map(row => row.values[j]));
    if (!columns.slice(1).some(col => col.some(Number.isFinite))) throw new Error('No numeric Y values.');
    return { columns, labels, skipped: rows.length - data.length };
  }

  const get = id => document.getElementById(id);
  const input = get('source-files');
  const column = get('column');
  const chart = get('chart');
  const settings = get('plot-settings');
  if (matchMedia('(max-width: 670px)').matches) {
    settings.open = false;
    get('series-options').open = false;
  }
  const axes = ['x', 'y'];
  const limits = { x: {}, y: {} };
  function readStyle() {
    return {
      axisWidth: get('axis-width').valueAsNumber,
      ticklen: get('tick-length').valueAsNumber,
      tickSize: get('tick-size').valueAsNumber,
      axisSize: get('axis-size').valueAsNumber,
      x: get('legend-x').valueAsNumber,
      y: get('legend-y').valueAsNumber
    };
  }
  let style = readStyle();
  const inside = () => get('legend-location').value === 'inside';

  function legendLayout() {
    const position = inside()
      ? { orientation: 'v', x: 0, y: 0, xanchor: 'left', yanchor: 'bottom', maxheight: 1 }
      : { orientation: 'h', x: 0, y: 1.02, xanchor: 'left', yanchor: 'bottom' };
    return { ...position, font: { size: 20 } };
  }

  // Map each percentage to the space left after fitting the entire legend.
  function positionLegend() {
    if (chart.hidden || !inside()) return;
    const legend = chart.querySelector('.legend .bg');
    const plot = chart.querySelector('.nsewdrag');
    if (!legend || !plot) return;
    const box = legend.getBBox(), area = plot.getBBox();
    if (!area.width || !area.height) return;
    const x = style.x / 100 * Math.max(0, 1 - box.width / area.width);
    const y = style.y / 100 * Math.max(0, 1 - box.height / area.height);
    if (chart.layout.legend.x !== x || chart.layout.legend.y !== y) {
      Plotly.relayout(chart, { 'legend.x': x, 'legend.y': y });
    }
  }

  get('legend-location').onchange = () => {
    get('legend-position').hidden = !inside();
    if (!chart.hidden) Plotly.relayout(chart, { legend: legendLayout() });
  };
  for (const axis of axes) {
    const number = get('legend-' + axis);
    const slider = get('legend-' + axis + '-slider');
    slider.oninput = () => {
      number.value = Number(slider.value).toFixed(1);
      number.oninput();
    };
    number.oninput = () => {
      if (!number.validity.valid) return;
      slider.value = number.value;
      style[axis] = number.valueAsNumber;
      positionLegend();
    };
  }

  // Use Plotly for tick selection and labels. Draw the frame and ticks as one
  // path so an endpoint tick is part of the same stroke as the axis it meets.
  function alignAxes() {
    if (chart.hidden || !chart.layout) return;
    const plot = chart.querySelector('.nsewdrag');
    if (!plot) return;
    const { x, y, width, height } = plot.getBBox();
    if (!width || !height) return;
    const length = style.ticklen;
    const left = -length / width, bottom = -length / height;
    // Extend each side through the corners, including in SVGs with butt caps.
    const dx = style.axisWidth / (2 * width), dy = style.axisWidth / (2 * height);
    const vertical = [-dy, -dy], horizontal = [-dx, -dx];
    const segments = [];
    for (const tick of chart.querySelectorAll('.xtick.ticks, .ytick.ticks')) {
      const isX = tick.classList.contains('xtick');
      const matrix = tick.transform.baseVal.getItem(0).matrix;
      const distance = isX ? matrix.e - x : y + height - matrix.f;
      const span = isX ? width : height;
      const position = distance / span;
      const edge = Math.round(position);
      // Plotly rounds tick translations to hundredths of a pixel.
      if (Math.abs(distance - edge * span) < 0.01 && (edge === 0 || edge === 1)) {
        if (isX) vertical[edge] += bottom;
        else horizontal[edge] += left;
      } else if (length) {
        segments.push(isX ? `M${position},0V${bottom - dy}` : `M0,${position}H${left - dx}`);
      }
    }
    for (const side of [0, 1]) {
      segments.push(`M${side},${1 + dy}V${vertical[side]}`, `M${1 + dx},${side}H${horizontal[side]}`);
    }
    const path = segments.join(' ');
    const ratio = window.devicePixelRatio || 1;
    const pixels = Math.max(1, Math.round(style.axisWidth * ratio));
    chart.style.setProperty('--frame-width', pixels / ratio + 'px');
    if (chart.layout.shapes[0].path === path) return;
    const update = { 'shapes[0].path': path };
    // Plotly otherwise resets a partially automatic range when a shape changes.
    for (const axis of axes) {
      const key = axis + 'axis';
      const { autorange, range } = chart._fullLayout[key];
      if (autorange === 'min' || autorange === 'max') {
        update[key + '.autorange'] = autorange;
        update[key + '.range'] = autorange === 'min' ? [null, range[1]] : [range[0], null];
      }
    }
    Plotly.relayout(chart, update);
  }

  get('axis-width').oninput = event => {
    if (!event.target.validity.valid) return;
    style.axisWidth = event.target.valueAsNumber;
    if (!chart.hidden) Plotly.relayout(chart, {
      'xaxis.tickwidth': style.axisWidth, 'yaxis.tickwidth': style.axisWidth,
      'shapes[0].line.width': style.axisWidth
    });
  };

  for (const [id, key, property] of [
    ['tick-length', 'ticklen', 'ticklen'],
    ['tick-size', 'tickSize', 'tickfont.size']
  ]) {
    const field = get(id);
    field.oninput = () => {
      if (!field.validity.valid) return;
      style[key] = field.valueAsNumber;
      if (!chart.hidden) Plotly.relayout(chart, {
        ...titleLayout(),
        ['xaxis.' + property]: style[key], ['yaxis.' + property]: style[key]
      });
    };
  }

  function updateRange() {
    const update = {};
    const error = get('range-error');
    error.textContent = '';
    for (const axis of axes) {
      const min = get(axis + '-min'), max = get(axis + '-max');
      if (!min.validity.valid || !max.validity.valid) return;
      const low = min.value ? min.valueAsNumber : null;
      const high = max.value ? max.valueAsNumber : null;
      if (low !== null && high !== null && low >= high) {
        error.textContent = axis.toUpperCase() + ' minimum must be below maximum.';
        return;
      }
      update[axis + 'axis.range'] = [low, high];
      let auto = false;
      if (low === null && high === null) auto = true;
      else if (low === null) auto = 'min';
      else if (high === null) auto = 'max';
      update[axis + 'axis.autorange'] = auto;
    }
    for (const axis of axes) {
      limits[axis] = { range: update[axis + 'axis.range'], autorange: update[axis + 'axis.autorange'] };
    }
    if (!chart.hidden) Plotly.relayout(chart, update);
  }
  const rangeInputs = settings.querySelectorAll('.limits input');
  for (const field of rangeInputs) field.oninput = updateRange;
  get('reset-settings').onclick = () => {
    for (const field of document.querySelectorAll('.plotter .figure-controls input')) field.value = field.defaultValue;
    get('png-dpi').value = get('png-dpi').defaultValue;
    get('legend-location').value = 'inside';
    get('legend-position').hidden = false;
    get('range-error').textContent = '';
    for (const session of sessions) {
      for (const file of session.files) {
        file.legendNames = [];
        file.styles = [];
      }
    }
    globalStyle = {};
    for (const key of Object.keys(offsets)) offsets[key] = 0;
    target.value = '';
    for (const axis of axes) limits[axis] = { autorange: true };
    style = readStyle();
    draw();
  };
  const modes = document.querySelectorAll('.plotter .modes button');
  const sessions = Array.from(modes, () => ({ files: [], column: '', errors: [], nextColor: 0 }));
  let state = sessions[0];
  let busy = false;
  let exporting = false;
  let serial = 0;
  // First two line and marker pairs sampled from the reference parity plot.
  // Additional hues from the ggsci Nature Reviews Cancer palette.
  const colors = [
    '#3C5488', '#E64B35', '#00A087', '#4DBBD5', '#F39B7F',
    '#8491B4', '#91D1C2', '#DC0000', '#7E6148', '#B09C85'
  ];
  const markerColors = ['#4F6493', '#E85C48', ...colors.slice(2)];
  const dashes = ['solid', 'dash', 'dot', 'dashdot'];
  const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const common = values => values.every(v => v === values[0]) ? values[0] : '';
  const label = (file, j) => file.labels[j] || 'Column ' + (j + 1);
  const titleText = field => escape(field.value.trim() || field.placeholder);
  // Paper coordinates track the plotting rectangle during zoom and resize.
  // Annotations allow independent horizontal and vertical pixel offsets.
  const offsets = {};
  function titleLayout() {
    const distance = style.ticklen + style.tickSize + style.axisSize / 2 + 14;
    const annotations = axes.map(axis => ({
      text: titleText(get(axis + '-title')), showarrow: false,
      xref: 'paper', yref: 'paper', xanchor: 'center', yanchor: 'middle',
      x: axis === 'x' ? 0.5 : 0, y: axis === 'x' ? 0 : 0.5,
      textangle: axis === 'x' ? 0 : -90, font: { size: style.axisSize },
      xshift: offsets[axis + '-horizontal'] - (axis === 'y' ? distance + 8 : 0),
      yshift: offsets[axis + '-vertical'] - (axis === 'x' ? distance : 0)
    }));
    const padding = style.axisSize / 2 + 10;
    return { annotations, margin: {
      l: Math.max(82, padding - annotations[1].xshift),
      b: Math.max(86, padding - annotations[0].yshift), r: 24, t: 56
    } };
  }
  function updateTitles() {
    if (!chart.hidden) Plotly.relayout(chart, titleLayout());
  }
  get('axis-size').oninput = event => {
    if (!event.target.validity.valid) return;
    style.axisSize = event.target.valueAsNumber;
    updateTitles();
  };
  for (const axis of axes) {
    get(axis + '-title').oninput = updateTitles;
    for (const direction of ['horizontal', 'vertical']) {
      const key = axis + '-' + direction;
      const field = get(key), slider = get(key + '-slider');
      offsets[key] = 0;
      slider.oninput = () => {
        field.value = slider.value;
        field.oninput();
      };
      field.oninput = () => {
        if (!field.validity.valid) return;
        slider.value = field.value;
        offsets[key] = field.valueAsNumber;
        updateTitles();
      };
    }
  }

  const target = get('style-target');
  const properties = ['plot-mode', 'line-width', 'line-dash', 'marker-symbol', 'marker-size',
    'marker-width', 'line-color', 'marker-color'];
  const defaults = Object.fromEntries(properties.map(key => {
    const field = get(key);
    if (field.type === 'color') return [key, ''];
    return [key, field.type === 'number' ? field.valueAsNumber : field.value];
  }));
  let globalStyle = {};
  let series = [];

  function traceStyle({ file, j }) {
    const s = { ...defaults, ...globalStyle, ...file.styles[j] };
    const position = file.colorSlots[j];
    const slot = position % colors.length;
    return {
      mode: s['plot-mode'] || (file.columns[j].length < 12 ? 'lines+markers' : 'lines'),
      line: { width: s['line-width'], color: s['line-color'] || colors[slot],
        dash: s['line-dash'] || dashes[Math.floor(position / colors.length) % dashes.length] },
      marker: { size: s['marker-size'], symbol: s['marker-symbol'], color: s['marker-color'] || markerColors[slot],
        line: { width: s['marker-width'], color: '#222222' } }
    };
  }

  function showStyle() {
    const index = target.selectedIndex - 1;
    const item = series[index];
    const s = { ...defaults, ...globalStyle, ...(item && item.file.styles[item.j]) };
    get('inherit-style').hidden = !item;
    for (const key of properties) {
      const field = get(key);
      if (field.type === 'color') {
        const palette = key === 'line-color' ? colors : markerColors;
        const slot = item ? item.file.colorSlots[item.j] % palette.length : 0;
        field.value = s[key] || palette[slot];
        get(key.replace('color', 'auto')).setAttribute('aria-pressed', String(!s[key]));
      } else field.value = s[key];
    }
  }
  target.onchange = showStyle;

  function applyStyles() {
    if (!series.length) return;
    const styles = series.map(traceStyle);
    styles.forEach((s, i) => {
      get('legend-names').children[i].firstChild.style.borderColor =
        s.mode === 'markers' ? s.marker.color : s.line.color;
    });
    Plotly.restyle(chart, {
      mode: styles.map(s => s.mode), line: styles.map(s => s.line), marker: styles.map(s => s.marker)
    });
  }

  function changeStyle(key, value) {
    const item = series[target.selectedIndex - 1];
    if (item) {
      const overrides = item.file.styles[item.j] ||= {};
      overrides[key] = value;
    } else {
      globalStyle[key] = value;
      for (const session of sessions) {
        for (const file of session.files) file.styles.forEach(s => delete s[key]);
      }
    }
    if (get(key).type === 'color') showStyle();
    applyStyles();
  }
  for (const key of properties) {
    const field = get(key);
    field.oninput = () => {
      if (field.validity.valid) changeStyle(key, field.type === 'number' ? field.valueAsNumber : field.value);
    };
    if (field.type === 'color') get(key.replace('color', 'auto')).onclick = () => changeStyle(key, '');
  }
  get('inherit-style').onclick = () => {
    const { file, j } = series[target.selectedIndex - 1];
    delete file.styles[j];
    showStyle();
    applyStyles();
  };

  function addReset(field, name) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'field-reset';
    button.title = 'Reset ' + name;
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-controls', field.id);
    button.textContent = '↺';
    button.onclick = () => {
      const key = field.id;
      if (properties.includes(key)) {
        const item = series[target.selectedIndex - 1];
        if (item && field.type !== 'color') {
          const overrides = item.file.styles[item.j];
          if (overrides) delete overrides[key];
          applyStyles();
        } else {
          changeStyle(key, defaults[key]);
        }
        showStyle();
      } else if (key === 'legend-location') {
        field.value = 'inside';
        field.dispatchEvent(new Event('change'));
      } else {
        field.value = field.defaultValue;
        field.dispatchEvent(new Event('input'));
        if (key === 'png-dpi') get('export-error').textContent = '';
      }
    };
    field.parentElement.append(button);
  }

  for (const field of [...rangeInputs, get('png-dpi')]) {
    const cell = document.createElement('div');
    cell.className = 'reset-pair';
    field.replaceWith(cell);
    cell.append(field);
    addReset(field, field.getAttribute('aria-label') || 'PNG resolution');
  }
  for (const row of document.querySelectorAll('.plotter .settings-row')) {
    const field = row.querySelector('input:not([type=range]), select');
    if (!field) continue;
    const slider = row.querySelector('input[type=range]');
    const name = slider?.getAttribute('aria-label') || field.id.replaceAll('-', ' ');
    addReset(field, name);
  }

  function legendField(file, j, index, color, fallback) {
    const row = document.createElement('div');
    row.className = 'settings-row';
    const swatch = document.createElement('label');
    const field = document.createElement('input');
    field.type = 'text';
    field.id = 'series-name-' + index;
    field.placeholder = fallback;
    field.value = file.legendNames[j] || '';
    field.setAttribute('aria-label', 'Legend name for ' + fallback);
    swatch.htmlFor = field.id;
    swatch.style.borderColor = color;
    row.title = fallback;
    field.oninput = () => {
      file.legendNames[j] = field.value;
      target.options[index + 1].text = field.value.trim() || fallback;
      Plotly.restyle(chart, { name: titleText(field) }, [index]);
    };
    row.append(swatch, field);
    addReset(field, 'legend name for ' + fallback);
    get('legend-names').append(row);
    return titleText(field);
  }

  function renderFiles() {
    const { files } = state;
    if (!files.length) state.nextColor = 0;
    const multi = input.multiple;
    get('clear').hidden = !files.length && !state.errors.length;
    get('file-help').textContent = multi ? 'Use Add files again to include another folder.' :
      files.length ? 'Opening a file replaces this one.' : 'Open a text file or drop it on the plot.';
    get('sources').replaceChildren();
    get('choices').replaceChildren();
    let width = 0;
    for (const file of files) {
      width = Math.max(width, file.columns.length);
      const item = document.createElement('div');
      item.className = 'source';
      const name = document.createElement('span');
      name.textContent = file.name;
      const size = document.createElement('small');
      size.textContent = file.columns[0].length.toLocaleString() + ' rows × ' + file.columns.length + ' columns';
      name.append(size);
      const remove = document.createElement('button');
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Remove ' + file.name);
      remove.onclick = () => {
        state.files = files.filter(f => f !== file);
        renderFiles();
      };
      item.append(name, remove);
      get('sources').append(item);
    }
    for (let j = 1; j < width; j++) {
      const button = document.createElement('button');
      const title = common(files.filter(f => f.columns.length > j).map(f => f.labels[j]));
      button.textContent = title ? (j + 1) + ' · ' + title : 'Column ' + (j + 1);
      button.value = j + 1;
      button.onclick = () => selectColumn(button.value);
      get('choices').append(button);
    }
    draw();
  }

  function selectColumn(value) {
    column.value = value;
    draw();
  }

  function draw() {
    state.column = column.value;
    const selected = column.value ? Number(column.value) - 1 : null;
    const warnings = [...state.errors];
    const traces = [];
    const previousTarget = target.value;
    target.options.length = 1;
    series = [];
    get('legend-names').replaceChildren();
    const xLabels = [], yLabels = [];
    for (const button of get('choices').children) {
      button.setAttribute('aria-pressed', String(button.value === column.value));
    }
    if (!column.validity.valid) {
      warnings.push('Choose a whole column number starting at 2.');
    } else {
      for (const file of state.files) {
        if (file.skipped) warnings.push(file.name + ' — skipped ' + file.skipped + ' numeric rows of a different width.');
        if (selected !== null && selected >= file.columns.length) {
          warnings.push(file.name + ' — no column ' + (selected + 1) + '.');
          continue;
        }
        for (let j = 1; j < file.columns.length; j++) {
          if (selected !== null && selected !== j) continue;
          const y = file.columns[j];
          if (!y.some(Number.isFinite)) {
            warnings.push(file.name + ' — no values in column ' + (j + 1) + '.');
            continue;
          }
          const name = label(file, j);
          xLabels.push(label(file, 0));
          yLabels.push(name);
          const index = traces.length;
          const uid = file.id + '-' + j;
          const fallback = input.multiple ? file.name + ' · ' + name : name;
          // Assign once on first display, even when a global override is active.
          file.colorSlots[j] ??= state.nextColor++;
          series.push({ file, j });
          target.add(new Option(file.legendNames[j]?.trim() || fallback, uid));
          const appearance = traceStyle(series[index]);
          const color = appearance.mode === 'markers' ? appearance.marker.color : appearance.line.color;
          traces.push({
            uid, type: 'scatter', x: file.columns[0], y, ...appearance,
            name: legendField(file, j, index, color, fallback),
            hoverlabel: { namelength: -1 }
          });
        }
      }
    }
    target.value = previousTarget;
    if (target.selectedIndex < 0) target.selectedIndex = 0;
    showStyle();
    get('warnings').textContent = warnings.join('\n');
    get('summary').textContent = busy ? 'Reading files…' : traces.length ?
      traces.length + ' series · X = column 1' :
      state.files.length ? 'No matching data' : 'No data loaded';
    get('plot-help').textContent = traces.length ?
      'Drag to zoom, double-click to reset, or click a legend entry to hide a series.' : 'Files stay in your browser.';
    get('export-svg').disabled = !traces.length;
    get('export-png').disabled = exporting || !traces.length;
    get('export-error').textContent = '';
    get('empty-plot').hidden = !!traces.length;
    chart.hidden = !traces.length;
    get('legend-editor').hidden = chart.hidden;
    get('x-title').placeholder = common(xLabels) || 'Column 1';
    get('y-title').placeholder = common(yLabels) || 'Y';
    if (!traces.length) {
      if (chart.data) Plotly.purge(chart);
      return;
    }
    const axis = {
      tickfont: { size: style.tickSize },
      showgrid: false, zeroline: false, automargin: true,
      showline: false, ticks: 'outside', ticklen: style.ticklen,
      tickwidth: style.axisWidth, tickcolor: 'transparent'
    };
    const firstPlot = !chart.data;
    Plotly.react(chart, traces, {
      font: { family: 'Arial, sans-serif', size: 14, color: '#202124' },
      ...titleLayout(),
      shapes: [{
        type: 'path', xref: 'paper', yref: 'paper', path: 'M0,0H1V1H0Z',
        line: { color: '#222', width: style.axisWidth }, fillcolor: 'transparent'
      }],
      xaxis: { ...axis, ...limits.x },
      yaxis: { ...axis, ...limits.y },
      showlegend: true, legend: legendLayout()
    }, { responsive: true, displaylogo: false, modeBarButtonsToRemove: ['toImage'] });
    if (firstPlot) chart.on('plotly_afterplot', scheduleLayout);
    scheduleLayout();
  }

  let layoutFrame;
  function scheduleLayout() {
    cancelAnimationFrame(layoutFrame);
    layoutFrame = requestAnimationFrame(() => {
      alignAxes();
      positionLegend();
    });
  }
  window.addEventListener('resize', scheduleLayout);

  async function load(files, example = false) {
    if (busy || !files.length) return;
    if (!input.multiple && files.length > 1) {
      get('warnings').textContent = 'Choose Multiple files to drop more than one file.';
      return;
    }
    busy = true;
    get('summary').textContent = 'Reading files…';
    const target = state;
    target.errors = [];
    const results = [];
    for (const file of files) {
      try {
        const table = parseTable(await file.text());
        results.push({ ...table, id: ++serial, name: file.name, legendNames: [], styles: [], colorSlots: [] });
      } catch (error) {
        target.errors.push(file.name + ' — ' + error.message);
      }
    }
    if (results.length) {
      if (!input.multiple || example) target.files = [];
      else target.files = target.files.filter(f => !f.example);
      if (!target.files.length) target.nextColor = 0;
      for (const result of results) {
        let n = 1;
        const name = result.name;
        while (target.files.some(f => f.name === result.name)) result.name = name + ' (' + ++n + ')';
        target.files.push({ ...result, example });
      }
    }
    busy = false;
    renderFiles();
  }

  modes.forEach((button, i) => button.onclick = () => {
    if (busy) return;
    state = sessions[i];
    modes.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    input.multiple = i === 1;
    get('browse').textContent = input.multiple ? 'Add files' : 'Open file';
    column.value = state.column;
    renderFiles();
  });
  get('browse').onclick = get('empty-plot').onclick = () => input.click();
  input.onchange = () => {
    load(Array.from(input.files));
    input.value = '';
  };
  const drop = get('drop-area');
  drop.ondragover = event => { event.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = event => {
    event.preventDefault();
    drop.classList.remove('over');
    load(Array.from(event.dataTransfer.files));
  };
  column.oninput = draw;
  get('all-columns').onclick = () => selectColumn('');
  get('clear').onclick = () => {
    state.files = [];
    state.errors = [];
    column.value = '';
    renderFiles();
  };
  get('export-svg').onclick = () => Plotly.downloadImage(chart, {
    format: 'svg', filename: 'data-plot', width: chart.clientWidth, height: chart.clientHeight
  });

  // Canvas encoders can write 96 DPI regardless of the rendering scale.
  // Replace the PNG pHYs chunk, or insert it before the first image data chunk.
  function pngWithDpi(bytes, dpi) {
    const chunk = new Uint8Array(21);
    const view = new DataView(chunk.buffer);
    view.setUint32(0, 9);
    chunk.set([112, 72, 89, 115], 4); // pHYs
    const perMeter = Math.round(dpi / 0.0254);
    view.setUint32(8, perMeter);
    view.setUint32(12, perMeter);
    chunk[16] = 1;
    let crc = 0xffffffff;
    for (const byte of chunk.subarray(4, 17)) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    view.setUint32(17, ~crc);

    const png = new DataView(bytes.buffer);
    for (let pos = 8; pos + 12 <= bytes.length;) {
      const next = pos + 12 + png.getUint32(pos);
      const type = String.fromCharCode(...bytes.subarray(pos + 4, pos + 8));
      if (type === 'pHYs' || type === 'IDAT') {
        return new Blob([bytes.subarray(0, pos), chunk, bytes.subarray(type === 'pHYs' ? next : pos)],
          { type: 'image/png' });
      }
      pos = next;
    }
    throw new Error('Invalid PNG');
  }

  get('export-png').onclick = async () => {
    const input = get('png-dpi');
    const button = get('export-png');
    const error = get('export-error');
    error.textContent = '';
    if (!input.reportValidity()) return;
    const dpi = input.valueAsNumber;
    const scale = dpi / 96; // Preserve print size at 96 CSS pixels per inch.
    const width = chart.clientWidth, height = chart.clientHeight;
    if (width * height * scale ** 2 > 64e6 || Math.max(width, height) * scale > 16384) {
      error.textContent = 'Image too large. Lower the DPI or reduce the plot size.';
      return;
    }
    exporting = button.disabled = true;
    button.textContent = 'Saving…';
    try {
      const data = await Plotly.toImage(chart, { format: 'png', width, height, scale });
      const bytes = Uint8Array.from(atob(data.split(',')[1]), c => c.charCodeAt(0));
      const link = document.createElement('a');
      link.href = URL.createObjectURL(pngWithDpi(bytes, dpi));
      link.download = 'data-plot-' + dpi + 'dpi.png';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      error.textContent = 'Could not save the PNG. Try a lower DPI.';
    } finally {
      exporting = false;
      button.disabled = chart.hidden;
      button.textContent = 'Save PNG';
    }
  };
  get('sample').onclick = () => {
    const samples = [0, 1].slice(0, input.multiple ? 2 : 1).map(k => {
      const lines = ['# Example spectra', 'Energy (eV),Signal,Reference'];
      for (let i = 0; i <= 400; i++) {
        const x = i / 40;
        const peak = center => Math.exp(-((x - center - k * .45) ** 2) / .55);
        lines.push([x, peak(3) + .4 * peak(7), .7 * peak(5)].join(','));
      }
      return new File([lines.join('\n')], 'Scan ' + (k + 1) + '.csv');
    });
    load(samples, true);
  };
})();
