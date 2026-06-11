var state = {
  colors: { primary: '#1a1a2e', accent: '#C0392B', bg: '#ffffff', text: '#1a1a1a' },
  font: 'dm',
  template: 'two-col',
  sections: { summary: true, experience: true, education: true, skills: true, languages: false, projects: false, certs: false }
};

var zoomLevel = 85;
var lastAiData = null;

var fontDefs = [
  { id: 'dm',    name: 'Playfair + DM Sans',  heading: "'Playfair Display', serif", body: "'DM Sans', sans-serif" },
  { id: 'mono',  name: 'DM Mono — Technical', heading: "'DM Mono', monospace",      body: "'DM Mono', monospace" },
  { id: 'serif', name: 'All Serif — Classic',  heading: "'Playfair Display', serif", body: "'Playfair Display', serif" }
];

var paletteList = [
  { name: 'Crimson',   colors: ['#1a1a2e','#C0392B','#ffffff','#1a1a1a'] },
  { name: 'Ocean',     colors: ['#0a2342','#1a6bb5','#f0f4f8','#1a2a3a'] },
  { name: 'Forest',    colors: ['#1b3a2e','#2e7d52','#f5f7f5','#1a2a1a'] },
  { name: 'Gold',      colors: ['#1a1000','#c9870a','#fffdf5','#1a1200'] },
  { name: 'Lavender',  colors: ['#2d1b69','#7c3aed','#f8f7ff','#1a1230'] },
  { name: 'Slate',     colors: ['#1e293b','#475569','#f8fafc','#0f172a'] },
  { name: 'Rose',      colors: ['#1a0a0e','#be185d','#fff5f7','#1a0814'] },
  { name: 'Teal',      colors: ['#042f2e','#0d9488','#f0fdfa','#042a29'] }
];

var templateList = [
  { id: 'two-col', name: 'Classic Two-Col',  bg: '#f0f4ff', icon: '⬛⬜' },
  { id: 'single',  name: 'Single Column',    bg: '#fff5f0', icon: '▬▬' },
  { id: 'sidebar', name: 'Left Sidebar',     bg: '#f0fff4', icon: '⬜⬛' },
  { id: 'modern',  name: 'Minimal Modern',   bg: '#f5f5f5', icon: '▪▪▪' }
];

// ── INIT ──
function init() {
  renderFonts();
  renderPalettes();
  renderTemplates();
  renderSectionsPanel();
  addEntry('exp');
  addEntry('edu');
  addSkill('JavaScript', 90);
  addSkill('UI Design', 75);
  addLanguage('English', 5);
  document.getElementById('f-name').value = 'Jane Doe';
  document.getElementById('f-title').value = 'Senior Product Designer';
  document.getElementById('f-email').value = 'jane@example.com';
  document.getElementById('f-phone').value = '+1 555 000 0000';
  document.getElementById('f-location').value = 'New York, USA';
  document.getElementById('f-summary').value = 'Creative product designer with 8+ years crafting intuitive digital experiences. Passionate about bridging user needs with business goals through elegant, data-informed design solutions.';
  updateCV();
}

// ── TABS ──
function switchTab(tab, btn) {
  document.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('active'); });
  document.querySelectorAll('.tab-content').forEach(function(c) { c.classList.remove('active'); });
  btn.classList.add('active');
  document.getElementById('tab-' + tab).classList.add('active');
}

function toggleBlock(header) {
  header.parentElement.classList.toggle('open');
}

// ── ZOOM ──
function zoom(delta) {
  zoomLevel = Math.min(150, Math.max(40, zoomLevel + delta));
  document.getElementById('zoom-val').textContent = zoomLevel + '%';
  document.getElementById('cv-wrapper').style.transform = 'scale(' + (zoomLevel/100) + ')';
  document.getElementById('cv-wrapper').style.transformOrigin = 'top center';
}

