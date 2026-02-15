/**
 * CyberShield TN - Dashboard
 */

function updateDashboard() {
  const simulations = userProgress.filter((p) => p.type === 'simulation');
  const games = userProgress.filter((p) => p.type === 'game');
  const scans = userProgress.filter((p) => p.type === 'scan');

  const totalScore = userProgress.reduce((sum, p) => sum + (p.score || 0), 0);
  const passedSimulations = simulations.filter((s) => s.passed).length;
  const successRate = simulations.length > 0 ? Math.round((passedSimulations / simulations.length) * 100) : 0;

  document.getElementById('dash-simulations-count').textContent = simulations.length;
  document.getElementById('dash-success-rate').textContent = `${successRate}%`;
  document.getElementById('dash-games-played').textContent = games.length;
  document.getElementById('dash-scans-count').textContent = scans.length;

  const typeStats = {};
  ['sms', 'email', 'whatsapp', 'phishing'].forEach((type) => {
    const typeSimulations = simulations.filter((s) => s.simulation_type === type);
    const passed = typeSimulations.filter((s) => s.passed).length;
    typeStats[type] = typeSimulations.length > 0 ? Math.round((passed / typeSimulations.length) * 100) : 0;
  });

  Object.entries(typeStats).forEach(([type, rate]) => {
    const scoreEl = document.getElementById(`${type}-score`);
    const barEl = document.getElementById(`${type}-bar`);
    if (scoreEl && barEl) {
      scoreEl.textContent = rate > 0 ? `${rate}%` : '-';
      barEl.style.width = `${rate}%`;
    }
  });

  const recentActivity = document.getElementById('recent-activity');
  if (userProgress.length > 0) {
    const recent = [...userProgress]
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 5);
    recentActivity.innerHTML = recent
      .map((activity) => {
        const date = new Date(activity.timestamp);
        const timeAgo = getTimeAgo(date);
        let icon, text;

        if (activity.type === 'simulation') {
          icon = activity.passed ? '✅' : '❌';
          text = `محاكاة ${getSimulationName(activity.simulation_type)}`;
        } else if (activity.type === 'game') {
          icon = '🎮';
          text = `اختبار التحيل - ${activity.score} نقطة`;
        } else {
          icon = '🔍';
          text = 'تحليل رسالة مشبوهة';
        }

        return `
          <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <span class="text-2xl">${icon}</span>
            <div class="flex-1">
              <p class="font-medium text-gray-800">${text}</p>
              <p class="text-xs text-gray-500">${timeAgo}</p>
            </div>
            ${activity.score ? `<span class="text-cyber-green font-bold">+${activity.score}</span>` : ''}
          </div>
        `;
      })
      .join('');
  }

  const badges = typeof BADGES !== 'undefined' ? BADGES : [];
  updateBadges(totalScore, simulations.length, games.length, scans.length);
}

function updateBadges(totalScore, simCount, gameCount, scanCount) {
  const badgesContainer = document.getElementById('badges-container');
  if (!badgesContainer) return;

  const badges = typeof BADGES !== 'undefined' ? BADGES : [];
  const badgeList = badges.map((b) => {
    let unlocked = false;
    if (b.unlocked === true) unlocked = true;
    else if (b.minScore !== undefined) unlocked = totalScore >= b.minScore;
    else if (b.minGames !== undefined) unlocked = gameCount >= b.minGames;
    else if (b.minScans !== undefined) unlocked = scanCount >= b.minScans;
    return { ...b, unlocked };
  });

  badgesContainer.innerHTML = badgeList
    .map(
      (b) => `
    <div class="text-center ${b.unlocked ? '' : 'opacity-40'}">
      <div class="w-16 h-16 mx-auto ${b.unlocked ? 'bg-gradient-to-br from-yellow-200 to-yellow-400' : 'bg-gray-200'} rounded-full flex items-center justify-center text-3xl mb-2 ${b.unlocked ? 'shadow-lg' : ''}">
        ${b.icon}
      </div>
      <p class="text-xs ${b.unlocked ? 'text-gray-800 font-medium' : 'text-gray-500'}">${b.name}</p>
    </div>
  `
    )
    .join('');
}
