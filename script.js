// ── STATE ──
var state = {
  colors: { primary: '#1a1a2e', accent: '#C0392B', bg: '#ffffff', text: '#1a1a1a' },
  font: 'dm',
  template: 'classic',
  sections: {
    summary: true, experience: true, education: true, skills: true,
    languages: false, projects: false, certs: false, volunteer: false, awards: false, references: false
  },
  photoData: null
};

var zoomLevel = 75;

// ── FONT DEFINITIONS ──
var fontDefs = [
  { id: 'dm',         name: 'DM Sans + Playfair',    heading: "'Playfair Display', serif", body: "'DM Sans', sans-serif" },
  { id: 'lato',       name: 'Lato — Clean & Modern', heading: "'Lato', sans-serif",         body: "'Lato', sans-serif" },
  { id: 'merriweather', name: 'Merriweather — Academic', heading: "'Merriweather', serif",  body: "'Merriweather', serif" },
  { id: 'mono',       name: 'DM Mono — Technical',   heading: "'DM Mono', monospace",       body: "'DM Mono', monospace" }
];

// ── PALETTE PRESETS ──
var paletteList = [
  { name: 'Navy Red',    colors: ['#1a1a2e','#C0392B','#ffffff','#1a1a1a'] },
  { name: 'Ocean',       colors: ['#0a2342','#1a6bb5','#f0f4f8','#162030'] },
  { name: 'Forest',      colors: ['#1b3a2e','#2e7d52','#f5f7f5','#1a2a1a'] },
  { name: 'Slate',       colors: ['#1e293b','#475569','#f8fafc','#0f172a'] },
  { name: 'Burgundy',    colors: ['#2d0a1a','#8b1a3a','#fdf5f7','#1a0810'] },
  { name: 'Charcoal',    colors: ['#1c1c1c','#555555','#fafafa','#1c1c1c'] },
  { name: 'Teal',        colors: ['#042f2e','#0d9488','#f0fdfa','#042a29'] },
  { name: 'Indigo',      colors: ['#1e1b4b','#4338ca','#f5f3ff','#1e1340'] },
  { name: 'Amber',       colors: ['#1c1200','#b45309','#fffbeb','#1a1000'] },
  { name: 'Rose Gold',   colors: ['#2d1515','#c2785e','#fdf8f6','#1a0e0e'] }
];

// ── TEMPLATE DEFINITIONS ──
// hasPhoto: templates that support a profile photo
var templateList = [
  { id: 'classic',      name: 'Classic',         hasPhoto: false,
    preview: [['#1a1a2e',220,28],['#C0392B',80,4],['#ddd',140,6],['#eee',100,6],['#eee',120,6]] },
  { id: 'executive',    name: 'Executive',        hasPhoto: false,
    preview: [['#111',220,20],['#888',160,3],['#ddd',140,6],['#eee',100,6],['#eee',80,6]] },
  { id: 'sidebar-left', name: 'Side Panel',       hasPhoto: false,
    preview: [['#1a2a3a',60,80],['#ddd',130,6,'ml'],['#eee',110,6,'ml'],['#eee',90,6,'ml']] },
  { id: 'minimal',      name: 'Minimal',          hasPhoto: false,
    preview: [['#333',180,16],['#999',140,2],['#ddd',140,6],['#eee',100,6],['#eee',80,6]] },
  { id: 'timeline',     name: 'Timeline',         hasPhoto: false,
    preview: [['#1a1a2e',220,24],['#C0392B',4,50,'tl'],['#ddd',130,6,'tl'],['#eee',100,6,'tl']] },
  { id: 'compact',      name: 'Compact',          hasPhoto: false,
    preview: [['#2c2c2c',220,18],['#C0392B',80,3],['#ddd',160,5],['#eee',130,5],['#eee',140,5]] },
  { id: 'photo-header', name: 'Photo Header',     hasPhoto: true,
    preview: [['#1a1a2e',220,30],['circle'],['#ddd',120,6],['#eee',100,6]] },
  { id: 'photo-side',   name: 'Photo Side',       hasPhoto: true,
    preview: [['#1e293b',60,80],['circle-sm'],['#ddd',130,6,'ml'],['#eee',100,6,'ml']] },
  { id: 'photo-top',    name: 'Photo Centered',   hasPhoto: true,
    preview: [['#f8f8f8',220,36,'top'],['circle-lg'],['#ddd',140,5,'c'],['#eee',100,5,'c']] },
  { id: 'academic',     name: 'Academic',         hasPhoto: false,
    preview: [['#2c1810',220,22],['#8b4513',160,2],['#ddd',140,6],['#eee',100,6],['#eee',80,6]] }
];