// ── ENTRIES ──
function addEntry(type) {
  var id = 'e' + Date.now();
  var listId = type === 'exp' ? 'exp-list' : type === 'edu' ? 'edu-list' : type === 'proj' ? 'proj-list' : 'cert-list';
  var list = document.getElementById(listId);
  var card = document.createElement('div');
  card.className = 'entry-card';
  card.id = 'entry-' + id;

  var f1, f2, f3, f4;
  if (type === 'exp') {
    f1 = 'Job Title'; f2 = 'Company'; f3 = 'Period (e.g. 2020–Present)'; f4 = true;
  } else if (type === 'edu') {
    f1 = 'Degree'; f2 = 'Institution'; f3 = 'Period'; f4 = true;
  } else if (type === 'proj') {
    f1 = 'Project Name'; f2 = 'Tech / Link'; f3 = 'Year'; f4 = true;
  } else {
    f1 = 'Certification'; f2 = 'Issuer'; f3 = 'Year'; f4 = false;
  }

  var html = '<div class="field-group"><label>Title</label><input type="text" placeholder="' + f1 + '" oninput="updateCV()"></div>'
           + '<div class="field-group"><label>Organisation</label><input type="text" placeholder="' + f2 + '" oninput="updateCV()"></div>'
           + '<div class="field-group"><label>Date</label><input type="text" placeholder="' + f3 + '" oninput="updateCV()"></div>';
  if (f4) {
    html += '<div class="field-group"><label>Description</label><textarea placeholder="Details..." oninput="updateCV()"></textarea></div>';
  }
  html += '<button class="btn btn-danger btn-sm">✕ Remove</button>';
  card.innerHTML = html;
  card.querySelector('button').addEventListener('click', function() { card.remove(); updateCV(); });
  list.appendChild(card);
  updateCV();
}

function addSkill(name, level) {
  name = name || '';
  level = level || 80;
  var list = document.getElementById('skill-list');
  var card = document.createElement('div');
  card.className = 'entry-card';
  card.innerHTML = '<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">'
    + '<input type="text" placeholder="Skill name" value="' + name + '" style="flex:1" oninput="updateCV()">'
    + '<input type="number" placeholder="%" value="' + level + '" min="1" max="100" style="width:60px" oninput="updateCV()">'
    + '</div><button class="btn btn-danger btn-sm">✕ Remove</button>';
  card.querySelector('button').addEventListener('click', function() { card.remove(); updateCV(); });
  list.appendChild(card);
  updateCV();
}

function addLanguage(name, level) {
  name = name || '';
  level = level || 3;
  var list = document.getElementById('lang-list');
  var card = document.createElement('div');
  card.className = 'entry-card';
  var opts = ['Basic','Elementary','Intermediate','Advanced','Native'].map(function(o, i) {
    return '<option value="' + (i+1) + '"' + (i+1 === level ? ' selected' : '') + '>' + o + '</option>';
  }).join('');
  card.innerHTML = '<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">'
    + '<input type="text" placeholder="Language" value="' + name + '" style="flex:1" oninput="updateCV()">'
    + '<select oninput="updateCV()">' + opts + '</select>'
    + '</div><button class="btn btn-danger btn-sm">✕ Remove</button>';
  card.querySelector('button').addEventListener('click', function() { card.remove(); updateCV(); });
  list.appendChild(card);
  updateCV();
}

// ── SECTIONS PANEL ──
var sectionDefs = [
  { id: 'summary',    label: '📝 Professional Summary' },
  { id: 'experience', label: '💼 Experience' },
  { id: 'education',  label: '🎓 Education' },
  { id: 'skills',     label: '⚡ Skills' },
  { id: 'languages',  label: '🌐 Languages' },
  { id: 'projects',   label: '🚀 Projects' },
  { id: 'certs',      label: '🏅 Certifications' }
];

function renderSectionsPanel() {
  var container = document.getElementById('sections-list');
  container.innerHTML = sectionDefs.map(function(s) {
    var checked = state.sections[s.id] ? 'checked' : '';
    var enabled = state.sections[s.id] ? 'enabled' : '';
    return '<div class="section-toggle ' + enabled + '" id="st-' + s.id + '">'
      + '<div class="section-toggle-left">' + s.label + '</div>'
      + '<label class="toggle-switch"><input type="checkbox" ' + checked + ' onchange="toggleSection(\'' + s.id + '\', this.checked)">'
      + '<span class="toggle-slider"></span></label></div>';
  }).join('');
}

function toggleSection(id, val) {
  state.sections[id] = val;
  var el = document.getElementById('st-' + id);
  if (el) el.classList.toggle('enabled', val);
  updateCV();
}

