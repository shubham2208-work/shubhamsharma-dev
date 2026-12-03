/**
 * ig-dashboard.js — Interactive Instagram Reels Views Dashboard
 * Reads account handles & view totals from js/content.js (instagramAccounts).
 * Supports switching between All Accounts / Account 1 / Account 2
 * and filtering by Day, Weekly, Monthly, and Quarterly.
 */

import { instagramAccounts } from './content.js';

function getLast7Days() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const labels = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    labels.push(i === 0 ? 'Today' : days[d.getDay()]);
  }
  return labels;
}

function getLast30DaysIntervals() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const labels = [];
  const now = new Date();
  const offsets = [28, 21, 14, 7, 0];
  offsets.forEach((offset, idx) => {
    const d = new Date(now);
    d.setDate(d.getDate() - offset);
    labels.push(idx === offsets.length - 1 ? 'Today' : `${months[d.getMonth()]} ${d.getDate()}`);
  });
  return labels;
}

function getLastQuarterMonths() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const labels = [];
  const now = new Date();
  for (let i = 3; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    labels.push(i === 0 ? 'Current' : months[d.getMonth()]);
  }
  return labels;
}

function formatNumber(val) {
  if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
  if (val >= 10000) return (val / 1000).toFixed(1) + 'k';
  if (val >= 1000) return Math.round(val).toLocaleString();
  return String(Math.max(0, Math.round(val)));
}

function getAccountData(accountId) {
  if (accountId === 'all') {
    const totalViews = instagramAccounts.reduce((sum, a) => sum + (a.totalViews || 0), 0);
    const weekly = [0, 1, 2, 3, 4, 5, 6].map((idx) =>
      instagramAccounts.reduce((sum, a) => sum + ((a.weekly && a.weekly[idx]) || Math.round((a.totalViews || 0) / 7)), 0)
    );
    const avgGrowth =
      instagramAccounts.reduce((sum, a) => sum + parseFloat(a.growth || '0'), 0) /
      Math.max(1, instagramAccounts.length);
    return {
      handle: 'All Accounts',
      url: instagramAccounts[0]?.url || 'https://instagram.com/',
      totalViews,
      growth: `+${avgGrowth.toFixed(1)}%`,
      weekly,
    };
  }

  return (
    instagramAccounts.find((a) => a.id === accountId) || {
      handle: '@account',
      url: 'https://instagram.com/',
      totalViews: 0,
      growth: '+0%',
      weekly: [0, 0, 0, 0, 0, 0, 0],
    }
  );
}

function buildTimeframeDataset(account, timeframe) {
  const baseTotal = Math.max(100, account.totalViews || 0);
  const weeklyArr =
    account.weekly && account.weekly.length === 7
      ? account.weekly
      : [0.1, 0.13, 0.12, 0.16, 0.18, 0.15, 0.16].map((w) => Math.round(baseTotal * w));

  if (timeframe === 'day') {
    const dayWeights = [0.05, 0.03, 0.07, 0.14, 0.21, 0.17, 0.2, 0.13];
    const dayTotal = Math.max(10, Math.round(weeklyArr[weeklyArr.length - 1] || baseTotal * 0.15));
    const main = dayWeights.map((w) => Math.round(dayTotal * w));
    const secondary = main.map((v) => Math.round(v * 0.65));
    const yMax = Math.max(10, Math.ceil(Math.max(...main) * 1.35));
    return {
      total: formatNumber(dayTotal),
      growth: account.growth || '+14.0%',
      yLabels: [formatNumber(yMax), formatNumber(yMax / 2), '0'],
      xLabels: ['12 AM', '3 AM', '6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'],
      main,
      secondary,
      yMax,
    };
  }

  if (timeframe === 'monthly') {
    const weights = [0.14, 0.18, 0.21, 0.25, 0.22];
    const monthlyTotal = Math.round(baseTotal * 1.35);
    const main = weights.map((w) => Math.round(monthlyTotal * w));
    const secondary = main.map((v) => Math.round(v * 0.68));
    const yMax = Math.max(10, Math.ceil(Math.max(...main) * 1.35));
    return {
      total: formatNumber(monthlyTotal),
      growth: account.growth || '+22.0%',
      yLabels: [formatNumber(yMax), formatNumber(yMax / 2), '0'],
      xLabels: getLast30DaysIntervals(),
      main,
      secondary,
      yMax,
    };
  }

  if (timeframe === 'quarterly') {
    const weights = [0.16, 0.23, 0.3, 0.31];
    const qTotal = Math.round(baseTotal * 3.4);
    const main = weights.map((w) => Math.round(qTotal * w));
    const secondary = main.map((v) => Math.round(v * 0.7));
    const yMax = Math.max(10, Math.ceil(Math.max(...main) * 1.35));
    return {
      total: formatNumber(qTotal),
      growth: '+29.6%',
      yLabels: [formatNumber(yMax), formatNumber(yMax / 2), '0'],
      xLabels: getLastQuarterMonths(),
      main,
      secondary,
      yMax,
    };
  }

  // Default: weekly
  const weeklyTotal = weeklyArr.reduce((s, v) => s + v, 0);
  const secondary = weeklyArr.map((v) => Math.round(v * 0.66));
  const yMax = Math.max(10, Math.ceil(Math.max(...weeklyArr) * 1.35));
  return {
    total: formatNumber(weeklyTotal),
    growth: account.growth || '+18.5%',
    yLabels: [formatNumber(yMax), formatNumber(yMax / 2), '0'],
    xLabels: getLast7Days(),
    main: weeklyArr,
    secondary,
    yMax,
  };
}