// ── INIT ──
function init() {
  renderFonts();
  renderPalettes();
  renderTemplates();
  renderSectionsPanel();
  addEntry('exp');
  addEntry('edu');
  document.getElementById('f-name').value = 'Jane Doe';
  document.getElementById('f-title').value = 'Senior Product Designer';
  document.getElementById('f-email').value = 'jane@example.com';
  document.getElementById('f-phone').value = '+1 555 000 0000';
  document.getElementById('f-location').value = 'New York, USA';
  document.getElementById('f-skills').value = 'Product Design, User Research, Figma, Prototyping, Design Systems, Stakeholder Management';
  document.getElementById('f-summary').value = 'Creative product designer with 8+ years of experience crafting intuitive digital products. Dedicated to bridging user needs with business goals through research-driven, elegant design solutions.';
  setZoom(75);
  updateCV();
}

// ── MOBILE PANEL SWITCHING ──
function showMobilePanel(panel) {
  var sidebar = document.getElementById('sidebar');
  var preview = document.getElementById('preview-area');
  var tabs = document.querySelectorAll('.mobile-tab');
  tabs.forEach(function(t) { t.classList.remove('active'); });
  if (panel === 'editor') {
    sidebar.classList.add('mobile-active');
    preview.classList.remove('mobile-active');
    tabs[0].classList.add('active');
  } else {
    preview.classList.add('mobile-active');
    sidebar.classList.remove('mobile-active');
    tabs[1].classList.add('active');
  }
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
function setZoom(level) {
  zoomLevel = Math.min(150, Math.max(30, level));
  document.getElementById('zoom-val').textContent = zoomLevel + '%';
  document.getElementById('cv-wrapper').style.transform = 'scale(' + (zoomLevel / 100) + ')';
  document.getElementById('cv-wrapper').style.transformOrigin = 'top center';
  // Adjust wrapper height so scroll works
  var doc = document.getElementById('cv-document');
  var wrapper = document.getElementById('cv-wrapper');
  wrapper.style.marginBottom = ((zoomLevel / 100 - 1) * doc.offsetHeight) + 'px';
}
function zoom(delta) { setZoom(zoomLevel + delta); }

// ── PHOTO ──
function loadPhoto(input) {
  if (!input.files || !input.files[0]) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    state.photoData = e.target.result;
    document.getElementById('photo-img').src = e.target.result;
    document.getElementById('photo-img').style.display = 'block';
    document.getElementById('photo-label').style.display = 'none';
    updateCV();
  };
  reader.readAsDataURL(input.files[0]);
}
function clearPhoto() {
  state.photoData = null;
  document.getElementById('photo-img').style.display = 'none';
  document.getElementById('photo-label').style.display = 'block';
  document.getElementById('photo-input').value = '';
  updateCV();
}

// ── ENTRIES ──
function addEntry(type) {
  var listMap = { exp: 'exp-list', edu: 'edu-list', proj: 'proj-list', cert: 'cert-list', vol: 'vol-list', award: 'award-list' };
  var list = document.getElementById(listMap[type]);
  if (!list) return;
  var card = document.createElement('div');
  card.className = 'entry-card';

  var labels = {
    exp:   ['Job Title', 'Company / Organisation', 'Period (e.g. Jan 2020 – Present)', true],
    edu:   ['Degree / Qualification', 'Institution', 'Period', true],
    proj:  ['Project Name', 'Role / Technologies', 'Year', true],
    cert:  ['Certification Name', 'Issuing Body', 'Year / Expiry', false],
    vol:   ['Role', 'Organisation', 'Period', true],
    award: ['Award / Achievement', 'Issuing Body / Event', 'Year', false]
  };
  var l = labels[type];

  var html = '<div class="field-group"><label>' + l[0] + '</label><input type="text" placeholder="' + l[0] + '" oninput="updateCV()"></div>'
           + '<div class="field-group"><label>' + l[1] + '</label><input type="text" placeholder="' + l[1] + '" oninput="updateCV()"></div>'
           + '<div class="field-group"><label>Date</label><input type="text" placeholder="' + l[2] + '" oninput="updateCV()"></div>';
  if (l[3]) {
    html += '<div class="field-group"><label>Description</label><textarea placeholder="Key responsibilities and achievements..." oninput="updateCV()"></textarea></div>';
  }
  html += '<button class="btn btn-danger btn-sm" style="margin-top:4px">✕ Remove</button>';
  card.innerHTML = html;
  card.querySelector('button').addEventListener('click', function() { card.remove(); updateCV(); });
  list.appendChild(card);
  updateCV();
}

function addLanguage(name, level) {
  name = name || '';
  level = level || 'Professional';
  var list = document.getElementById('lang-list');
  var card = document.createElement('div');
  card.className = 'entry-card';
  var levels = ['Native','Fluent','Advanced','Professional','Intermediate','Elementary'];
  var opts = levels.map(function(o) {
    return '<option' + (o === level ? ' selected' : '') + '>' + o + '</option>';
  }).join('');
  card.innerHTML = '<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">'
    + '<input type="text" placeholder="Language" value="' + name + '" style="flex:1" oninput="updateCV()">'
    + '<select oninput="updateCV()" style="width:130px">' + opts + '</select>'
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
  { id: 'certs',      label: '🏅 Certifications' },
  { id: 'volunteer',  label: '🤝 Volunteer Work' },
  { id: 'awards',     label: '🏆 Awards & Achievements' },
  { id: 'references', label: '📚 References' }
];