// ── FONTS ──
function renderFonts() {
  document.getElementById('font-grid').innerHTML = fontDefs.map(function(f) {
    var sel = state.font === f.id ? 'selected' : '';
    return '<div class="font-option ' + sel + '" onclick="selectFont(\'' + f.id + '\')" style="font-family:' + f.heading + '">'
      + f.name + '<small style="font-family:' + f.body + '">The quick brown fox</small></div>';
  }).join('');
}

function selectFont(id) {
  state.font = id;
  renderFonts();
  updateCV();
}

// ── PALETTES ──
function renderPalettes() {
  document.getElementById('palettes').innerHTML = paletteList.map(function(p) {
    var chips = p.colors.map(function(c) { return '<span style="background:' + c + '"></span>'; }).join('');
    return '<div class="palette-chip" title="' + p.name + '" onclick=\'applyPalette(' + JSON.stringify(p.colors) + ')\'>' + chips + '</div>';
  }).join('');
}

function applyPalette(colors) {
  var keys = ['primary','accent','bg','text'];
  keys.forEach(function(k, i) {
    state.colors[k] = colors[i];
    var hi = document.getElementById('c-' + k + '-hex');
    if (hi) hi.value = colors[i];
    var ci = document.getElementById('c-' + k);
    if (ci) ci.value = colors[i];
  });
  updateCV();
}

// ── TEMPLATES ──
function renderTemplates() {
  document.getElementById('template-grid').innerHTML = templateList.map(function(t) {
    var sel = state.template === t.id ? 'selected' : '';
    return '<div class="template-card ' + sel + '" onclick="selectTemplate(\'' + t.id + '\')">'
      + '<div class="template-preview" style="background:' + t.bg + '"><span style="font-size:1.4rem">' + t.icon + '</span></div>'
      + '<div class="template-name">' + t.name + '</div></div>';
  }).join('');
}

function selectTemplate(id) {
  state.template = id;
  renderTemplates();
  updateCV();
}

// ── COLORS ──
function applyColor(key, value) {
  state.colors[key] = value;
  var hi = document.getElementById('c-' + key + '-hex');
  if (hi) hi.value = value;
  var ci = document.getElementById('c-' + key);
  if (ci) ci.value = value;
  updateCV();
}