export function initInstagramDashboard() {
  const card = document.getElementById('ig-card');
  if (!card) return;

  const svg = document.getElementById('ig-svg');
  const chartWrap = document.getElementById('ig-chart-wrap');
  const pathAreaMain = document.getElementById('ig-area-main');
  const pathLineMain = document.getElementById('ig-line-main');
  const pathAreaBg = document.getElementById('ig-area-bg');
  const pathLineBg = document.getElementById('ig-line-bg');

  const guideLine = document.getElementById('ig-guide-line');
  const guidePoint = document.getElementById('ig-guide-point');
  const guidePulse = document.getElementById('ig-guide-pulse');
  const tooltip = document.getElementById('ig-tooltip');
  const tooltipText = document.getElementById('ig-tooltip-text');

  const statTotal = document.getElementById('ig-stat-total');
  const statGrowth = document.getElementById('ig-stat-growth');
  const yLabelsGroup = document.getElementById('ig-y-labels');
  const xLabelsContainer = document.getElementById('ig-x-labels');
  const accountTabsWrap = document.getElementById('ig-account-tabs');
  const accountLink = document.getElementById('ig-account-link');
  const filterBtns = card.querySelectorAll('.ig-card__filter-btn');

  const PLOT_X_START = 52;
  const PLOT_X_END = 485;
  const PLOT_Y_TOP = 20;
  const PLOT_Y_BOTTOM = 135;

  let currentAccount = 'all';
  let currentFilter = 'weekly';
  let activePoints = [];
  let currentDataset = null;

  // Render account switcher buttons dynamically from content.js
  if (accountTabsWrap) {
    const allBtn = `<button type="button" class="ig-card__account-btn is-active" data-account="all">All Accounts</button>`;
    const acctBtns = instagramAccounts
      .map(
        (acc) =>
          `<button type="button" class="ig-card__account-btn" data-account="${acc.id}">${acc.handle}</button>`
      )
      .join('');
    accountTabsWrap.innerHTML = allBtn + acctBtns;

    accountTabsWrap.querySelectorAll('.ig-card__account-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const acctId = btn.dataset.account;
        if (!acctId || acctId === currentAccount) return;
        currentAccount = acctId;
        accountTabsWrap
          .querySelectorAll('.ig-card__account-btn')
          .forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
      });
    });
  }

  function toCoordinates(values, yMax) {
    const count = values.length;
    const xStep = (PLOT_X_END - PLOT_X_START) / Math.max(1, count - 1);
    return values.map((val, idx) => {
      const x = PLOT_X_START + idx * xStep;
      const normalizedY = yMax > 0 ? Math.max(0, Math.min(1, val / yMax)) : 0.5;
      const y = PLOT_Y_BOTTOM - normalizedY * (PLOT_Y_BOTTOM - PLOT_Y_TOP);
      return { x, y, val };
    });
  }

  function buildSplinePath(points) {
    if (points.length === 0) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

    let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i === 0 ? 0 : i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2] || p2;

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return path;
  }

  function buildAreaPath(points) {
    const linePath = buildSplinePath(points);
    if (!linePath) return '';
    const last = points[points.length - 1];
    const first = points[0];
    return `${linePath} L ${last.x.toFixed(1)} ${PLOT_Y_BOTTOM} L ${first.x.toFixed(1)} ${PLOT_Y_BOTTOM} Z`;
  }

  function hideGuide() {
    if (guideLine) guideLine.setAttribute('opacity', '0');
    if (guidePoint) guidePoint.setAttribute('opacity', '0');
    if (guidePulse) guidePulse.setAttribute('opacity', '0');
    if (tooltip) tooltip.classList.remove('is-active');
  }

  function render() {
    const acct = getAccountData(currentAccount);
    currentDataset = buildTimeframeDataset(acct, currentFilter);

    if (statTotal) statTotal.textContent = currentDataset.total;
    if (statGrowth) statGrowth.textContent = currentDataset.growth;

    if (accountLink) {
      if (currentAccount === 'all') {
        accountLink.style.display = 'none';
      } else {
        accountLink.style.display = 'inline';
        accountLink.href = acct.url || 'https://instagram.com/';
        accountLink.textContent = `${acct.handle} ↗`;
      }
    }

    if (yLabelsGroup) {
      const texts = yLabelsGroup.querySelectorAll('text');
      if (texts.length >= 3) {
        texts[0].textContent = currentDataset.yLabels[0];
        texts[1].textContent = currentDataset.yLabels[1];
        texts[2].textContent = currentDataset.yLabels[2];
      }
    }

    if (xLabelsContainer) {
      xLabelsContainer.innerHTML = currentDataset.xLabels
        .map((label) => `<span>${label}</span>`)
        .join('');
    }

    activePoints = toCoordinates(currentDataset.main, currentDataset.yMax);
    const bgPoints = toCoordinates(currentDataset.secondary, currentDataset.yMax);

    if (pathLineMain) pathLineMain.setAttribute('d', buildSplinePath(activePoints));
    if (pathAreaMain) pathAreaMain.setAttribute('d', buildAreaPath(activePoints));
    if (pathLineBg) pathLineBg.setAttribute('d', buildSplinePath(bgPoints));
    if (pathAreaBg) pathAreaBg.setAttribute('d', buildAreaPath(bgPoints));

    hideGuide();
  }

  function showGuideAtPoint(pt, label) {
    if (!guideLine || !guidePoint || !tooltip) return;

    guideLine.setAttribute('x1', pt.x);
    guideLine.setAttribute('x2', pt.x);
    guideLine.setAttribute('opacity', '1');

    guidePoint.setAttribute('cx', pt.x);
    guidePoint.setAttribute('cy', pt.y);
    guidePoint.setAttribute('opacity', '1');

    if (guidePulse) {
      guidePulse.setAttribute('cx', pt.x);
      guidePulse.setAttribute('cy', pt.y);
      guidePulse.setAttribute('opacity', '1');
    }

    const svgRect = svg.getBoundingClientRect();
    const wrapRect = chartWrap.getBoundingClientRect();
    const scaleX = svgRect.width / 500;
    const scaleY = svgRect.height / 160;

    tooltip.style.left = `${pt.x * scaleX + (svgRect.left - wrapRect.left)}px`;
    tooltip.style.top = `${pt.y * scaleY + (svgRect.top - wrapRect.top)}px`;
    tooltipText.innerHTML = `${label ? label + ' · ' : ''}<strong>${formatNumber(pt.val)}</strong> views`;
    tooltip.classList.add('is-active');
  }

  function handlePointer(clientX) {
    if (!activePoints.length || !currentDataset) return;
    const rect = svg.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * 500;

    let closest = activePoints[0];
    let minDiff = Math.abs(svgX - closest.x);
    let closestIndex = 0;

    for (let i = 1; i < activePoints.length; i++) {
      const diff = Math.abs(svgX - activePoints[i].x);
      if (diff < minDiff) {
        minDiff = diff;
        closest = activePoints[i];
        closestIndex = i;
      }
    }

    showGuideAtPoint(closest, currentDataset.xLabels[closestIndex] || '');
  }

  chartWrap.addEventListener('mousemove', (e) => handlePointer(e.clientX));
  chartWrap.addEventListener('mouseleave', hideGuide);
  chartWrap.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches && e.touches[0]) handlePointer(e.touches[0].clientX);
    },
    { passive: true }
  );
  chartWrap.addEventListener('touchend', hideGuide);

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterKey = btn.dataset.filter;
      if (!filterKey || filterKey === currentFilter) return;
      currentFilter = filterKey;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      render();
    });
  });

  render();
}