function renderSectionsPanel() {
  var container = document.getElementById('sections-list');
  container.innerHTML = sectionDefs.map(function(s) {
    var checked = state.sections[s.id] ? 'checked' : '';
    var enabled = state.sections[s.id] ? 'enabled' : '';
    return '<div class="section-toggle ' + enabled + '" id="st-' + s.id + '">'
      + '<div class="section-toggle-left">' + s.label + '</div>'
      + '<label class="toggle-switch"><input type="checkbox" ' + checked
      + ' onchange="toggleSection(\'' + s.id + '\', this.checked)">'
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
      + f.name + '<small style="font-family:' + f.body + '">The quick brown fox jumps</small></div>';
  }).join('');
}
function selectFont(id) { state.font = id; renderFonts(); updateCV(); }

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
    var hi = document.getElementById('c-' + k + '-hex'); if (hi) hi.value = colors[i];
    var ci = document.getElementById('c-' + k); if (ci) ci.value = colors[i];
  });
  updateCV();
}

// ── TEMPLATES ──
function renderTemplates() {
  document.getElementById('template-grid').innerHTML = templateList.map(function(t) {
    var sel = state.template === t.id ? 'selected' : '';
    var badge = t.hasPhoto ? '<span class="template-badge">📷 Photo</span>' : '';
    return '<div class="template-card ' + sel + '" onclick="selectTemplate(\'' + t.id + '\')">'
      + '<div class="template-preview" style="background:#f0f0f0">'
      + buildTemplateMiniature(t)
      + '</div>'
      + '<div class="template-name">' + t.name + badge + '</div></div>';
  }).join('');
}

function buildTemplateMiniature(t) {
  var html = '';
  t.preview.forEach(function(item) {
    if (item === 'circle') {
      html += '<div style="width:18px;height:18px;border-radius:50%;background:#aaa;position:absolute;right:16px;top:6px"></div>';
    } else if (item === 'circle-sm') {
      html += '<div style="width:14px;height:14px;border-radius:50%;background:#aaa;margin:4px auto"></div>';
    } else if (item === 'circle-lg') {
      html += '<div style="width:22px;height:22px;border-radius:50%;background:#aaa;margin:2px auto"></div>';
    } else {
      var color = item[0], width = item[1], height = item[2];
      html += '<div style="background:' + color + ';width:' + width + 'px;height:' + height + 'px;border-radius:1px;margin:1px auto"></div>';
    }
  });
  return '<div style="position:relative;display:flex;flex-direction:column;align-items:center;width:100%">' + html + '</div>';
}

function selectTemplate(id) {
  state.template = id;
  renderTemplates();
  var tmpl = templateList.find(function(t) { return t.id === id; });
  document.getElementById('photo-block').style.display = (tmpl && tmpl.hasPhoto) ? 'flex' : 'none';
  updateCV();
}