function syncColorFromHex(key, value) {
  if (/^#[0-9a-fA-F]{6}$/.test(value)) applyColor(key, value);
}

function aiSuggestColors() {
  openAiModal();
  document.getElementById('ai-task').value = 'colors';
}

// ── READ DOM ──
function readEntries(listId) {
  var list = document.getElementById(listId);
  return Array.from(list.querySelectorAll('.entry-card')).map(function(card) {
    var inputs = card.querySelectorAll('input[type="text"], input[type="email"]');
    var ta = card.querySelector('textarea');
    return {
      title:   inputs[0] ? inputs[0].value.trim() : '',
      company: inputs[1] ? inputs[1].value.trim() : '',
      period:  inputs[2] ? inputs[2].value.trim() : '',
      desc:    ta ? ta.value.trim() : ''
    };
  }).filter(function(e) { return e.title || e.company; });
}

function readSkills() {
  return Array.from(document.getElementById('skill-list').querySelectorAll('.entry-card')).map(function(card) {
    var inputs = card.querySelectorAll('input');
    return { name: inputs[0] ? inputs[0].value.trim() : '', level: parseInt(inputs[1] ? inputs[1].value : '80') || 80 };
  }).filter(function(s) { return s.name; });
}

function readLanguages() {
  return Array.from(document.getElementById('lang-list').querySelectorAll('.entry-card')).map(function(card) {
    var ni = card.querySelector('input');
    var sel = card.querySelector('select');
    return { name: ni ? ni.value.trim() : '', level: parseInt(sel ? sel.value : '3') || 3 };
  }).filter(function(l) { return l.name; });
}

// ── HELPERS ──
function hexAdjust(hex, amount) {
  try {
    var num = parseInt(hex.replace('#',''), 16);
    var r = Math.min(255, Math.max(0, (num >> 16) + amount));
    var g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
    var b = Math.min(255, Math.max(0, (num & 0xff) + amount));
    return '#' + ((r<<16)|(g<<8)|b).toString(16).padStart(6,'0');
  } catch(e) { return hex; }
}

function secTag(text) {
  return '<div class="cv-section-title">' + text + '</div>';
}

// ── BUILD ENTRY HTML ──
function buildEntries(arr, showDesc) {
  return arr.map(function(e) {
    var desc = (showDesc && e.desc)
      ? '<div class="cv-entry-desc">' + e.desc.replace(/\n/g, '<br>') + '</div>'
      : '';
    return '<div class="cv-entry">'
      + '<div class="cv-entry-header">'
      + '<div class="cv-entry-title">' + e.title + '</div>'
      + '<div class="cv-entry-date">' + e.period + '</div>'
      + '</div>'
      + '<div class="cv-entry-sub">' + e.company + '</div>'
      + desc
      + '</div>';
  }).join('');
}

function buildSkillBars(skills) {
  return skills.map(function(sk) {
    return '<div class="skill-bar-wrap">'
      + '<div class="skill-bar-label"><span>' + sk.name + '</span><span>' + sk.level + '%</span></div>'
      + '<div class="skill-bar"><div class="skill-bar-fill" style="width:' + sk.level + '%"></div></div>'
      + '</div>';
  }).join('');
}

function buildSkillTags(skills) {
  return '<div style="display:flex;flex-wrap:wrap">'
    + skills.map(function(sk) { return '<span class="cv-tag">' + sk.name + '</span>'; }).join('')
    + '</div>';
}

function buildLangDots(languages) {
  return languages.map(function(l) {
    var dots = [1,2,3,4,5].map(function(n) {
      return '<div class="lang-dot' + (n <= l.level ? ' filled' : '') + '"></div>';
    }).join('');
    return '<div class="lang-entry"><span>' + l.name + '</span><div class="lang-dots">' + dots + '</div></div>';
  }).join('');
}

function buildCerts(certs) {
  return certs.map(function(c) {
    return '<div class="cv-entry">'
      + '<div class="cv-entry-header"><div class="cv-entry-title">' + c.title + '</div><div class="cv-entry-date">' + c.period + '</div></div>'
      + '<div class="cv-entry-sub">' + c.company + '</div>'
      + '</div>';
  }).join('');
}

// ── UPDATE CV ──
function updateCV() {
  var font = fontDefs.find(function(f) { return f.id === state.font; }) || fontDefs[0];
  var c = state.colors;
  var s = state.sections;

  var name     = document.getElementById('f-name').value || 'Your Name';
  var title    = document.getElementById('f-title').value || '';
  var email    = document.getElementById('f-email').value || '';
  var phone    = document.getElementById('f-phone').value || '';
  var location = document.getElementById('f-location').value || '';
  var link     = document.getElementById('f-link').value || '';
  var summary  = document.getElementById('f-summary').value || '';

  var exp      = readEntries('exp-list');
  var edu      = readEntries('edu-list');
  var proj     = readEntries('proj-list');
  var certs    = readEntries('cert-list');
  var skills   = readSkills();
  var langs    = readLanguages();

  // Contact row
  var contactHTML = [email, phone, location, link].filter(Boolean)
    .map(function(x) { return '<span class="cv-contact-item">• ' + x + '</span>'; }).join('');

  // Title row
  var titleHTML = title ? '<div class="cv-title-role">' + title + '</div>' : '';

  // Build section blocks
  var summaryBlock   = (s.summary && summary)     ? '<div class="cv-section">' + secTag('Profile')         + '<div class="cv-summary">' + summary + '</div></div>' : '';
  var expBlock       = (s.experience && exp.length)? '<div class="cv-section">' + secTag('Experience')      + buildEntries(exp, true) + '</div>' : '';
  var eduBlock       = (s.education && edu.length) ? '<div class="cv-section">' + secTag('Education')       + buildEntries(edu, true) + '</div>' : '';
  var projBlock      = (s.projects && proj.length) ? '<div class="cv-section">' + secTag('Projects')        + buildEntries(proj, true) + '</div>' : '';
  var certsBlock     = (s.certs && certs.length)   ? '<div class="cv-section">' + secTag('Certifications')  + buildCerts(certs) + '</div>' : '';
  var skillBarBlock  = (s.skills && skills.length) ? '<div class="cv-section">' + secTag('Skills')          + buildSkillBars(skills) + '</div>' : '';
  var skillTagBlock  = (s.skills && skills.length) ? '<div class="cv-section">' + secTag('Skills')          + buildSkillTags(skills) + '</div>' : '';
  var langBlock      = (s.languages && langs.length)? '<div class="cv-section">' + secTag('Languages')      + buildLangDots(langs) + '</div>' : '';

  var mainHTML = '', sideHTML = '', gridCols = '1fr 240px';

  if (state.template === 'two-col') {
    mainHTML = summaryBlock + expBlock + eduBlock + projBlock;
    sideHTML = skillBarBlock + langBlock + certsBlock;
    gridCols = '1fr 240px';
  } else if (state.template === 'single') {
    mainHTML = summaryBlock + expBlock + eduBlock + skillTagBlock + langBlock + projBlock + certsBlock;
    sideHTML = '';
    gridCols = '1fr';
  } else if (state.template === 'sidebar') {
    sideHTML = skillBarBlock + langBlock
      + (s.summary && summary ? '<div class="cv-section">' + secTag('About') + '<div class="cv-summary" style="font-size:0.75rem">' + summary + '</div></div>' : '');
    mainHTML = expBlock + eduBlock + projBlock + certsBlock;
    gridCols = '240px 1fr';
  } else {
    // modern
    mainHTML = summaryBlock + expBlock + eduBlock + skillTagBlock + certsBlock;
    sideHTML = '';
    gridCols = '1fr';
  }

  var sideStyle = 'background:' + hexAdjust(c.bg, -8) + ';';
  var bodyHTML;
  if (!sideHTML) {
    bodyHTML = '<div class="cv-main" style="grid-column:1/-1">' + mainHTML + '</div>';
  } else if (state.template === 'sidebar') {
    bodyHTML = '<div class="cv-side" style="border-left:none;border-right:1px solid #ddd;' + sideStyle + '">' + sideHTML + '</div>'
             + '<div class="cv-main">' + mainHTML + '</div>';
  } else {
    bodyHTML = '<div class="cv-main">' + mainHTML + '</div>'
             + '<div class="cv-side" style="' + sideStyle + '">' + sideHTML + '</div>';
  }

  // Update styles via dedicated element — never via innerHTML
  var muted = hexAdjust(c.text, 60);
  document.getElementById('cv-dynamic-styles').textContent = [
    '#cv-document { background:' + c.bg + '; color:' + c.text + '; font-family:' + font.body + '; }',
    '#cv-document .cv-name { font-family:' + font.heading + '; color:' + c.bg + '; filter: invert(1) grayscale(1) contrast(9); }',
    '#cv-document .cv-header { background:' + c.primary + ' !important; }',
    '#cv-document .cv-header::after { background:' + c.accent + ' !important; }',
    '#cv-document .cv-title-role { color:' + c.bg + '; filter: invert(1) grayscale(1) contrast(9) opacity(0.75); }',
    '#cv-document .cv-contact-item { color:' + c.bg + '; filter: invert(1) grayscale(1) contrast(9) opacity(0.85); }',
    '#cv-document .cv-section-title { color:' + c.accent + ' !important; border-bottom-color:' + c.accent + ' !important; }',
    '#cv-document .cv-entry-sub { color:' + c.accent + ' !important; }',
    '#cv-document .cv-entry-title { color:' + c.text + '; }',
    '#cv-document .cv-entry-date { color:' + muted + '; }',
    '#cv-document .cv-entry-desc { color:' + muted + '; }',
    '#cv-document .cv-summary { color:' + muted + '; }',
    '#cv-document .cv-tag { color:' + muted + '; }',
    '#cv-document .skill-bar-fill { background:' + c.accent + ' !important; }',
    '#cv-document .skill-bar-label { color:' + c.text + '; }',
    '#cv-document .lang-entry { color:' + c.text + '; }',
    '#cv-document .lang-dot.filled { background:' + c.accent + ' !important; }',
    '#cv-document .cv-body { grid-template-columns:' + gridCols + ' !important; }'
  ].join('\n');

  document.getElementById('cv-document').innerHTML =
    '<div class="cv-header">'
    + '<div class="cv-name">' + name + '</div>'
    + titleHTML
    + '<div class="cv-contact-row">' + contactHTML + '</div>'
    + '</div>'
    + '<div class="cv-body">' + bodyHTML + '</div>';
}

// ── AI MODAL ──
function openAiModal() {
  document.getElementById('ai-modal').classList.add('open');
  document.getElementById('ai-result').style.display = 'none';
  document.getElementById('ai-apply-btn').style.display = 'none';
}

function closeAiModal() {
  document.getElementById('ai-modal').classList.remove('open');
}

async function runAI() {
  var profession = document.getElementById('ai-profession').value.trim() || 'professional';
  var task = document.getElementById('ai-task').value;
  var resultEl = document.getElementById('ai-result');
  var applyBtn = document.getElementById('ai-apply-btn');

  resultEl.style.display = 'block';
  resultEl.innerHTML = 'Generating suggestion <span class="loading-dots"><span></span><span></span><span></span></span>';
  applyBtn.style.display = 'none';
  lastAiData = null;

  var prompt = '';
  if (task === 'colors') {
    prompt = 'You are a professional CV designer. Suggest a beautiful color palette for a ' + profession + '. Return ONLY a JSON object with keys: primary (header bg, dark color), accent (highlight color), bg (page bg, usually light), text (body text, usually dark). Example: {"primary":"#0a2342","accent":"#1a6bb5","bg":"#f0f4f8","text":"#1a2a3a"}. No explanation, just the JSON object.';
  } else if (task === 'sections') {
    prompt = 'You are a CV expert. For a ' + profession + ', list the best CV sections to include and briefly explain why each matters. Be concise.';
  } else if (task === 'summary') {
    prompt = 'Write a compelling 2–3 sentence professional summary for a ' + profession + '. Make it confident and specific. Return only the summary text, no labels.';
  } else {
    prompt = 'You are a CV design expert. For a ' + profession + ', provide three things: 1) A color palette as a JSON object with keys primary, accent, bg, text. 2) A short list of recommended CV sections. 3) A 2-sentence professional summary. Use clear headings for each section.';
  }

  try {
    var response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    var data = await response.json();
    var text = data.content ? data.content.map(function(b) { return b.text || ''; }).join('') : 'No response.';

    var jsonMatch = text.match(/\{[^}]*"primary"[^}]*\}/);
    if (jsonMatch) {
      try {
        lastAiData = { type: task, colors: JSON.parse(jsonMatch[0]), text: text };
        applyBtn.style.display = 'block';
      } catch(e) {}
    }
    if (task === 'summary' || task === 'sections') {
      lastAiData = { type: task, text: text };
      applyBtn.style.display = 'block';
    }

    resultEl.innerHTML = text.replace(/\n/g, '<br>');
  } catch(err) {
    resultEl.innerHTML = '<span style="color:#e57373">Error: ' + err.message + '</span>';
  }
}

