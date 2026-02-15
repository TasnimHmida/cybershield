/**
 * CyberShield TN - User Level System
 */

function calculateUserLevel(totalScore) {
  const levels = typeof USER_LEVELS !== 'undefined' ? USER_LEVELS : [];
  for (let i = levels.length - 1; i >= 0; i--) {
    if (totalScore >= levels[i].minScore) {
      return levels[i];
    }
  }
  return levels[0] || { name: 'مبتدئ', icon: '🛡️', minScore: 0, maxScore: 99 };
}

function updateUserLevel() {
  const levels = typeof USER_LEVELS !== 'undefined' ? USER_LEVELS : [];
  const totalScore = userProgress.reduce((sum, p) => sum + (p.score || 0), 0);
  const level = calculateUserLevel(totalScore);
  const levelIndex = levels.findIndex((l) => l.name === level.name);
  const nextLevel = levels[levelIndex + 1] || level;

  const progress =
    nextLevel.maxScore === Infinity
      ? 100
      : Math.min(
          100,
          ((totalScore - level.minScore) / (nextLevel.minScore - level.minScore)) * 100
        );

  // Update home page
  const levelIcon = document.getElementById('level-icon');
  const userLevelText = document.getElementById('user-level-text');
  const totalScoreEl = document.getElementById('total-score');
  const progressText = document.getElementById('progress-text');
  const progressFill = document.getElementById('progress-fill');

  if (levelIcon) levelIcon.textContent = level.icon;
  if (userLevelText) userLevelText.textContent = level.name;
  if (totalScoreEl) totalScoreEl.textContent = totalScore;
  if (progressText) progressText.textContent = `${Math.round(progress)}%`;
  if (progressFill) progressFill.style.width = `${progress}%`;

  // Update dashboard
  const dashLevelIcon = document.getElementById('dash-level-icon');
  const dashLevelText = document.getElementById('dash-level-text');
  const dashTotalScore = document.getElementById('dash-total-score');
  const dashProgressText = document.getElementById('dash-progress-text');
  const dashProgressFill = document.getElementById('dash-progress-fill');

  if (dashLevelIcon) dashLevelIcon.textContent = level.icon;
  if (dashLevelText) dashLevelText.textContent = level.name;
  if (dashTotalScore) dashTotalScore.textContent = totalScore;
  if (dashProgressText) dashProgressText.textContent = `${Math.round(progress)}%`;
  if (dashProgressFill) dashProgressFill.style.width = `${progress}%`;
}