// ── COLORS ──
function applyColor(key, value) {
  state.colors[key] = value;
  var hi = document.getElementById('c-' + key + '-hex'); if (hi) hi.value = value;
  var ci = document.getElementById('c-' + key); if (ci) ci.value = value;
  updateCV();
}
function syncColorFromHex(key, value) {
  if (/^#[0-9a-fA-F]{6}$/.test(value)) applyColor(key, value);
}

// ── READ DOM DATA ──
function readEntries(listId) {
  var list = document.getElementById(listId);
  if (!list) return [];
  return Array.from(list.querySelectorAll('.entry-card')).map(function(card) {
    var inputs = card.querySelectorAll('input[type="text"]');
    var ta = card.querySelector('textarea');
    return {
      title:   inputs[0] ? inputs[0].value.trim() : '',
      company: inputs[1] ? inputs[1].value.trim() : '',
      period:  inputs[2] ? inputs[2].value.trim() : '',
      desc:    ta ? ta.value.trim() : ''
    };
  }).filter(function(e) { return e.title || e.company; });
}

function readLanguages() {
  return Array.from(document.getElementById('lang-list').querySelectorAll('.entry-card')).map(function(card) {
    var ni = card.querySelector('input');
    var sel = card.querySelector('select');
    return { name: ni ? ni.value.trim() : '', level: sel ? sel.value : 'Professional' };
  }).filter(function(l) { return l.name; });
}

function readSkills() {
  var raw = document.getElementById('f-skills').value;
  return raw.split(/[\n,]+/).map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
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

function isLight(hex) {
  try {
    var num = parseInt(hex.replace('#',''), 16);
    var r = (num >> 16) & 0xff, g = (num >> 8) & 0xff, b = num & 0xff;
    return (0.299*r + 0.587*g + 0.114*b) > 160;
  } catch(e) { return false; }
}

function headerTextColor(bg) { return isLight(bg) ? '#1a1a1a' : '#ffffff'; }

// ── HTML BUILDERS ──
function secTitle(text, c) {
  return '<span class="cv-section-title" style="color:' + c + ';border-bottom-color:' + c + '">' + text + '</span>';
}

function buildEntries(arr, showDesc) {
  return arr.map(function(e) {
    var desc = (showDesc && e.desc)
      ? '<div class="cv-entry-desc">' + e.desc.replace(/\n/g,'<br>') + '</div>' : '';
    return '<div class="cv-entry">'
      + '<div class="cv-entry-header">'
      + '<span class="cv-entry-title">' + e.title + '</span>'
      + (e.period ? '<span class="cv-entry-date">' + e.period + '</span>' : '')
      + '</div>'
      + (e.company ? '<div class="cv-entry-sub">' + e.company + '</div>' : '')
      + desc + '</div>';
  }).join('');
}

function buildSkillTags(skills, accent) {
  return '<div class="cv-skill-tags">'
    + skills.map(function(s) {
        return '<span class="cv-skill-tag" style="border-color:' + hexAdjust(accent, 80) + ';color:#444">' + s + '</span>';
      }).join('')
    + '</div>';
}

function buildLangs(langs) {
  return langs.map(function(l) {
    return '<div class="cv-lang-entry"><span>' + l.name + '</span><span class="cv-lang-level">' + l.level + '</span></div>';
  }).join('');
}

function photoTag(size, style) {
  if (!state.photoData) return '<div style="' + style + 'width:' + size + 'px;height:' + size + 'px;border-radius:50%;background:rgba(255,255,255,0.15)"></div>';
  return '<img src="' + state.photoData + '" style="' + style + 'width:' + size + 'px;height:' + size + 'px;border-radius:50%;object-fit:cover">';
}

// ── TEMPLATE RENDERERS ──
function renderTemplate(tmpl, data) {
  var c = state.colors;
  var ac = c.accent;
  var htc = headerTextColor(c.primary);
  var s = state.sections;

  // Shared section blocks
  var sumBlock  = s.summary && data.summary   ? '<div class="cv-section">' + secTitle('Profile', ac) + '<div class="cv-summary">' + data.summary + '</div></div>' : '';
  var expBlock  = s.experience && data.exp.length  ? '<div class="cv-section">' + secTitle('Experience', ac) + buildEntries(data.exp, true) + '</div>' : '';
  var eduBlock  = s.education && data.edu.length   ? '<div class="cv-section">' + secTitle('Education', ac) + buildEntries(data.edu, true) + '</div>' : '';
  var projBlock = s.projects && data.proj.length   ? '<div class="cv-section">' + secTitle('Projects', ac) + buildEntries(data.proj, true) + '</div>' : '';
  var certBlock = s.certs && data.certs.length     ? '<div class="cv-section">' + secTitle('Certifications', ac) + buildEntries(data.certs, false) + '</div>' : '';
  var volBlock  = s.volunteer && data.vol.length   ? '<div class="cv-section">' + secTitle('Volunteer', ac) + buildEntries(data.vol, true) + '</div>' : '';
  var awardBlk  = s.awards && data.awards.length   ? '<div class="cv-section">' + secTitle('Awards', ac) + buildEntries(data.awards, false) + '</div>' : '';
  var skillBlk  = s.skills && data.skills.length   ? '<div class="cv-section">' + secTitle('Skills', ac) + buildSkillTags(data.skills, ac) + '</div>' : '';
  var langBlk   = s.languages && data.langs.length ? '<div class="cv-section">' + secTitle('Languages', ac) + buildLangs(data.langs) + '</div>' : '';
  var refBlk    = s.references && data.references  ? '<div class="cv-section">' + secTitle('References', ac) + '<div class="cv-refs">' + data.references + '</div></div>' : '';

  var contactItems = [data.email, data.phone, data.location, data.link].filter(Boolean)
    .map(function(x) { return '<span class="cv-contact-item" style="color:' + htc + ';opacity:0.85">' + x + '</span>'; }).join('');

  switch(tmpl) {

    // ── 1. CLASSIC (two-col) ──
    case 'classic':
      return '<div style="background:' + c.primary + ';padding:36px 44px 28px;position:relative">'
        + '<div style="font-family:' + data.fontH + ';font-size:2rem;font-weight:700;color:' + htc + ';line-height:1.1;margin-bottom:4px">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.8rem;letter-spacing:0.07em;text-transform:uppercase;color:' + htc + ';opacity:0.7;margin-bottom:14px">' + data.title + '</div>' : '')
        + '<div style="display:flex;flex-wrap:wrap;gap:14px">' + contactItems + '</div>'
        + '<div style="position:absolute;bottom:0;left:0;right:0;height:4px;background:' + ac + '"></div></div>'
        + '<div style="display:grid;grid-template-columns:1fr 210px;background:' + c.bg + '">'
        + '<div style="padding:28px 36px">' + sumBlock + expBlock + eduBlock + projBlock + volBlock + '</div>'
        + '<div style="padding:22px 18px;background:' + hexAdjust(c.bg,-7) + ';border-left:1px solid ' + hexAdjust(c.bg,-20) + '">'
        + skillBlk + langBlk + certBlock + awardBlk + refBlk + '</div></div>';

    // ── 2. EXECUTIVE (full-width header, elegant) ──
    case 'executive':
      return '<div style="background:' + c.primary + ';padding:44px 52px 40px">'
        + '<div style="font-family:' + data.fontH + ';font-size:2.6rem;font-weight:300;color:' + htc + ';letter-spacing:2px;margin-bottom:6px">' + data.name.toUpperCase() + '</div>'
        + (data.title ? '<div style="font-size:0.85rem;letter-spacing:0.2em;text-transform:uppercase;color:' + ac + ';margin-bottom:18px">' + data.title + '</div>' : '')
        + '<div style="width:60px;height:2px;background:' + ac + ';margin-bottom:16px"></div>'
        + '<div style="display:flex;flex-wrap:wrap;gap:20px">' + contactItems + '</div></div>'
        + '<div style="display:grid;grid-template-columns:1fr 200px;background:' + c.bg + '">'
        + '<div style="padding:32px 44px">' + sumBlock + expBlock + eduBlock + projBlock + volBlock + awardBlk + '</div>'
        + '<div style="padding:28px 22px;border-left:1px solid ' + hexAdjust(c.bg,-20) + '">' + skillBlk + langBlk + certBlock + refBlk + '</div></div>';

    // ── 3. SIDEBAR LEFT ──
    case 'sidebar-left':
      var sideTextColor = headerTextColor(c.primary);
      var sideContactItems = [data.email, data.phone, data.location, data.link].filter(Boolean)
        .map(function(x) { return '<div style="font-size:0.72rem;color:' + sideTextColor + ';opacity:0.82;margin-bottom:5px;word-break:break-all">' + x + '</div>'; }).join('');
      var sideAc = isLight(c.primary) ? c.accent : hexAdjust(c.accent, 60);
      return '<div style="display:grid;grid-template-columns:200px 1fr;min-height:1123px;background:' + c.bg + '">'
        + '<div style="background:' + c.primary + ';padding:32px 20px">'
        + '<div style="font-family:' + data.fontH + ';font-size:1.3rem;font-weight:700;color:' + sideTextColor + ';line-height:1.2;margin-bottom:4px">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:' + sideTextColor + ';opacity:0.65;margin-bottom:16px">' + data.title + '</div>' : '')
        + '<div style="margin-bottom:20px">' + sideContactItems + '</div>'
        + (s.skills && data.skills.length ? '<div style="margin-bottom:20px"><div style="font-size:0.62rem;text-transform:uppercase;letter-spacing:0.1em;color:' + sideAc + ';font-weight:700;margin-bottom:8px;border-bottom:1px solid ' + sideAc + ';padding-bottom:4px">Skills</div>'
          + data.skills.map(function(sk) { return '<div style="font-size:0.74rem;color:' + sideTextColor + ';opacity:0.85;margin-bottom:3px">· ' + sk + '</div>'; }).join('') + '</div>' : '')
        + (s.languages && data.langs.length ? '<div><div style="font-size:0.62rem;text-transform:uppercase;letter-spacing:0.1em;color:' + sideAc + ';font-weight:700;margin-bottom:8px;border-bottom:1px solid ' + sideAc + ';padding-bottom:4px">Languages</div>'
          + data.langs.map(function(l) { return '<div style="font-size:0.74rem;color:' + sideTextColor + ';opacity:0.85;margin-bottom:4px">' + l.name + ' <span style="opacity:0.6">— ' + l.level + '</span></div>'; }).join('') + '</div>' : '')
        + '</div>'
        + '<div style="padding:32px 36px">' + sumBlock + expBlock + eduBlock + projBlock + certBlock + volBlock + awardBlk + refBlk + '</div></div>';

    // ── 4. MINIMAL ──
    case 'minimal':
      var minContact = [data.email, data.phone, data.location, data.link].filter(Boolean).join('  ·  ');
      return '<div style="background:' + c.bg + ';padding:48px 56px 0">'
        + '<div style="font-family:' + data.fontH + ';font-size:2.4rem;font-weight:700;color:' + c.text + ';margin-bottom:4px">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.88rem;color:' + ac + ';font-weight:500;margin-bottom:10px">' + data.title + '</div>' : '')
        + '<div style="font-size:0.76rem;color:#888;margin-bottom:8px">' + minContact + '</div>'
        + '<div style="width:100%;height:1px;background:' + hexAdjust(c.bg,-30) + ';margin-bottom:32px"></div>'
        + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 190px;background:' + c.bg + '">'
        + '<div style="padding:0 32px 32px 56px">' + sumBlock + expBlock + eduBlock + projBlock + volBlock + awardBlk + '</div>'
        + '<div style="padding:0 24px 32px 0">' + skillBlk + langBlk + certBlock + refBlk + '</div></div>';

    // ── 5. TIMELINE ──
    case 'timeline':
      var tlEntries = function(arr, label) {
        if (!arr.length) return '';
        return '<div class="cv-section"><span class="cv-section-title" style="color:' + ac + ';border-bottom-color:' + ac + '">' + label + '</span>'
          + arr.map(function(e) {
              return '<div style="display:flex;gap:0;margin-bottom:14px">'
                + '<div style="display:flex;flex-direction:column;align-items:center;margin-right:14px">'
                + '<div style="width:9px;height:9px;border-radius:50%;background:' + ac + ';flex-shrink:0;margin-top:4px"></div>'
                + '<div style="flex:1;width:1px;background:' + hexAdjust(c.bg,-25) + ';margin-top:3px"></div></div>'
                + '<div style="flex:1">'
                + '<div style="display:flex;justify-content:space-between;align-items:flex-start">'
                + '<span style="font-size:0.9rem;font-weight:600;color:' + c.text + '">' + e.title + '</span>'
                + (e.period ? '<span style="font-size:0.7rem;color:#888;font-style:italic">' + e.period + '</span>' : '')
                + '</div>'
                + (e.company ? '<div style="font-size:0.78rem;color:' + ac + ';margin-bottom:3px;font-weight:500">' + e.company + '</div>' : '')
                + (e.desc ? '<div style="font-size:0.76rem;color:#555;line-height:1.6">' + e.desc.replace(/\n/g,'<br>') + '</div>' : '')
                + '</div></div>';
            }).join('') + '</div>';
      };
      return '<div style="background:' + c.primary + ';padding:36px 44px 28px;position:relative">'
        + '<div style="font-family:' + data.fontH + ';font-size:2rem;font-weight:700;color:' + htc + ';margin-bottom:4px">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.8rem;text-transform:uppercase;letter-spacing:0.07em;color:' + htc + ';opacity:0.7;margin-bottom:12px">' + data.title + '</div>' : '')
        + '<div style="display:flex;flex-wrap:wrap;gap:14px">' + contactItems + '</div>'
        + '<div style="position:absolute;bottom:0;left:0;right:0;height:4px;background:' + ac + '"></div></div>'
        + '<div style="display:grid;grid-template-columns:1fr 200px;background:' + c.bg + '">'
        + '<div style="padding:28px 36px">' + sumBlock + tlEntries(data.exp,'Experience') + tlEntries(data.edu,'Education') + tlEntries(data.proj,'Projects') + tlEntries(data.vol,'Volunteer') + '</div>'
        + '<div style="padding:22px 18px;background:' + hexAdjust(c.bg,-6) + ';border-left:1px solid ' + hexAdjust(c.bg,-20) + '">' + skillBlk + langBlk + certBlock + awardBlk + refBlk + '</div></div>';

    // ── 6. COMPACT ──
    case 'compact':
      var cptContact = [data.email, data.phone, data.location, data.link].filter(Boolean).join(' | ');
      var cptEntry = function(arr, label) {
        if (!arr.length) return '';
        return '<div style="margin-bottom:16px"><div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:' + ac + ';border-bottom:1px solid ' + ac + ';padding-bottom:3px;margin-bottom:8px">' + label + '</div>'
          + arr.map(function(e) {
              return '<div style="display:grid;grid-template-columns:1fr auto;gap:4px;margin-bottom:10px">'
                + '<div>'
                + '<span style="font-size:0.84rem;font-weight:600;color:' + c.text + '">' + e.title + '</span>'
                + (e.company ? ' <span style="font-size:0.8rem;color:#666">— ' + e.company + '</span>' : '')
                + (e.desc ? '<div style="font-size:0.75rem;color:#555;line-height:1.55;margin-top:2px">' + e.desc.replace(/\n/g,'<br>') + '</div>' : '')
                + '</div>'
                + (e.period ? '<span style="font-size:0.7rem;color:#888;white-space:nowrap;font-style:italic">' + e.period + '</span>' : '')
                + '</div>';
            }).join('') + '</div>';
      };
      return '<div style="background:' + c.primary + ';padding:24px 44px">'
        + '<div style="display:flex;justify-content:space-between;align-items:flex-start">'
        + '<div><div style="font-family:' + data.fontH + ';font-size:1.8rem;font-weight:700;color:' + htc + '">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.06em;color:' + ac + '">' + data.title + '</div>' : '') + '</div></div>'
        + '<div style="font-size:0.73rem;color:' + htc + ';opacity:0.8;margin-top:10px">' + cptContact + '</div></div>'
        + '<div style="background:' + c.bg + ';padding:22px 44px">'
        + (data.summary && s.summary ? '<div style="font-size:0.8rem;color:#555;line-height:1.7;margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid ' + hexAdjust(c.bg,-20) + '">' + data.summary + '</div>' : '')
        + cptEntry(data.exp,'Experience') + cptEntry(data.edu,'Education') + cptEntry(data.proj,'Projects')
        + cptEntry(data.vol,'Volunteer') + cptEntry(data.awards,'Awards')
        + (s.skills && data.skills.length ? '<div style="margin-bottom:16px"><div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:' + ac + ';border-bottom:1px solid ' + ac + ';padding-bottom:3px;margin-bottom:8px">Skills</div>' + buildSkillTags(data.skills, ac) + '</div>' : '')
        + (s.languages && data.langs.length ? '<div><div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:' + ac + ';border-bottom:1px solid ' + ac + ';padding-bottom:3px;margin-bottom:8px">Languages</div>' + data.langs.map(function(l){return '<span style="font-size:0.76rem;margin-right:12px;color:#555">' + l.name + ' <em style="color:#999">' + l.level + '</em></span>';}).join('') + '</div>' : '')
        + '</div>';

    // ── 7. PHOTO HEADER ──
    case 'photo-header':
      var phImg = state.photoData
        ? '<img src="' + state.photoData + '" style="width:90px;height:90px;border-radius:50%;object-fit:cover;border:3px solid rgba(255,255,255,0.3);flex-shrink:0">'
        : '<div style="width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,0.15);border:2px dashed rgba(255,255,255,0.4);flex-shrink:0"></div>';
      return '<div style="background:' + c.primary + ';padding:32px 44px 26px;position:relative">'
        + '<div style="display:flex;align-items:center;gap:24px;margin-bottom:16px">'
        + phImg
        + '<div><div style="font-family:' + data.fontH + ';font-size:2rem;font-weight:700;color:' + htc + ';line-height:1.1;margin-bottom:4px">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.8rem;text-transform:uppercase;letter-spacing:0.07em;color:' + htc + ';opacity:0.7;margin-bottom:12px">' + data.title + '</div>' : '')
        + '<div style="display:flex;flex-wrap:wrap;gap:12px">' + contactItems + '</div></div></div>'
        + '<div style="position:absolute;bottom:0;left:0;right:0;height:4px;background:' + ac + '"></div></div>'
        + '<div style="display:grid;grid-template-columns:1fr 210px;background:' + c.bg + '">'
        + '<div style="padding:28px 36px">' + sumBlock + expBlock + eduBlock + projBlock + volBlock + awardBlk + '</div>'
        + '<div style="padding:22px 18px;background:' + hexAdjust(c.bg,-6) + ';border-left:1px solid ' + hexAdjust(c.bg,-20) + '">' + skillBlk + langBlk + certBlock + refBlk + '</div></div>';

    // ── 8. PHOTO SIDE ──
    case 'photo-side':
      var psImg = state.photoData
        ? '<img src="' + state.photoData + '" style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid rgba(255,255,255,0.2);margin:0 auto 16px;display:block">'
        : '<div style="width:80px;height:80px;border-radius:50%;background:rgba(255,255,255,0.15);border:2px dashed rgba(255,255,255,0.3);margin:0 auto 16px"></div>';
      var psSide = isLight(c.primary) ? c.accent : hexAdjust(c.accent, 60);
      var psTc = headerTextColor(c.primary);
      var psContact = [data.email, data.phone, data.location, data.link].filter(Boolean)
        .map(function(x) { return '<div style="font-size:0.7rem;color:' + psTc + ';opacity:0.8;margin-bottom:4px;word-break:break-all">' + x + '</div>'; }).join('');
      return '<div style="display:grid;grid-template-columns:190px 1fr;min-height:1123px">'
        + '<div style="background:' + c.primary + ';padding:28px 18px">'
        + psImg
        + '<div style="font-family:' + data.fontH + ';font-size:1.15rem;font-weight:700;color:' + psTc + ';text-align:center;margin-bottom:4px">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.05em;color:' + psTc + ';opacity:0.65;text-align:center;margin-bottom:16px">' + data.title + '</div>' : '')
        + '<div style="margin-bottom:16px">' + psContact + '</div>'
        + (s.skills && data.skills.length ? '<div style="margin-bottom:16px"><div style="font-size:0.6rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:' + psSide + ';border-bottom:1px solid ' + psSide + ';padding-bottom:3px;margin-bottom:7px">Skills</div>'
          + data.skills.map(function(sk){return '<div style="font-size:0.72rem;color:' + psTc + ';opacity:0.85;margin-bottom:3px">· ' + sk + '</div>';}).join('') + '</div>' : '')
        + (s.languages && data.langs.length ? '<div><div style="font-size:0.6rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:' + psSide + ';border-bottom:1px solid ' + psSide + ';padding-bottom:3px;margin-bottom:7px">Languages</div>'
          + data.langs.map(function(l){return '<div style="font-size:0.72rem;color:' + psTc + ';opacity:0.85;margin-bottom:4px">' + l.name + ' <span style="opacity:0.6">— ' + l.level + '</span></div>';}).join('') + '</div>' : '')
        + '</div>'
        + '<div style="padding:32px 36px;background:' + c.bg + '">' + sumBlock + expBlock + eduBlock + projBlock + certBlock + volBlock + awardBlk + refBlk + '</div></div>';

    // ── 9. PHOTO CENTERED ──
    case 'photo-top':
      var ptImg = state.photoData
        ? '<img src="' + state.photoData + '" style="width:100px;height:100px;border-radius:50%;object-fit:cover;border:3px solid ' + ac + '">'
        : '<div style="width:100px;height:100px;border-radius:50%;background:#eee;border:3px dashed #ccc"></div>';
      var ptContact = [data.email, data.phone, data.location, data.link].filter(Boolean).join('  ·  ');
      return '<div style="background:' + c.bg + ';padding:36px 44px 24px;text-align:center;border-bottom:3px solid ' + ac + '">'
        + '<div style="display:flex;justify-content:center;margin-bottom:14px">' + ptImg + '</div>'
        + '<div style="font-family:' + data.fontH + ';font-size:2.1rem;font-weight:700;color:' + c.text + ';margin-bottom:4px">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.82rem;text-transform:uppercase;letter-spacing:0.08em;color:' + ac + ';font-weight:500;margin-bottom:10px">' + data.title + '</div>' : '')
        + '<div style="font-size:0.74rem;color:#888">' + ptContact + '</div></div>'
        + '<div style="display:grid;grid-template-columns:1fr 200px;background:' + c.bg + '">'
        + '<div style="padding:28px 36px">' + sumBlock + expBlock + eduBlock + projBlock + volBlock + awardBlk + '</div>'
        + '<div style="padding:24px 20px;border-left:1px solid ' + hexAdjust(c.bg,-20) + '">' + skillBlk + langBlk + certBlock + refBlk + '</div></div>';

    // ── 10. ACADEMIC ──
    case 'academic':
      var acContact = [data.email, data.phone, data.location, data.link].filter(Boolean).join(' • ');
      return '<div style="background:' + c.bg + ';padding:40px 56px 0">'
        + '<div style="text-align:center;padding-bottom:24px;border-bottom:2px solid ' + c.primary + '">'
        + '<div style="font-family:' + data.fontH + ';font-size:2.2rem;font-weight:700;color:' + c.primary + ';margin-bottom:6px">' + data.name + '</div>'
        + (data.title ? '<div style="font-size:0.85rem;color:' + ac + ';letter-spacing:0.04em;margin-bottom:10px">' + data.title + '</div>' : '')
        + '<div style="font-size:0.75rem;color:#777">' + acContact + '</div></div>'
        + '</div>'
        + '<div style="padding:28px 56px;background:' + c.bg + '">'
        + sumBlock + expBlock + eduBlock + projBlock + certBlock + volBlock + awardBlk
        + (s.skills && data.skills.length ? '<div class="cv-section"><span class="cv-section-title" style="color:' + ac + ';border-bottom-color:' + ac + '">Areas of Expertise</span>' + buildSkillTags(data.skills, ac) + '</div>' : '')
        + (s.languages && data.langs.length ? '<div class="cv-section"><span class="cv-section-title" style="color:' + ac + ';border-bottom-color:' + ac + '">Languages</span>' + data.langs.map(function(l){ return '<span style="font-size:0.78rem;margin-right:16px;color:#555">' + l.name + ' <em style="color:#999">(' + l.level + ')</em></span>'; }).join('') + '</div>' : '')
        + refBlk + '</div>';

    default:
      return '<div style="padding:40px;color:#999;font-size:0.9rem">Template not found</div>';
  }
}