function applyAiSuggestion() {
  if (!lastAiData) return;
  if (lastAiData.colors) applyPalette([lastAiData.colors.primary, lastAiData.colors.accent, lastAiData.colors.bg, lastAiData.colors.text]);
  if (lastAiData.type === 'summary') {
    var clean = lastAiData.text.replace(/<br>/g, '\n').replace(/<[^>]+>/g, '').trim();
    document.getElementById('f-summary').value = clean;
    updateCV();
  }
  closeAiModal();
}

// ── SAVE ──
function downloadPDF() {
  // Set page title to CV owner name for the PDF filename
  var name = document.getElementById('f-name').value.trim() || 'CV';
  var oldTitle = document.title;
  document.title = name;

  // Temporarily force zoom to 100% so PDF is full size
  var wrapper = document.getElementById('cv-wrapper');
  var oldTransform = wrapper.style.transform;
  wrapper.style.transform = 'none';

  window.print();

  // Restore after print dialog closes
  setTimeout(function() {
    document.title = oldTitle;
    wrapper.style.transform = oldTransform;
  }, 1000);
}

function printCV() {
  var name = document.getElementById('f-name').value.trim() || 'CV';
  var oldTitle = document.title;
  document.title = name;

  var wrapper = document.getElementById('cv-wrapper');
  var oldTransform = wrapper.style.transform;
  wrapper.style.transform = 'none';

  window.print();

  setTimeout(function() {
    document.title = oldTitle;
    wrapper.style.transform = oldTransform;
  }, 1000);
}

init();