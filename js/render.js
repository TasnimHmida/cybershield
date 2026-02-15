/**
 * CyberShield TN - Dynamic content rendering from data files
 * Edit data/*.js to change content - no need to touch HTML
 */

function renderSimulationList() {
  const container = document.getElementById('simulation-list');
  if (!container || typeof SIMULATION_LIST === 'undefined') return;

  container.innerHTML = SIMULATION_LIST.map(
    (sim) => `
    <div class="bg-white rounded-2xl p-6 shadow-lg card-hover cursor-pointer border-2 border-transparent hover:border-cyber-blue" onclick="startSimulation('${sim.id}')">
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 bg-gradient-to-br ${sim.iconBg} rounded-2xl flex items-center justify-center text-3xl shadow-lg">${sim.icon}</div>
        <div class="flex-1">
          <h3 class="text-xl font-bold text-cyber-dark">${sim.title}</h3>
          <p class="text-gray-600 text-sm">${sim.description}</p>
          <div class="flex items-center gap-2 mt-2">
            <span class="bg-${sim.dangerColor}-100 text-${sim.dangerColor}-600 text-xs px-2 py-1 rounded-full">${sim.dangerLabel}</span>
            <span class="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">${sim.duration}</span>
          </div>
        </div>
        <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewbox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      </div>
    </div>
  `
  ).join('');
}

function renderFeatures() {
  const container = document.getElementById('features-grid');
  if (!container || typeof FEATURES === 'undefined') return;

  const borderClasses = { 'cyber-blue': 'hover:border-cyber-blue', 'cyber-green': 'hover:border-cyber-green', 'yellow-500': 'hover:border-yellow-500', 'purple-500': 'hover:border-purple-500' };
  container.innerHTML = FEATURES.map(
    (f) => `
    <div onclick="navigateTo('${f.page}')" class="bg-white rounded-2xl p-6 shadow-lg card-hover cursor-pointer border-2 border-transparent ${borderClasses[f.accentColor] || 'hover:border-cyber-blue'}">
      <div class="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-3xl mb-4">${f.icon}</div>
      <h3 class="text-xl font-bold text-cyber-dark mb-2">${f.title}</h3>
      <p class="text-gray-600 text-sm">${f.description}</p>
    </div>
  `
  ).join('');
}

function renderStatistics() {
  const container = document.getElementById('statistics-grid');
  if (!container || typeof STATISTICS === 'undefined') return;

  container.innerHTML = STATISTICS.map(
    (s) => `
    <div class="text-center">
      <div class="text-4xl font-bold text-${s.color} mb-2">${s.value}</div>
      <p class="text-gray-400 text-sm">${s.label}</p>
    </div>
  `
  ).join('');
}

function renderThreats() {
  const container = document.getElementById('threats-grid');
  if (!container || typeof COMMON_THREATS === 'undefined') return;

  container.innerHTML = COMMON_THREATS.map(
    (t) => `
    <div class="bg-white rounded-2xl p-6 shadow-lg border-r-4 border-cyber-red">
      <div class="flex items-start gap-4">
        <div class="text-4xl">${t.icon}</div>
        <div>
          <h4 class="font-bold text-lg text-cyber-dark mb-2">${t.title}</h4>
          <p class="text-gray-600 text-sm">${t.description}</p>
        </div>
      </div>
    </div>
  `
  ).join('');
}

function renderCyberThreats() {
  const container = document.getElementById('cyber-threats-grid');
  if (!container || typeof COMMON_CYBER_THREATS === 'undefined') return;

  container.innerHTML = COMMON_CYBER_THREATS.map(
    (t, i) => `
    <div onclick="openThreatDetail(${i})" class="bg-white rounded-2xl p-6 shadow-lg card-hover cursor-pointer border-2 border-transparent hover:border-cyber-blue transition-all flex items-start gap-4">
      <div class="w-14 h-14 bg-cyber-green/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">${t.icon}</div>
      <div class="flex-1 min-w-0">
        <h4 class="font-bold text-lg text-cyber-dark mb-2">${t.title}</h4>
        <p class="text-gray-600 text-sm">${t.shortDesc}</p>
        <p class="text-cyber-blue text-sm mt-2 font-medium">اضغط للمزيد ←</p>
      </div>
    </div>
  `
  ).join('');
}

function openThreatDetail(index) {
  const list = typeof COMMON_CYBER_THREATS !== 'undefined' ? COMMON_CYBER_THREATS : [];
  const t = list[index];
  if (!t) return;

  const modal = document.getElementById('threat-detail-modal');
  const iconEl = document.getElementById('threat-detail-icon');
  const titleEl = document.getElementById('threat-detail-title');
  const bodyEl = document.getElementById('threat-detail-body');
  if (!modal || !titleEl || !bodyEl) return;

  if (iconEl) iconEl.textContent = t.icon;
  titleEl.textContent = t.title;
  bodyEl.innerHTML =
    '<p class="text-gray-700 leading-relaxed" dir="rtl">' +
    (t.detail || '') +
    '</p>' +
    (t.prevention && t.prevention.length
      ? '<div class="pt-4 border-t border-gray-200"><h4 class="font-bold text-cyber-dark mb-3" dir="rtl">كيف تحمي نفسك:</h4><ul class="space-y-2 text-right" dir="rtl">' +
        t.prevention.map((p) => '<li class="flex gap-2 text-gray-700 text-sm"><span class="text-cyber-green flex-shrink-0">✓</span><span>' + p + '</span></li>').join('') +
        '</ul></div>'
      : '');
  modal.classList.remove('hidden');
}

function closeThreatDetail() {
  const modal = document.getElementById('threat-detail-modal');
  if (modal) modal.classList.add('hidden');
}

function renderExampleMessages() {
  const container = document.getElementById('example-messages');
  if (!container || typeof EXAMPLE_MESSAGES === 'undefined') return;

  container.innerHTML = EXAMPLE_MESSAGES.map(
    (msg, i) => `
    <div onclick="useExample(${i})" class="p-3 bg-red-50 rounded-xl cursor-pointer hover:bg-red-100 transition-colors border border-red-200">
      <p class="text-sm text-gray-700">"${msg}"</p>
    </div>
  `
  ).join('');
}

function renderDynamicContent() {
  renderSimulationList();
  renderCyberThreats();
  renderFeatures();
  renderStatistics();
  renderThreats();
  renderExampleMessages();
}