// ── MAIN UPDATE FUNCTION ──
function updateCV() {
  var font = fontDefs.find(function(f) { return f.id === state.font; }) || fontDefs[0];
  var c = state.colors;

  var data = {
    name:       document.getElementById('f-name').value || 'Your Name',
    title:      document.getElementById('f-title').value || '',
    email:      document.getElementById('f-email').value || '',
    phone:      document.getElementById('f-phone').value || '',
    location:   document.getElementById('f-location').value || '',
    link:       document.getElementById('f-link').value || '',
    summary:    document.getElementById('f-summary').value || '',
    references: document.getElementById('f-references').value || '',
    exp:        readEntries('exp-list'),
    edu:        readEntries('edu-list'),
    proj:       readEntries('proj-list'),
    certs:      readEntries('cert-list'),
    vol:        readEntries('vol-list'),
    awards:     readEntries('award-list'),
    skills:     readSkills(),
    langs:      readLanguages(),
    fontH:      font.heading,
    fontB:      font.body
  };

  // Base document styles
  document.getElementById('cv-dynamic-styles').textContent =
    '#cv-document { background:' + c.bg + '; color:' + c.text + '; font-family:' + font.body + '; }'
    + ' #cv-document .cv-entry-title { color:' + c.text + '; }'
    + ' #cv-document .cv-summary { color:' + hexAdjust(c.text, 50) + '; }'
    + ' #cv-document .cv-entry-desc { color:' + hexAdjust(c.text, 55) + '; }';

  document.getElementById('cv-document').innerHTML = renderTemplate(state.template, data);
}

// ── PRINT / DOWNLOAD ──
function downloadPDF() {
  var name = document.getElementById('f-name').value.trim() || 'CV';
  var oldTitle = document.title;
  document.title = name;
  var wrapper = document.getElementById('cv-wrapper');
  var old = wrapper.style.transform;
  wrapper.style.transform = 'none';
  window.print();
  setTimeout(function() { document.title = oldTitle; wrapper.style.transform = old; }, 1200);
}

function printCV() { downloadPDF(); }

// ── START ──
init();
