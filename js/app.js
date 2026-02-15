/**
 * CyberShield TN - Main App Initialization
 */

let config = {};
let userProgress = [];

function loadLocalProgress() {
  try {
    const stored = localStorage.getItem('cybershield_progress');
    userProgress = stored ? JSON.parse(stored) : [];
  } catch (e) {
    userProgress = [];
  }
  if (typeof updateDashboard === 'function') updateDashboard();
  if (typeof updateUserLevel === 'function') updateUserLevel();
}

function saveLocalProgress() {
  try {
    localStorage.setItem('cybershield_progress', JSON.stringify(userProgress));
  } catch (e) {}
}

const defaultConfig = typeof CYBERSHIELD_CONFIG !== 'undefined' ? CYBERSHIELD_CONFIG : {
  app_title: 'CyberShield TN',
  welcome_message: 'احمي روحك من التحيل الإلكتروني',
  primary_color: '#0066CC',
  secondary_color: '#00A651',
  danger_color: '#DC3545',
  text_color: '#1A1A2E',
  background_color: '#F8F9FA',
};

async function initializeApp() {
  config = { ...defaultConfig };

  if (window.elementSdk) {
    window.elementSdk.init({
      defaultConfig,
      onConfigChange: async (newConfig) => {
        config = { ...config, ...newConfig };
        updateUIFromConfig();
      },
      mapToCapabilities: (cfg) => ({
        recolorables: [
          { get: () => cfg.primary_color || defaultConfig.primary_color, set: (v) => { cfg.primary_color = v; window.elementSdk.setConfig({ primary_color: v }); } },
          { get: () => cfg.secondary_color || defaultConfig.secondary_color, set: (v) => { cfg.secondary_color = v; window.elementSdk.setConfig({ secondary_color: v }); } },
          { get: () => cfg.danger_color || defaultConfig.danger_color, set: (v) => { cfg.danger_color = v; window.elementSdk.setConfig({ danger_color: v }); } },
          { get: () => cfg.text_color || defaultConfig.text_color, set: (v) => { cfg.text_color = v; window.elementSdk.setConfig({ text_color: v }); } },
          { get: () => cfg.background_color || defaultConfig.background_color, set: (v) => { cfg.background_color = v; window.elementSdk.setConfig({ background_color: v }); } },
        ],
        borderables: [],
        fontEditable: undefined,
        fontSizeable: undefined,
      }),
      mapToEditPanelValues: (cfg) => new Map([
        ['app_title', cfg.app_title || defaultConfig.app_title],
        ['welcome_message', cfg.welcome_message || defaultConfig.welcome_message],
      ]),
    });
  }

  if (window.dataSdk) {
    const result = await window.dataSdk.init({
      onDataChanged: (data) => {
        userProgress = data || [];
        updateDashboard();
        updateUserLevel();
      },
    });
    if (!result.isOk) {
      loadLocalProgress();
    }
  } else {
    loadLocalProgress();
  }

  updateUIFromConfig();
  updateUserLevel();
  if (typeof renderDynamicContent === 'function') {
    renderDynamicContent();
  }
}

function updateUIFromConfig() {
  const title = config.app_title || defaultConfig.app_title;
  const subtitle = config.welcome_message || defaultConfig.welcome_message;

  const navTitle = document.getElementById('nav-title');
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');

  if (navTitle) navTitle.textContent = title;
  if (heroTitle) heroTitle.textContent = title;
  if (heroSubtitle) heroSubtitle.textContent = subtitle;
}
