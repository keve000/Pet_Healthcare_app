(function () {
  'use strict';

  const STORAGE_KEY = 'freddie_health_log_v1';
  const WEEKDAYS_JA = ['日', '月', '火', '水', '木', '金', '土'];

  const CATEGORIES = {
    twitch: {
      id: 'twitch',
      label: 'ピクつき',
      sublabel: '顔や体の小さな震え',
      shortLabel: 'ピクつき',
      group: 'symptom',
      color: 'var(--c-twitch)',
      hex: '#C95353',
      bg: 'var(--c-twitch-bg)',
      border: 'var(--c-twitch-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
    },
    pacing: {
      id: 'pacing',
      label: 'グルグル回る / 徘徊',
      sublabel: '旋回・歩き回り',
      shortLabel: 'グルグル/徘徊',
      group: 'symptom',
      color: 'var(--c-pacing)',
      hex: '#C97A2E',
      bg: 'var(--c-pacing-bg)',
      border: 'var(--c-pacing-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>'
    },
    stumble: {
      id: 'stumble',
      label: 'ふらつき / 転倒',
      sublabel: '足元がふらつく・倒れる',
      shortLabel: 'ふらつき/転倒',
      group: 'symptom',
      color: 'var(--c-stumble)',
      hex: '#9F5282',
      bg: 'var(--c-stumble-bg)',
      border: 'var(--c-stumble-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
    },
    water: {
      id: 'water',
      label: 'お水を飲んだ',
      sublabel: '水分補給',
      shortLabel: 'お水',
      group: 'care',
      color: 'var(--c-water)',
      hex: '#3B81AE',
      bg: 'var(--c-water-bg)',
      border: 'var(--c-water-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>'
    },
    pee: {
      id: 'pee',
      label: 'おしっこ',
      sublabel: '排尿の記録',
      shortLabel: 'おしっこ',
      group: 'care',
      color: 'var(--c-pee)',
      hex: '#B68F26',
      bg: 'var(--c-pee-bg)',
      border: 'var(--c-pee-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="6"/><path d="M12 4v3"/><path d="M8 6l1.5 2"/><path d="M16 6l-1.5 2"/></svg>'
    },
    poop: {
      id: 'poop',
      label: 'うんち',
      sublabel: '排便の記録',
      shortLabel: 'うんち',
      group: 'care',
      color: 'var(--c-poop)',
      hex: '#8A6446',
      bg: 'var(--c-poop-bg)',
      border: 'var(--c-poop-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 19h12a3 3 0 0 0 0-6h-1a2.5 2.5 0 0 0 0-5h-1.5A3.5 3.5 0 0 0 12 4a3.5 3.5 0 0 0-3.5 4H7a2.5 2.5 0 0 0 0 5H6a3 3 0 0 0 0 6z"/></svg>'
    },
    calm: {
      id: 'calm',
      label: '穏やか・ぐっすり寝ていた',
      sublabel: '落ち着いて過ごせた',
      shortLabel: '穏やか・睡眠',
      group: 'care',
      color: 'var(--c-calm)',
      hex: '#49876A',
      bg: 'var(--c-calm-bg)',
      border: 'var(--c-calm-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    },
    med_morning: {
      id: 'med_morning',
      label: '朝の薬を飲んだ',
      sublabel: '朝のお薬',
      shortLabel: '朝の薬',
      pinLabel: '朝薬',
      group: 'med',
      color: 'var(--c-med-morning)',
      hex: '#D9732B',
      bg: 'var(--c-med-morning-bg)',
      border: 'var(--c-med-morning-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>'
    },
    med_noon: {
      id: 'med_noon',
      label: '昼の薬を飲んだ',
      sublabel: '昼のお薬',
      shortLabel: '昼の薬',
      pinLabel: '昼薬',
      group: 'med',
      color: 'var(--c-med-noon)',
      hex: '#2B8A82',
      bg: 'var(--c-med-noon-bg)',
      border: 'var(--c-med-noon-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
    },
    med_evening: {
      id: 'med_evening',
      label: '夜の薬を飲んだ',
      sublabel: '夜のお薬',
      shortLabel: '夜の薬',
      pinLabel: '夜薬',
      group: 'med',
      color: 'var(--c-med-evening)',
      hex: '#4B62A6',
      bg: 'var(--c-med-evening-bg)',
      border: 'var(--c-med-evening-border)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4"/><path d="M21 5h-4"/></svg>'
    }
  };

  const SYMPTOM_IDS = ['twitch', 'pacing', 'stumble'];
  const CARE_IDS = ['water', 'pee', 'poop', 'calm'];
  const MED_IDS = ['med_morning', 'med_noon', 'med_evening'];
  const ALL_TYPE_IDS = [...SYMPTOM_IDS, ...CARE_IDS, ...MED_IDS];

  const MEAL_OPTIONS = [
    {
      id: 'ate',
      label: '食べた',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>'
    },
    {
      id: 'little',
      label: '少し食べた',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>'
    },
    {
      id: 'none',
      label: '食べない',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>'
    }
  ];

  // ---------- App State ----------
  let store = loadStore();
  let state = {
    currentDate: formatDateKey(new Date()),
    activeTab: 'daily',
    logFilter: 'all',
    sortOrder: 'asc', // 'asc' (古い順) | 'desc' (新しい順)
    historyRange: '7',
    reportRange: '7',
    selectedTimelineEventId: null
  };
  let memoSaveTimer = null;
  let toastTimer = null;

  // ---------- Date & Time Helpers (Local Timezone Safe) ----------
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatDateKey(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function shiftDateKey(key, deltaDays) {
    const d = parseDateKey(key);
    d.setDate(d.getDate() + deltaDays);
    return formatDateKey(d);
  }

  function formatDateJapanese(key, includeYear = true) {
    const d = parseDateKey(key);
    const wd = WEEKDAYS_JA[d.getDay()];
    if (includeYear) {
      return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 (${wd})`;
    }
    return `${d.getMonth() + 1}/${d.getDate()} (${wd})`;
  }

  function getCurrentTimeHHMM() {
    const now = new Date();
    return `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
  }

  function timeToMinutes(hhmm) {
    if (!hhmm || typeof hhmm !== 'string') return 0;
    const parts = hhmm.split(':');
    const h = Number(parts[0]) || 0;
    const m = Number(parts[1]) || 0;
    return Math.max(0, Math.min(1439, h * 60 + m));
  }

  function formatDurationJa(diffMinutes) {
    if (diffMinutes < 0) return '';
    const hours = Math.floor(diffMinutes / 60);
    const mins = diffMinutes % 60;
    if (hours === 0) return `${mins}分`;
    if (mins === 0) return `${hours}時間`;
    return `${hours}時間${mins}分`;
  }

  function formatDurationCompact(diffMinutes) {
    if (diffMinutes < 0) return '';
    const hours = Math.floor(diffMinutes / 60);
    const mins = diffMinutes % 60;
    if (hours === 0) return `+${mins}分`;
    if (mins === 0) return `+${hours}時間`;
    return `+${hours}時間${mins}分`;
  }

  function generateId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      try {
        return 'evt_' + crypto.randomUUID();
      } catch (_) {
        // fallback below
      }
    }
    return 'evt_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ---------- Storage Layer ----------
  function createEmptyStore() {
    return {
      version: 1,
      petName: 'フレディ',
      updatedAt: Date.now(),
      days: {}
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyStore();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || typeof parsed.days !== 'object') {
        return createEmptyStore();
      }
      return {
        version: 1,
        petName: parsed.petName || 'フレディ',
        updatedAt: parsed.updatedAt || Date.now(),
        days: parsed.days || {}
      };
    } catch (err) {
      console.error('Failed to read localStorage:', err);
      return createEmptyStore();
    }
  }

  function saveStore(statusText) {
    store.updatedAt = Date.now();
    // Clean up completely empty day entries so storage stays tidy
    Object.keys(store.days).forEach((dk) => {
      const day = store.days[dk];
      const hasEvents = Array.isArray(day.events) && day.events.length > 0;
      const hasMeal = Boolean(day.meal);
      const hasMemo = Boolean(day.memo && day.memo.trim().length > 0);
      if (!hasEvents && !hasMeal && !hasMemo) {
        delete store.days[dk];
      }
    });

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      flashSaveBadge(statusText || 'ローカル保存済み');
    } catch (err) {
      console.error('Failed to write localStorage:', err);
      flashSaveBadge('保存エラー（容量を確認）', true);
    }
  }

  function flashSaveBadge(label, isWarning = false) {
    const badge = document.getElementById('save-status');
    const textEl = document.getElementById('save-status-text');
    if (!badge || !textEl) return;
    textEl.textContent = label;
    badge.classList.toggle('saving', isWarning);
  }

  function getDayData(dateKey, createIfMissing = false) {
    if (!store.days[dateKey]) {
      const empty = { events: [], meal: '', memo: '' };
      if (createIfMissing) {
        store.days[dateKey] = empty;
      }
      return empty;
    }
    if (!Array.isArray(store.days[dateKey].events)) {
      store.days[dateKey].events = [];
    }
    return store.days[dateKey];
  }

  function sortEventsChrono(events) {
    return [...events].sort((a, b) => {
      const diff = timeToMinutes(a.time) - timeToMinutes(b.time);
      if (diff !== 0) return diff;
      return (a.createdAt || 0) - (b.createdAt || 0);
    });
  }

  // ---------- Medication Correlation Logic ----------
  /**
   * Finds the most recent medicine event (med_morning or med_evening)
   * on the same day or previous day strictly at or before the target event time,
   * within 24 hours.
   */
  function findPreviousMedicine(dateKey, eventMinutes) {
    const candidates = [];

    const todayEvents = getDayData(dateKey).events || [];
    todayEvents.forEach((ev) => {
      if (MED_IDS.includes(ev.type)) {
        const m = timeToMinutes(ev.time);
        if (m <= eventMinutes) {
          candidates.push({
            event: ev,
            fromPrevDay: false,
            diffMinutes: eventMinutes - m
          });
        }
      }
    });

    const prevKey = shiftDateKey(dateKey, -1);
    const prevEvents = getDayData(prevKey).events || [];
    prevEvents.forEach((ev) => {
      if (MED_IDS.includes(ev.type)) {
        const m = timeToMinutes(ev.time);
        const diff = (1440 - m) + eventMinutes;
        if (diff >= 0 && diff <= 1440) {
          candidates.push({
            event: ev,
            fromPrevDay: true,
            diffMinutes: diff
          });
        }
      }
    });

    if (candidates.length === 0) return null;
    candidates.sort((a, b) => a.diffMinutes - b.diffMinutes);
    return candidates[0];
  }

  function formatPrevMedBadge(medMatch) {
    if (!medMatch) return '';
    const cat = CATEGORIES[medMatch.event.type];
    const prefix = medMatch.fromPrevDay ? `前日${cat.pinLabel}` : cat.pinLabel;
    return `${prefix} ${formatDurationCompact(medMatch.diffMinutes)}`;
  }

  // ---------- Mutations ----------
  function addEvent(dateKey, type, time, note = '') {
    const day = getDayData(dateKey, true);
    const ev = {
      id: generateId(),
      type,
      time: time || getCurrentTimeHHMM(),
      createdAt: Date.now(),
      note: (note || '').trim()
    };
    day.events.push(ev);
    saveStore('保存しました');
    return ev;
  }

  function updateEvent(dateKey, eventId, updates) {
    const day = getDayData(dateKey, false);
    const idx = day.events.findIndex((e) => e.id === eventId);
    if (idx === -1) return false;
    day.events[idx] = {
      ...day.events[idx],
      type: updates.type || day.events[idx].type,
      time: updates.time || day.events[idx].time,
      note: typeof updates.note === 'string' ? updates.note.trim() : day.events[idx].note
    };
    saveStore('更新を保存しました');
    return true;
  }

  function deleteEvent(dateKey, eventId) {
    const day = getDayData(dateKey, false);
    const idx = day.events.findIndex((e) => e.id === eventId);
    if (idx === -1) return null;
    const [removed] = day.events.splice(idx, 1);
    if (state.selectedTimelineEventId === eventId) {
      state.selectedTimelineEventId = null;
    }
    saveStore('削除を保存しました');
    return removed;
  }

  function setMeal(dateKey, mealId) {
    const day = getDayData(dateKey, true);
    day.meal = day.meal === mealId ? '' : mealId;
    saveStore('ごはんを保存しました');
  }

  function setMemo(dateKey, text) {
    const day = getDayData(dateKey, true);
    day.memo = text;
    saveStore('メモを保存しました');
  }

  // ---------- Toast ----------
  function showToast(message, options = {}) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    container.innerHTML = '';

    const toast = document.createElement('div');
    toast.className = 'toast';

    const msgSpan = document.createElement('span');
    msgSpan.textContent = message;
    toast.appendChild(msgSpan);

    if (options.onEdit || options.onUndo) {
      const actions = document.createElement('div');
      actions.className = 'toast-actions';

      if (options.onEdit) {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'toast-btn';
        editBtn.textContent = '時刻・メモ';
        editBtn.addEventListener('click', () => {
          container.innerHTML = '';
          options.onEdit();
        });
        actions.appendChild(editBtn);
      }

      if (options.onUndo) {
        const undoBtn = document.createElement('button');
        undoBtn.type = 'button';
        undoBtn.className = 'toast-btn undo';
        undoBtn.textContent = '取り消す';
        undoBtn.addEventListener('click', () => {
          container.innerHTML = '';
          options.onUndo();
        });
        actions.appendChild(undoBtn);
      }

      toast.appendChild(actions);
    }

    container.appendChild(toast);
    toastTimer = setTimeout(() => {
      container.innerHTML = '';
      toastTimer = null;
    }, options.duration || 5500);
  }

  // ---------- Rendering: Header & Navigation ----------
  function renderHeader() {
    const todayKey = formatDateKey(new Date());
    const isToday = state.currentDate === todayKey;

    document.getElementById('date-display-text').textContent = formatDateJapanese(state.currentDate, true);
    document.getElementById('date-picker-input').value = state.currentDate;
    document.getElementById('today-badge').classList.toggle('hidden', !isToday);
    document.getElementById('btn-go-today').classList.toggle('hidden', isToday);

    const banner = document.getElementById('past-date-banner');
    if (!isToday && state.activeTab === 'daily') {
      const label = state.currentDate > todayKey ? '未来の日付' : '過去の日付';
      document.getElementById('past-date-banner-text').textContent =
        `${label}（${formatDateJapanese(state.currentDate, true)}）を表示・編集中です`;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.getElementById('tab-daily').classList.toggle('hidden', state.activeTab !== 'daily');
    document.getElementById('tab-history').classList.toggle('hidden', state.activeTab !== 'history');
    document.getElementById('tab-report').classList.toggle('hidden', state.activeTab !== 'report');
  }

  // ---------- Rendering: ① One-Tap Buttons ----------
  function renderOneTapButtons(justTappedType = null) {
    const day = getDayData(state.currentDate);
    const events = sortEventsChrono(day.events);

    const renderGroup = (containerId, ids) => {
      const container = document.getElementById(containerId);
      container.innerHTML = '';

      ids.forEach((typeId) => {
        const cat = CATEGORIES[typeId];
        const matching = events.filter((e) => e.type === typeId);
        const count = matching.length;
        const lastEv = count > 0 ? matching[matching.length - 1] : null;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tap-card' + (justTappedType === typeId ? ' just-tapped' : '');
        btn.style.setProperty('--cat-color', cat.color);
        btn.style.setProperty('--cat-bg', cat.bg);
        btn.style.setProperty('--cat-border', cat.border);
        btn.setAttribute('aria-label', `${cat.label}を記録（本日${count}回）`);

        btn.innerHTML = `
          <div class="tap-card-top">
            <span class="tap-icon">${cat.icon}</span>
            <span class="tap-count-badge ${count > 0 ? 'has-count' : ''}">
              <span class="tap-count-num">${count}</span><span>回</span>
            </span>
          </div>
          <div class="tap-card-body">
            <span class="tap-title">${escapeHtml(cat.label)}</span>
            <span class="tap-sub">${escapeHtml(cat.sublabel)}</span>
          </div>
          <div class="tap-card-foot">
            <span class="tap-last-time ${lastEv ? '' : 'empty'}">${lastEv ? `最終 ${lastEv.time}` : 'まだ記録なし'}</span>
            <span class="tap-plus-hint">+1 記録</span>
          </div>
        `;

        btn.addEventListener('click', () => {
          const nowTime = getCurrentTimeHHMM();
          const created = addEvent(state.currentDate, typeId, nowTime);
          const newCount = getDayData(state.currentDate).events.filter((e) => e.type === typeId).length;
          renderDailyView(typeId);
          showToast(`${cat.label} を ${created.time} に記録（${newCount}回目）`, {
            onEdit: () => openEventModal(created),
            onUndo: () => {
              deleteEvent(state.currentDate, created.id);
              renderDailyView();
              showToast(`${cat.label}（${created.time}）を取り消しました`, { duration: 2800 });
            }
          });
        });

        container.appendChild(btn);
      });
    };

    renderGroup('symptom-buttons-grid', SYMPTOM_IDS);
    renderGroup('care-buttons-grid', CARE_IDS);
  }

  // ---------- Rendering: ② Medicine Section ----------
  function renderMedicineButtons() {
    const container = document.getElementById('med-buttons-grid');
    container.innerHTML = '';

    const day = getDayData(state.currentDate);
    const events = sortEventsChrono(day.events);
    const todayKey = formatDateKey(new Date());
    const isToday = state.currentDate === todayKey;
    const nowMins = timeToMinutes(getCurrentTimeHHMM());

    MED_IDS.forEach((medType) => {
      const cat = CATEGORIES[medType];
      const meds = events.filter((e) => e.type === medType);
      const latestMed = meds.length > 0 ? meds[meds.length - 1] : null;

      const card = document.createElement('div');
      card.className = 'med-card' + (latestMed ? ' recorded' : '');
      card.style.setProperty('--med-color', cat.color);
      card.style.setProperty('--med-bg', cat.bg);
      card.style.setProperty('--med-border', cat.border);

      let elapsedHtml = '';
      if (latestMed && isToday) {
        const diff = nowMins - timeToMinutes(latestMed.time);
        if (diff >= 0) {
          elapsedHtml = `<span class="med-elapsed">服用から ${formatDurationJa(diff)}経過</span>`;
        } else {
          elapsedHtml = `<span class="med-elapsed">予定時刻 ${latestMed.time}</span>`;
        }
      } else if (latestMed) {
        elapsedHtml = `<span class="med-elapsed">服用時刻を記録済み</span>`;
      }

      if (!latestMed) {
        card.innerHTML = `
          <div class="med-card-header">
            <div class="med-title-wrap">
              <span class="med-icon">${cat.icon}</span>
              <div>
                <div class="med-name">${escapeHtml(cat.label)}</div>
                <div class="med-status-text">まだ記録されていません</div>
              </div>
            </div>
          </div>
          <button type="button" class="med-tap-btn" data-med-action="record">
            <span>タップして今の時刻を記録</span>
          </button>
        `;

        card.querySelector('[data-med-action="record"]').addEventListener('click', () => {
          const created = addEvent(state.currentDate, medType, getCurrentTimeHHMM());
          renderDailyView();
          showToast(`${cat.label}（${created.time}）を記録しました`, {
            onEdit: () => openEventModal(created),
            onUndo: () => {
              deleteEvent(state.currentDate, created.id);
              renderDailyView();
              showToast(`${cat.shortLabel}の記録を取り消しました`, { duration: 2800 });
            }
          });
        });
      } else {
        const extraHtml = meds.length > 1
          ? `<div class="med-extra-list"><span>他の記録:</span>${meds.slice(0, -1).map((m) => `<span class="med-extra-chip">${m.time}</span>`).join('')}</div>`
          : '';
        const medNoteHtml = latestMed.note
          ? `<div class="med-status-text" style="margin-top:-4px;">メモ：${escapeHtml(latestMed.note)}</div>`
          : '';

        card.innerHTML = `
          <div class="med-card-header">
            <div class="med-title-wrap">
              <span class="med-icon">${cat.icon}</span>
              <div>
                <div class="med-name">${escapeHtml(cat.label)}</div>
                <div class="med-status-text">服用済み</div>
              </div>
            </div>
          </div>
          <div class="med-recorded-info">
            <div class="med-time-display">
              <span class="med-time-main">${latestMed.time}</span>
              ${elapsedHtml}
            </div>
            <div class="med-inline-actions">
              <button type="button" class="btn-mini" data-med-action="edit">時刻変更</button>
              <button type="button" class="btn-mini" data-med-action="remove">取消</button>
            </div>
          </div>
          ${medNoteHtml}
          ${extraHtml}
        `;

        card.querySelector('[data-med-action="edit"]').addEventListener('click', () => {
          openEventModal(latestMed);
        });
        card.querySelector('[data-med-action="remove"]').addEventListener('click', () => {
          const removed = deleteEvent(state.currentDate, latestMed.id);
          renderDailyView();
          if (removed) {
            showToast(`${cat.shortLabel}（${removed.time}）を取り消しました`, {
              onUndo: () => {
                addEvent(state.currentDate, removed.type, removed.time, removed.note);
                renderDailyView();
              }
            });
          }
        });
      }

      container.appendChild(card);
    });
  }

  // ---------- Rendering: ③ Meal & Memo ----------
  function renderMealAndMemo() {
    const day = getDayData(state.currentDate);

    const mealWrap = document.getElementById('meal-selector');
    mealWrap.innerHTML = '';
    MEAL_OPTIONS.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'meal-btn' + (day.meal === opt.id ? ' selected' : '');
      btn.dataset.meal = opt.id;
      btn.setAttribute('aria-pressed', String(day.meal === opt.id));
      btn.innerHTML = `${opt.icon}<span>${opt.label}</span>`;
      btn.addEventListener('click', () => {
        setMeal(state.currentDate, opt.id);
        renderMealAndMemo();
      });
      mealWrap.appendChild(btn);
    });

    const memoEl = document.getElementById('daily-memo');
    if (document.activeElement !== memoEl) {
      memoEl.value = day.memo || '';
    }
    document.getElementById('memo-char-count').textContent = `${(memoEl.value || '').length}文字`;
  }

  // ---------- Rendering: 24h Timeline & Correlation ----------
  function renderDailyTimeline() {
    const viz = document.getElementById('daily-timeline-viz');
    const detailBox = document.getElementById('timeline-detail-box');
    const corrBox = document.getElementById('med-correlation-summary');

    const day = getDayData(state.currentDate);
    const events = sortEventsChrono(day.events);
    const isToday = state.currentDate === formatDateKey(new Date());
    const nowPct = (timeToMinutes(getCurrentTimeHHMM()) / 1440) * 100;

    let gridLinesHtml = '';
    [0, 3, 6, 9, 12, 15, 18, 21, 24].forEach((h) => {
      const pct = (h / 24) * 100;
      if (h > 0 && h < 24) {
        gridLinesHtml += `<span class="timeline-gridline" style="left:${pct}%"></span>`;
      }
      const cls = h === 0 ? 'start' : h === 24 ? 'end' : '';
      gridLinesHtml += `<span class="timeline-hour-label ${cls}" style="left:${pct}%">${h}</span>`;
    });

    // Build tracks: meds as vertical pins, symptoms on upper track (y=22px), care on lower track (y=56px)
    let pinsHtml = '';
    let dotsHtml = '';

    // Slight vertical jitter if two dots are very close in time on the same row
    const placedUpper = [];
    const placedLower = [];

    events.forEach((ev) => {
      const cat = CATEGORIES[ev.type];
      if (!cat) return;
      const mins = timeToMinutes(ev.time);
      const pct = (mins / 1440) * 100;

      if (cat.group === 'med') {
        pinsHtml += `
          <button type="button"
            class="timeline-med-pin"
            style="left:${pct}%; --pin-color:${cat.hex};"
            data-short="${cat.pinLabel}"
            data-event-id="${ev.id}"
            title="${cat.label} ${ev.time}"
            aria-label="${cat.label} ${ev.time}">
          </button>
        `;
      } else {
        const isSymptom = cat.group === 'symptom';
        const bucket = isSymptom ? placedUpper : placedLower;
        const nearbyCount = bucket.filter((m) => Math.abs(m - mins) < 28).length;
        bucket.push(mins);
        const offsets = [0, -7, 7, -12, 12];
        const dy = offsets[nearbyCount % offsets.length];
        const baseY = isSymptom ? 22 : 56;
        const activeClass = state.selectedTimelineEventId === ev.id ? ' active' : '';
        const medMatch = isSymptom ? findPreviousMedicine(state.currentDate, mins) : null;
        const tooltipText = `${ev.time} ${cat.label}${medMatch ? `（${formatPrevMedBadge(medMatch)}）` : ''}`;
        dotsHtml += `
          <button type="button"
            class="timeline-dot-btn${activeClass}"
            style="left:${pct}%; top:${baseY + dy}px; --dot-color:${cat.hex};"
            data-event-id="${ev.id}"
            title="${escapeHtml(tooltipText)}"
            aria-label="${escapeHtml(tooltipText)}">
          </button>
        `;
      }
    });

    const nowLineHtml = isToday
      ? `<span class="timeline-now-line" style="left:${nowPct}%" title="現在時刻"></span>`
      : '';

    viz.innerHTML = `
      <div class="timeline-track-wrap">
        <span class="timeline-band-night" style="left:0%; width:25%;"></span>
        <span class="timeline-band-night" style="left:83.333%; width:16.667%;"></span>
        <span class="timeline-row-tag top">症状</span>
        <span class="timeline-row-tag bottom">ケア</span>
        <span class="timeline-row-divider"></span>
        ${nowLineHtml}
        ${pinsHtml}
        ${dotsHtml}
        <div class="timeline-axis">${gridLinesHtml}</div>
      </div>
    `;

    // Bind timeline dot/pin clicks
    viz.querySelectorAll('[data-event-id]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.eventId;
        state.selectedTimelineEventId = state.selectedTimelineEventId === id ? null : id;
        renderDailyTimeline();
      });
    });

    // Selected event detail callout
    const selectedEv = state.selectedTimelineEventId
      ? events.find((e) => e.id === state.selectedTimelineEventId)
      : null;

    if (selectedEv) {
      const cat = CATEGORIES[selectedEv.type];
      const medMatch = cat.group === 'symptom'
        ? findPreviousMedicine(state.currentDate, timeToMinutes(selectedEv.time))
        : null;
      const deltaText = medMatch ? `（${formatPrevMedBadge(medMatch)}）` : '';
      const noteText = selectedEv.note ? ` / メモ: ${selectedEv.note}` : '';
      detailBox.classList.remove('hidden');
      detailBox.innerHTML = `
        <div>
          <strong>${selectedEv.time}</strong> ${escapeHtml(cat.label)}
          <span style="color:var(--text-secondary)">${escapeHtml(deltaText + noteText)}</span>
        </div>
        <button type="button" class="btn-mini" id="btn-edit-selected-tl">編集</button>
      `;
      document.getElementById('btn-edit-selected-tl').addEventListener('click', () => {
        openEventModal(selectedEv);
      });
    } else {
      detailBox.classList.add('hidden');
      detailBox.innerHTML = '';
    }

    // Medication & Twitching Correlation Summary
    renderCorrelationSummary(corrBox, events);
  }

  function renderCorrelationSummary(corrBox, events) {
    const meds = events.filter((e) => MED_IDS.includes(e.type));
    const twitches = events.filter((e) => e.type === 'twitch');

    if (meds.length === 0 && twitches.length === 0) {
      corrBox.innerHTML = `
        <div class="correlation-title">お薬とピクつきの関係メモ</div>
        <div class="correlation-empty">お薬やピクつきを記録すると、服用から何時間後にピクつきが出たかを自動でまとめます。</div>
      `;
      return;
    }

    const lines = [];

    // Group today's twitches by their nearest preceding medicine
    if (meds.length > 0) {
      meds.forEach((med, idx) => {
        const medCat = CATEGORIES[med.type];
        const medMins = timeToMinutes(med.time);
        const nextMedMins = idx + 1 < meds.length ? timeToMinutes(meds[idx + 1].time) : 1441;
        const followingTwitches = twitches.filter((t) => {
          const tm = timeToMinutes(t.time);
          return tm >= medMins && tm < nextMedMins;
        });

        const badgeCls = med.type.replace('_', '-');
        if (followingTwitches.length === 0) {
          lines.push(`
            <div class="correlation-row">
              <span class="correlation-badge ${badgeCls}">${medCat.shortLabel} ${med.time}</span>
              <span>のあと：ピクつき <strong>0回</strong></span>
            </div>
          `);
        } else {
          const deltaBadges = followingTwitches
            .map((t) => `<span class="correlation-badge twitch">${t.time} (${formatDurationCompact(timeToMinutes(t.time) - medMins)})</span>`)
            .join(' ');
          lines.push(`
            <div class="correlation-row">
              <span class="correlation-badge ${badgeCls}">${medCat.shortLabel} ${med.time}</span>
              <span>のあと ピクつき <strong>${followingTwitches.length}回</strong>：</span>
              ${deltaBadges}
            </div>
          `);
        }
      });

      // Check twitches that happened BEFORE the first medicine today
      const firstMedMins = timeToMinutes(meds[0].time);
      const beforeTwitches = twitches.filter((t) => timeToMinutes(t.time) < firstMedMins);
      if (beforeTwitches.length > 0) {
        const items = beforeTwitches.map((t) => {
          const prev = findPreviousMedicine(state.currentDate, timeToMinutes(t.time));
          const extra = prev ? ` / ${formatPrevMedBadge(prev)}` : '';
          return `<span class="correlation-badge twitch">${t.time}${extra}</span>`;
        }).join(' ');
        lines.unshift(`
          <div class="correlation-row">
            <span>お薬前 ピクつき <strong>${beforeTwitches.length}回</strong>：</span>
            ${items}
          </div>
        `);
      }
    } else if (twitches.length > 0) {
      const items = twitches.map((t) => {
        const prev = findPreviousMedicine(state.currentDate, timeToMinutes(t.time));
        const extra = prev ? ` (${formatPrevMedBadge(prev)})` : '';
        return `<span class="correlation-badge twitch">${t.time}${extra}</span>`;
      }).join(' ');
      lines.push(`
        <div class="correlation-row">
          <span>本日のピクつき <strong>${twitches.length}回</strong>（お薬未記録）：</span>
          ${items}
        </div>
      `);
    }

    corrBox.innerHTML = `
      <div class="correlation-title">お薬とピクつきの時間関係</div>
      ${lines.join('')}
    `;
  }

  // ---------- Rendering: Chronological Log List ----------
  function renderDailyLogList() {
    const listEl = document.getElementById('daily-log-list');
    const countBadge = document.getElementById('log-count-badge');
    const sortLabel = document.getElementById('sort-order-label');

    const day = getDayData(state.currentDate);
    let events = sortEventsChrono(day.events);
    countBadge.textContent = `${events.length}件`;
    sortLabel.textContent = state.sortOrder === 'asc' ? '古い順 ↑' : '新しい順 ↓';

    if (state.logFilter === 'med_symptom') {
      events = events.filter((e) => {
        const g = CATEGORIES[e.type]?.group;
        return g === 'med' || g === 'symptom';
      });
    } else if (state.logFilter === 'care') {
      events = events.filter((e) => CATEGORIES[e.type]?.group === 'care');
    }

    if (state.sortOrder === 'desc') {
      events = [...events].reverse();
    }

    document.querySelectorAll('#log-filter-bar .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === state.logFilter);
    });

    if (events.length === 0) {
      listEl.innerHTML = `<div class="empty-state">この条件の記録はまだありません。<br>左のボタンをタップすると時刻つきで記録されます。</div>`;
      return;
    }

    listEl.innerHTML = '';
    events.forEach((ev) => {
      const cat = CATEGORIES[ev.type];
      if (!cat) return;
      const isMed = cat.group === 'med';
      const medMatch = cat.group === 'symptom'
        ? findPreviousMedicine(state.currentDate, timeToMinutes(ev.time))
        : null;
      const deltaBadge = medMatch
        ? `<span class="med-delta-tag">${escapeHtml(formatPrevMedBadge(medMatch))}</span>`
        : '';

      const row = document.createElement('div');
      row.className = 'log-item' + (isMed ? ' is-med' : '');
      row.style.setProperty('--item-color', cat.hex);
      row.style.setProperty('--item-bg', cat.bg);
      row.style.setProperty('--item-border', cat.border);

      row.innerHTML = `
        <span class="log-time">${ev.time}</span>
        <span class="log-dot-bar" aria-hidden="true"></span>
        <div class="log-body">
          <div class="log-name-row">
            <span class="log-name">${escapeHtml(cat.label)}</span>
            ${deltaBadge}
          </div>
          ${ev.note ? `<div class="log-note">${escapeHtml(ev.note)}</div>` : ''}
        </div>
        <div class="log-actions">
          <button type="button" class="log-icon-btn edit" title="時刻やメモを編集" aria-label="編集">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
          </button>
          <button type="button" class="log-icon-btn delete" title="この記録を削除" aria-label="削除">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      `;

      row.querySelector('.edit').addEventListener('click', () => openEventModal(ev));
      row.querySelector('.delete').addEventListener('click', () => {
        const removed = deleteEvent(state.currentDate, ev.id);
        renderDailyView();
        if (removed) {
          showToast(`${cat.shortLabel}（${removed.time}）を削除しました`, {
            onUndo: () => {
              addEvent(state.currentDate, removed.type, removed.time, removed.note);
              renderDailyView();
            }
          });
        }
      });

      listEl.appendChild(row);
    });
  }

  function renderDailyView(justTappedType = null) {
    renderHeader();
    renderOneTapButtons(justTappedType);
    renderMedicineButtons();
    renderMealAndMemo();
    renderDailyTimeline();
    renderDailyLogList();
  }

  // ---------- Rendering: TAB 2 History & Patterns ----------
  function getDateKeysForRange(rangeValue) {
    const allKeys = Object.keys(store.days).sort().reverse();
    if (rangeValue === 'all') return allKeys;
    if (rangeValue === 'today') return [state.currentDate];

    const daysNum = Number(rangeValue) || 7;
    const keys = [];
    const anchor = formatDateKey(new Date());
    for (let i = 0; i < daysNum; i++) {
      keys.push(shiftDateKey(anchor, -i));
    }
    return keys;
  }

  function renderHistoryView() {
    document.querySelectorAll('#history-range-selector .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.range === state.historyRange);
    });

    const dateKeys = getDateKeysForRange(state.historyRange);
    const recordedKeys = dateKeys.filter((k) => Boolean(store.days[k]));

    // 1. KPI Summary
    let totalTwitch = 0;
    let totalPacing = 0;
    let totalStumble = 0;
    let totalCalm = 0;
    let medDays = 0;

    // Buckets for elapsed time from previous medicine to twitching
    const buckets = [
      { label: '0〜2時間後', min: 0, max: 120, count: 0 },
      { label: '2〜4時間後', min: 120, max: 240, count: 0 },
      { label: '4〜6時間後', min: 240, max: 360, count: 0 },
      { label: '6〜8時間後', min: 360, max: 480, count: 0 },
      { label: '8〜12時間後', min: 480, max: 720, count: 0 },
      { label: '12時間〜・未記録', min: 720, max: Infinity, count: 0 }
    ];

    recordedKeys.forEach((dk) => {
      const evs = getDayData(dk).events || [];
      let hasMed = false;
      evs.forEach((ev) => {
        if (ev.type === 'twitch') {
          totalTwitch++;
          const prev = findPreviousMedicine(dk, timeToMinutes(ev.time));
          if (!prev) {
            buckets[5].count++;
          } else {
            const b = buckets.find((x) => prev.diffMinutes >= x.min && prev.diffMinutes < x.max) || buckets[5];
            b.count++;
          }
        } else if (ev.type === 'pacing') {
          totalPacing++;
        } else if (ev.type === 'stumble') {
          totalStumble++;
        } else if (ev.type === 'calm') {
          totalCalm++;
        } else if (MED_IDS.includes(ev.type)) {
          hasMed = true;
        }
      });
      if (hasMed) medDays++;
    });

    const avgTwitch = recordedKeys.length > 0 ? (totalTwitch / recordedKeys.length).toFixed(1) : '0.0';
    document.getElementById('history-stats-overview').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">記録のある日数</div>
        <div class="kpi-value">${recordedKeys.length}<span style="font-size:0.9rem;font-weight:600"> 日</span></div>
        <div class="kpi-sub">お薬記録 ${medDays}日</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">ピクつき合計</div>
        <div class="kpi-value" style="color:var(--c-twitch)">${totalTwitch}<span style="font-size:0.9rem;font-weight:600"> 回</span></div>
        <div class="kpi-sub">1日平均 ${avgTwitch}回</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">徘徊・ふらつき</div>
        <div class="kpi-value" style="color:var(--c-pacing)">${totalPacing + totalStumble}<span style="font-size:0.9rem;font-weight:600"> 回</span></div>
        <div class="kpi-sub">徘徊 ${totalPacing} / ふらつき ${totalStumble}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">穏やか・安眠</div>
        <div class="kpi-value" style="color:var(--c-calm)">${totalCalm}<span style="font-size:0.9rem;font-weight:600"> 回</span></div>
        <div class="kpi-sub">落ち着いて過ごせた記録</div>
      </div>
    `;

    // 2. Interval Chart
    const chartEl = document.getElementById('history-interval-chart');
    const maxBucket = Math.max(1, ...buckets.map((b) => b.count));
    if (totalTwitch === 0) {
      chartEl.innerHTML = `<div class="empty-state">この期間の「ピクつき」記録はありません。</div>`;
    } else {
      chartEl.innerHTML = buckets.map((b) => {
        const pct = (b.count / maxBucket) * 100;
        return `
          <div class="interval-row">
            <span class="interval-label">${b.label}</span>
            <div class="interval-bar-track">
              <div class="interval-bar-fill" style="width:${pct}%"></div>
            </div>
            <span class="interval-val">${b.count}回</span>
          </div>
        `;
      }).join('');
    }

    // 3. Multi-day 24h Timeline Comparison
    const multiEl = document.getElementById('history-multi-timeline');
    const timelineKeys = state.historyRange === 'all' ? recordedKeys.slice(0, 30) : dateKeys;
    if (timelineKeys.length === 0) {
      multiEl.innerHTML = `<div class="empty-state">まだ記録がありません。</div>`;
    } else {
      let html = `
        <div class="multi-tl-header">
          <span>日付</span>
          <div class="multi-tl-axis"><span>0時</span><span>6時</span><span>12時</span><span>18時</span><span>24時</span></div>
        </div>
      `;

      timelineKeys.forEach((dk) => {
        const evs = sortEventsChrono(getDayData(dk).events || []);
        const markers = evs.map((ev) => {
          const cat = CATEGORIES[ev.type];
          if (!cat) return '';
          const pct = (timeToMinutes(ev.time) / 1440) * 100;
          if (cat.group === 'med') {
            return `<span class="multi-tl-med" style="left:${pct}%; background:${cat.hex};" title="${cat.shortLabel} ${ev.time}"></span>`;
          }
          if (cat.group === 'symptom' || ev.type === 'calm') {
            return `<span class="multi-tl-dot" style="left:${pct}%; background:${cat.hex};" title="${ev.time} ${cat.label}"></span>`;
          }
          return '';
        }).join('');

        html += `
          <div class="multi-tl-row" data-jump-date="${dk}">
            <span class="multi-tl-date">${formatDateJapanese(dk, false)}</span>
            <div class="multi-tl-bar">${markers}</div>
          </div>
        `;
      });

      multiEl.innerHTML = html;
      multiEl.querySelectorAll('[data-jump-date]').forEach((row) => {
        row.addEventListener('click', () => {
          state.currentDate = row.dataset.jumpDate;
          state.activeTab = 'daily';
          renderDailyView();
        });
      });
    }

    // 4. Daily Cards List
    const dayCardsEl = document.getElementById('history-day-cards');
    if (recordedKeys.length === 0) {
      dayCardsEl.innerHTML = `<div class="empty-state">この期間に記録された日はまだありません。</div>`;
    } else {
      dayCardsEl.innerHTML = '';
      recordedKeys.forEach((dk) => {
        const day = getDayData(dk);
        const evs = sortEventsChrono(day.events);
        const morningMeds = evs.filter((e) => e.type === 'med_morning').map((e) => e.time);
        const noonMeds = evs.filter((e) => e.type === 'med_noon').map((e) => e.time);
        const eveningMeds = evs.filter((e) => e.type === 'med_evening').map((e) => e.time);
        const mealObj = MEAL_OPTIONS.find((m) => m.id === day.meal);

        const badges = [];
        if (morningMeds.length > 0) {
          badges.push(`<span class="mini-pill" style="background:var(--c-med-morning-bg);color:var(--c-med-morning);border-color:var(--c-med-morning-border)">朝薬 ${morningMeds.join(', ')}</span>`);
        }
        if (noonMeds.length > 0) {
          badges.push(`<span class="mini-pill" style="background:var(--c-med-noon-bg);color:var(--c-med-noon);border-color:var(--c-med-noon-border)">昼薬 ${noonMeds.join(', ')}</span>`);
        }
        if (eveningMeds.length > 0) {
          badges.push(`<span class="mini-pill" style="background:var(--c-med-evening-bg);color:var(--c-med-evening);border-color:var(--c-med-evening-border)">夜薬 ${eveningMeds.join(', ')}</span>`);
        }
        if (mealObj) {
          const mealBg = day.meal === 'ate' ? 'var(--c-calm-bg)' : day.meal === 'little' ? 'var(--c-pacing-bg)' : 'var(--c-twitch-bg)';
          const mealCol = day.meal === 'ate' ? 'var(--c-calm)' : day.meal === 'little' ? 'var(--c-pacing)' : 'var(--c-twitch)';
          badges.push(`<span class="mini-pill" style="background:${mealBg};color:${mealCol}">ごはん：${mealObj.label}</span>`);
        }

        const counts = [...SYMPTOM_IDS, ...CARE_IDS]
          .map((id) => {
            const c = evs.filter((e) => e.type === id).length;
            if (c === 0) return '';
            const cat = CATEGORIES[id];
            return `<span class="hdc-count-chip"><i class="dot" style="background:${cat.hex}"></i>${escapeHtml(cat.shortLabel)} <strong>${c}回</strong></span>`;
          })
          .filter(Boolean)
          .join('');

        const card = document.createElement('div');
        card.className = 'history-day-card';
        card.innerHTML = `
          <div class="hdc-top">
            <span class="hdc-date">${formatDateJapanese(dk, true)}</span>
            <div class="hdc-badges">${badges.join('')}</div>
          </div>
          <div class="hdc-counts">${counts || '<span style="color:var(--text-muted)">イベント記録なし</span>'}</div>
          ${day.memo && day.memo.trim() ? `<div class="hdc-memo">${escapeHtml(day.memo.trim())}</div>` : ''}
        `;
        card.addEventListener('click', () => {
          state.currentDate = dk;
          state.activeTab = 'daily';
          renderDailyView();
        });
        dayCardsEl.appendChild(card);
      });
    }
  }

  // ---------- Rendering: TAB 3 Vet Report & Backup ----------
  function buildVetReportText(rangeValue) {
    const keys = getDateKeysForRange(rangeValue).filter((k) => Boolean(store.days[k]));
    const rangeLabelMap = {
      today: formatDateJapanese(state.currentDate, true),
      '7': '直近7日間',
      '14': '直近14日間',
      '30': '直近30日間',
      all: '全期間'
    };

    const lines = [];
    lines.push(`【フレディ 健康記録レポート】`);
    lines.push(`対象期間：${rangeLabelMap[rangeValue] || rangeValue}（記録日数 ${keys.length}日）`);
    lines.push(`作成日時：${formatDateJapanese(formatDateKey(new Date()), true)} ${getCurrentTimeHHMM()}`);
    lines.push('========================================');

    if (keys.length === 0) {
      lines.push('');
      lines.push('対象期間に記録されたデータはありません。');
      return lines.join('\n');
    }

    keys.forEach((dk) => {
      const day = getDayData(dk);
      const evs = sortEventsChrono(day.events);
      const mealObj = MEAL_OPTIONS.find((m) => m.id === day.meal);

      lines.push('');
      lines.push(`■ ${formatDateJapanese(dk, true)}`);

      // Meds
      const mMorning = evs.filter((e) => e.type === 'med_morning').map((e) => e.time);
      const mNoon = evs.filter((e) => e.type === 'med_noon').map((e) => e.time);
      const mEvening = evs.filter((e) => e.type === 'med_evening').map((e) => e.time);
      lines.push(`  お薬　：朝 ${mMorning.length ? mMorning.join(', ') : '未記録'} ／ 昼 ${mNoon.length ? mNoon.join(', ') : '未記録'} ／ 夜 ${mEvening.length ? mEvening.join(', ') : '未記録'}`);
      lines.push(`  ごはん：${mealObj ? mealObj.label : '未記録'}`);

      // Symptoms with exact timestamps and elapsed time after medicine
      SYMPTOM_IDS.forEach((sid) => {
        const list = evs.filter((e) => e.type === sid);
        const cat = CATEGORIES[sid];
        if (list.length > 0) {
          const detail = list.map((e) => {
            const prev = findPreviousMedicine(dk, timeToMinutes(e.time));
            const delta = prev ? `(${formatPrevMedBadge(prev)})` : '';
            const note = e.note ? `「${e.note}」` : '';
            return `${e.time}${delta}${note}`;
          }).join('、');
          lines.push(`  ${cat.label}（${list.length}回）：${detail}`);
        } else {
          lines.push(`  ${cat.label}：0回`);
        }
      });

      // Care items summary
      const careParts = CARE_IDS.map((cid) => {
        const list = evs.filter((e) => e.type === cid);
        const cat = CATEGORIES[cid];
        const times = list.length > 0 ? `(${list.map((e) => e.time).join(', ')})` : '';
        return `${cat.shortLabel} ${list.length}回${times}`;
      });
      lines.push(`  ケア・様子：${careParts.join(' ／ ')}`);

      if (day.memo && day.memo.trim()) {
        lines.push(`  メモ　：${day.memo.trim().replace(/\n/g, '\n          ')}`);
      }
    });

    return lines.join('\n');
  }

  function renderReportView() {
    document.getElementById('report-range-select').value = state.reportRange;
    const reportText = buildVetReportText(state.reportRange);
    document.getElementById('report-text-preview').textContent = reportText;

    // Printable HTML version
    const keys = getDateKeysForRange(state.reportRange).filter((k) => Boolean(store.days[k]));
    const printArea = document.getElementById('print-area');
    const blocks = keys.map((dk) => {
      const day = getDayData(dk);
      const evs = sortEventsChrono(day.events);
      const mealObj = MEAL_OPTIONS.find((m) => m.id === day.meal);
      const mMorning = evs.filter((e) => e.type === 'med_morning').map((e) => e.time).join(', ') || '未記録';
      const mNoon = evs.filter((e) => e.type === 'med_noon').map((e) => e.time).join(', ') || '未記録';
      const mEvening = evs.filter((e) => e.type === 'med_evening').map((e) => e.time).join(', ') || '未記録';

      const symLines = SYMPTOM_IDS.map((sid) => {
        const list = evs.filter((e) => e.type === sid);
        const cat = CATEGORIES[sid];
        const detail = list.map((e) => {
          const prev = findPreviousMedicine(dk, timeToMinutes(e.time));
          const delta = prev ? `(${formatPrevMedBadge(prev)})` : '';
          return `${e.time}${delta}${e.note ? ` [${e.note}]` : ''}`;
        }).join('、');
        return `<div class="print-line"><strong>${escapeHtml(cat.label)} (${list.length}回):</strong> ${escapeHtml(detail || 'なし')}</div>`;
      }).join('');

      const careLine = CARE_IDS.map((cid) => {
        const list = evs.filter((e) => e.type === cid);
        return `${CATEGORIES[cid].shortLabel}: ${list.length}回`;
      }).join(' ／ ');

      return `
        <div class="print-day-block">
          <div class="print-day-title">${formatDateJapanese(dk, true)}</div>
          <div class="print-line"><strong>お薬:</strong> 朝 ${escapeHtml(mMorning)} ／ 昼 ${escapeHtml(mNoon)} ／ 夜 ${escapeHtml(mEvening)}　｜　<strong>ごはん:</strong> ${escapeHtml(mealObj ? mealObj.label : '未記録')}</div>
          ${symLines}
          <div class="print-line"><strong>ケア・様子:</strong> ${escapeHtml(careLine)}</div>
          ${day.memo && day.memo.trim() ? `<div class="print-line"><strong>メモ:</strong> ${escapeHtml(day.memo.trim())}</div>` : ''}
        </div>
      `;
    }).join('');

    printArea.innerHTML = `
      <div class="print-header">
        <h1>フレディ 健康管理レポート</h1>
        <div>出力日：${formatDateJapanese(formatDateKey(new Date()), true)} ${getCurrentTimeHHMM()}</div>
      </div>
      ${blocks || '<p>対象期間の記録はありません。</p>'}
    `;

    // Storage info
    const totalDays = Object.keys(store.days).length;
    const totalEvents = Object.values(store.days).reduce((sum, d) => sum + (Array.isArray(d.events) ? d.events.length : 0), 0);
    const approxBytes = new Blob([JSON.stringify(store)]).size;
    const approxKb = (approxBytes / 1024).toFixed(1);

    document.getElementById('storage-info').innerHTML = `
      <div><strong>保存場所：</strong>お使いのブラウザのローカルストレージ（インターネット通信なし）</div>
      <div><strong>保存状況：</strong>${totalDays}日分 ／ 合計 ${totalEvents}件の記録（約 ${approxKb} KB）</div>
    `;
  }

  // ---------- Modal: Add / Edit Event ----------
  function populateModalTypeOptions() {
    const select = document.getElementById('modal-event-type');
    select.innerHTML = ALL_TYPE_IDS.map((id) => {
      const cat = CATEGORIES[id];
      return `<option value="${id}">${escapeHtml(cat.label)}</option>`;
    }).join('');
  }

  function openEventModal(existingEvent = null) {
    const modal = document.getElementById('event-modal');
    const titleEl = document.getElementById('modal-title');
    const idInput = document.getElementById('modal-event-id');
    const typeSelect = document.getElementById('modal-event-type');
    const timeInput = document.getElementById('modal-event-time');
    const noteInput = document.getElementById('modal-event-note');
    const delBtn = document.getElementById('btn-delete-event');

    if (existingEvent) {
      titleEl.textContent = '記録を編集';
      idInput.value = existingEvent.id;
      typeSelect.value = existingEvent.type;
      timeInput.value = existingEvent.time;
      noteInput.value = existingEvent.note || '';
      delBtn.classList.remove('hidden');
    } else {
      titleEl.textContent = `時刻を指定して追加（${formatDateJapanese(state.currentDate, false)}）`;
      idInput.value = '';
      typeSelect.value = 'twitch';
      timeInput.value = getCurrentTimeHHMM();
      noteInput.value = '';
      delBtn.classList.add('hidden');
    }

    modal.classList.remove('hidden');
    timeInput.focus();
  }

  function closeEventModal() {
    document.getElementById('event-modal').classList.add('hidden');
  }

  // ---------- Export & Import ----------
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportJsonBackup() {
    const dateStr = formatDateKey(new Date());
    const content = JSON.stringify(store, null, 2);
    downloadFile(`freddie-health-backup-${dateStr}.json`, content, 'application/json;charset=utf-8');
    showToast('バックアップファイル(.json)を保存しました', { duration: 3200 });
  }

  function exportCsv() {
    const keys = Object.keys(store.days).sort();
    const rows = [
      ['日付', '時刻', '種別', '項目', '直前のお薬からの経過', 'イベントメモ', 'その日のごはん', '1日のメモ']
    ];

    const csvEscape = (val) => {
      const s = String(val ?? '');
      if (/[",\r\n]/.test(s)) {
        return '"' + s.replace(/"/g, '""') + '"';
      }
      return s;
    };

    keys.forEach((dk) => {
      const day = getDayData(dk);
      const mealLabel = MEAL_OPTIONS.find((m) => m.id === day.meal)?.label || '';
      const evs = sortEventsChrono(day.events);

      if (evs.length === 0) {
        rows.push([dk, '', 'まとめのみ', '', '', '', mealLabel, day.memo || '']);
      } else {
        evs.forEach((ev, idx) => {
          const cat = CATEGORIES[ev.type] || { label: ev.type, group: '' };
          const groupLabel = cat.group === 'med' ? 'お薬' : cat.group === 'symptom' ? '症状' : 'ケア';
          const medMatch = cat.group === 'symptom'
            ? findPreviousMedicine(dk, timeToMinutes(ev.time))
            : null;
          rows.push([
            dk,
            ev.time,
            groupLabel,
            cat.label,
            medMatch ? formatPrevMedBadge(medMatch) : '',
            ev.note || '',
            idx === 0 ? mealLabel : '',
            idx === 0 ? (day.memo || '') : ''
          ]);
        });
      }
    });

    // UTF-8 BOM for clean Japanese display in Windows Excel
    const csvContent = '\uFEFF' + rows.map((r) => r.map(csvEscape).join(',')).join('\r\n');
    const dateStr = formatDateKey(new Date());
    downloadFile(`freddie-health-log-${dateStr}.csv`, csvContent, 'text/csv;charset=utf-8');
    showToast('CSVファイルを書き出しました', { duration: 3200 });
  }

  function handleImportJsonFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object' || typeof parsed.days !== 'object') {
          alert('バックアップファイルの形式が正しくありません。');
          return;
        }

        const importedDaysCount = Object.keys(parsed.days).length;
        const shouldReplace = confirm(
          `${importedDaysCount}日分のデータが見つかりました。\n\n` +
          `「OK」＝ 現在のデータと統合して復元（重複は維持されます）\n` +
          `「キャンセル」＝ 読み込みを中止`
        );
        if (!shouldReplace) return;

        Object.entries(parsed.days).forEach(([dk, importedDay]) => {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(dk) || !importedDay || typeof importedDay !== 'object') return;
          const target = getDayData(dk, true);
          const existingIds = new Set(target.events.map((e) => e.id));
          if (Array.isArray(importedDay.events)) {
            importedDay.events.forEach((ev) => {
              if (!ev || !CATEGORIES[ev.type] || !ev.time) return;
              const id = ev.id && !existingIds.has(ev.id) ? ev.id : generateId();
              if (!existingIds.has(ev.id)) {
                target.events.push({
                  id,
                  type: ev.type,
                  time: ev.time,
                  createdAt: ev.createdAt || Date.now(),
                  note: typeof ev.note === 'string' ? ev.note : ''
                });
                existingIds.add(id);
              }
            });
          }
          if (!target.meal && importedDay.meal) {
            target.meal = importedDay.meal;
          }
          if (importedDay.memo && importedDay.memo.trim()) {
            if (!target.memo || !target.memo.trim()) {
              target.memo = importedDay.memo;
            } else if (!target.memo.includes(importedDay.memo.trim())) {
              target.memo = `${target.memo}\n${importedDay.memo}`;
            }
          }
        });

        saveStore('バックアップを復元しました');
        renderCurrentTab();
        showToast(`${importedDaysCount}日分のバックアップを復元しました`, { duration: 4000 });
      } catch (err) {
        console.error(err);
        alert('ファイルの読み込みに失敗しました。正しいJSONファイルか確認してください。');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // ---------- Render Active Tab ----------
  function renderCurrentTab() {
    renderHeader();
    if (state.activeTab === 'daily') {
      renderDailyView();
    } else if (state.activeTab === 'history') {
      renderHistoryView();
    } else if (state.activeTab === 'report') {
      renderReportView();
    }
  }

  // ---------- Event Binding & Clock ----------
  function updateLiveClock() {
    const el = document.getElementById('live-clock');
    if (el) el.textContent = getCurrentTimeHHMM();
  }

  function flushPendingMemo() {
    if (memoSaveTimer) {
      clearTimeout(memoSaveTimer);
      memoSaveTimer = null;
      const memoEl = document.getElementById('daily-memo');
      if (memoEl) {
        setMemo(state.currentDate, memoEl.value);
      }
    }
  }

  function bindEvents() {
    // Date navigation
    document.getElementById('btn-prev-day').addEventListener('click', () => {
      flushPendingMemo();
      state.currentDate = shiftDateKey(state.currentDate, -1);
      state.selectedTimelineEventId = null;
      renderCurrentTab();
    });

    document.getElementById('btn-next-day').addEventListener('click', () => {
      flushPendingMemo();
      state.currentDate = shiftDateKey(state.currentDate, 1);
      state.selectedTimelineEventId = null;
      renderCurrentTab();
    });

    const goToday = () => {
      flushPendingMemo();
      state.currentDate = formatDateKey(new Date());
      state.selectedTimelineEventId = null;
      renderCurrentTab();
    };
    document.getElementById('btn-go-today').addEventListener('click', goToday);
    document.getElementById('btn-banner-today').addEventListener('click', goToday);

    const datePickerEl = document.getElementById('date-picker-input');
    datePickerEl.addEventListener('change', (e) => {
      if (e.target.value) {
        flushPendingMemo();
        state.currentDate = e.target.value;
        state.selectedTimelineEventId = null;
        renderCurrentTab();
      }
    });
    const dateDisplayWrap = datePickerEl.closest('.date-display-wrap');
    if (dateDisplayWrap) {
      dateDisplayWrap.addEventListener('click', () => {
        if (typeof datePickerEl.showPicker === 'function') {
          try {
            datePickerEl.showPicker();
          } catch (_) {
            // Native click fallback
          }
        }
      });
    }

    // Main Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        flushPendingMemo();
        state.activeTab = btn.dataset.tab;
        renderCurrentTab();
      });
    });

    // Ensure printable vet report is always up-to-date even on Ctrl+P
    window.addEventListener('beforeprint', () => {
      flushPendingMemo();
      renderReportView();
    });

    // Custom time add button
    document.getElementById('btn-add-custom-event').addEventListener('click', () => {
      openEventModal(null);
    });

    // Memo auto-save & insert time
    const memoEl = document.getElementById('daily-memo');
    memoEl.addEventListener('input', () => {
      document.getElementById('memo-char-count').textContent = `${memoEl.value.length}文字`;
      document.getElementById('memo-save-hint').textContent = '保存中...';
      if (memoSaveTimer) clearTimeout(memoSaveTimer);
      memoSaveTimer = setTimeout(() => {
        setMemo(state.currentDate, memoEl.value);
        document.getElementById('memo-save-hint').textContent = 'ローカルに自動保存済み';
      }, 300);
    });

    memoEl.addEventListener('blur', () => {
      if (memoSaveTimer) {
        clearTimeout(memoSaveTimer);
        memoSaveTimer = null;
      }
      setMemo(state.currentDate, memoEl.value);
      document.getElementById('memo-save-hint').textContent = 'ローカルに自動保存済み';
    });

    document.getElementById('btn-insert-time').addEventListener('click', () => {
      const stamp = `[${getCurrentTimeHHMM()}] `;
      const start = memoEl.selectionStart ?? memoEl.value.length;
      const end = memoEl.selectionEnd ?? memoEl.value.length;
      const prefix = start > 0 && memoEl.value[start - 1] !== '\n' ? '\n' : '';
      const insertText = prefix + stamp;
      memoEl.value = memoEl.value.slice(0, start) + insertText + memoEl.value.slice(end);
      const pos = start + insertText.length;
      memoEl.focus();
      memoEl.setSelectionRange(pos, pos);
      setMemo(state.currentDate, memoEl.value);
      document.getElementById('memo-char-count').textContent = `${memoEl.value.length}文字`;
      document.getElementById('memo-save-hint').textContent = 'ローカルに自動保存済み';
    });

    // Log filter & sort
    document.querySelectorAll('#log-filter-bar .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.logFilter = btn.dataset.filter;
        renderDailyLogList();
      });
    });

    document.getElementById('btn-sort-order').addEventListener('click', () => {
      state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
      renderDailyLogList();
    });

    // History range buttons
    document.querySelectorAll('#history-range-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.historyRange = btn.dataset.range;
        renderHistoryView();
      });
    });

    // Report actions
    document.getElementById('report-range-select').addEventListener('change', (e) => {
      state.reportRange = e.target.value;
      renderReportView();
    });

    document.getElementById('btn-copy-report').addEventListener('click', async () => {
      const text = buildVetReportText(state.reportRange);
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast('レポートをクリップボードにコピーしました', { duration: 3000 });
      } catch (err) {
        console.error(err);
        showToast('コピーに失敗しました。枠内の文字を手動で選択してコピーしてください。', { duration: 4000 });
      }
    });

    document.getElementById('btn-print-report').addEventListener('click', () => {
      window.print();
    });

    // Backup / Export / Import
    document.getElementById('btn-export-json').addEventListener('click', exportJsonBackup);
    document.getElementById('btn-export-csv').addEventListener('click', exportCsv);

    const fileInput = document.getElementById('import-file-input');
    document.getElementById('btn-import-json').addEventListener('click', () => {
      fileInput.value = '';
      fileInput.click();
    });
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleImportJsonFile(file);
    });

    // Clear data
    document.getElementById('btn-clear-today').addEventListener('click', () => {
      const dk = state.currentDate;
      if (!store.days[dk]) {
        showToast('この日の記録はもともと空です', { duration: 2500 });
        return;
      }
      if (!confirm(`${formatDateJapanese(dk, true)} の記録をすべて消去しますか？`)) return;
      delete store.days[dk];
      saveStore('1日分を消去しました');
      renderCurrentTab();
      showToast(`${formatDateJapanese(dk, false)} の記録を消去しました`, { duration: 3200 });
    });

    document.getElementById('btn-clear-all').addEventListener('click', () => {
      if (!confirm('フレディの全期間の記録をすべて初期化します。\n必要であれば先にバックアップを保存してください。\n本当に初期化しますか？')) {
        return;
      }
      store = createEmptyStore();
      saveStore('データを初期化しました');
      renderCurrentTab();
      showToast('すべてのデータを初期化しました', { duration: 3500 });
    });

    // Modal events
    document.getElementById('btn-close-modal').addEventListener('click', closeEventModal);
    document.getElementById('btn-cancel-modal').addEventListener('click', closeEventModal);
    document.getElementById('event-modal').addEventListener('click', (e) => {
      if (e.target.id === 'event-modal') closeEventModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeEventModal();
    });

    document.getElementById('event-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('modal-event-id').value;
      const type = document.getElementById('modal-event-type').value;
      const time = document.getElementById('modal-event-time').value;
      const note = document.getElementById('modal-event-note').value;

      if (!time) return;

      if (id) {
        updateEvent(state.currentDate, id, { type, time, note });
        showToast('記録を更新しました', { duration: 2800 });
      } else {
        addEvent(state.currentDate, type, time, note);
        showToast(`${CATEGORIES[type].shortLabel}（${time}）を追加しました`, { duration: 3000 });
      }
      closeEventModal();
      renderCurrentTab();
    });

    document.getElementById('btn-delete-event').addEventListener('click', () => {
      const id = document.getElementById('modal-event-id').value;
      if (!id) return;
      const removed = deleteEvent(state.currentDate, id);
      closeEventModal();
      renderCurrentTab();
      if (removed) {
        showToast(`${CATEGORIES[removed.type].shortLabel}（${removed.time}）を削除しました`, {
          onUndo: () => {
            addEvent(state.currentDate, removed.type, removed.time, removed.note);
            renderCurrentTab();
          }
        });
      }
    });
  }

  // ---------- Init ----------
  function init() {
    populateModalTypeOptions();
    bindEvents();
    updateLiveClock();
    renderCurrentTab();

    // Update live clock & elapsed medicine timers every 30 seconds
    setInterval(() => {
      updateLiveClock();
      if (state.activeTab === 'daily' && state.currentDate === formatDateKey(new Date())) {
        renderMedicineButtons();
        renderDailyTimeline();
      }
    }, 30000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
