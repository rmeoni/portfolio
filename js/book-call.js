/*
 * Book a Call (book-a-call.html)
 *
 * Two modes:
 *  - Live (bookingApiUrl set): open times come from the booking Worker
 *    (workers/booking), which reads Rodrigo's Google Calendar, and booking
 *    creates the event with a Google Meet link and emails the invite.
 *  - Request (bookingApiUrl empty): the rules below are used as-is and the
 *    form sends a booking request through the contact-form Worker; Rodrigo
 *    confirms by email.
 *
 * Times are defined in Guatemala time and shown in the visitor's time zone.
 * Only the next businessDaysAhead weekdays (starting tomorrow) are bookable,
 * and each slot needs minNoticeHours of notice; every other date is disabled.
 * Keep weekdays/slots/duration/notice in sync with workers/booking/src/index.js.
 */
(function () {
  var CONFIG = {
    hostTimeZone: 'America/Guatemala',
    hostUtcOffset: -6,              // Guatemala has no daylight saving time
    hostLabel: 'Guatemala (UTC-6)',
    weekdays: [1, 2, 3, 4, 5],      // 0 = Sunday … 6 = Saturday
    slots: ['09:00', '10:30', '13:00', '14:30', '16:00'],
    durationMinutes: 45,
    businessDaysAhead: 2,           // bookable days: the next N weekdays, starting tomorrow
    minNoticeHours: 24,             // and each slot at least this far from now
    workerUrl: 'https://soft-hill-c327.silent-king-b9bb.workers.dev/',
    // Booking Worker URL, e.g. 'https://uxrodrigo-booking.<subdomain>.workers.dev'
    // Leave empty to keep the request-by-email flow.
    bookingApiUrl: 'https://uxrodrigo-booking.silent-king-b9bb.workers.dev'
  };
  var LIVE = !!CONFIG.bookingApiUrl;

  var root = document.getElementById('book-call');
  if (!root) return;

  var els = {
    month: document.getElementById('bc-month'),
    weekdays: document.getElementById('bc-weekdays'),
    days: document.getElementById('bc-days'),
    prev: document.getElementById('bc-prev'),
    next: document.getElementById('bc-next'),
    slotsDate: document.getElementById('bc-slots-date'),
    slots: document.getElementById('bc-slots'),
    tz: document.getElementById('bc-tz'),
    form: document.getElementById('bc-form'),
    summary: document.getElementById('bc-summary'),
    summaryText: document.getElementById('bc-summary-text'),
    status: document.getElementById('bc-status'),
    submit: document.getElementById('bc-submit'),
    success: document.getElementById('bc-success'),
    successText: document.getElementById('bc-success-text'),
    meet: document.getElementById('bc-meet'),
    note: document.getElementById('bc-note'),
    again: document.getElementById('bc-again'),
    snackbar: document.getElementById('bc-snackbar'),
    snackbarText: document.getElementById('bc-snackbar-text'),
    snackbarAction: document.getElementById('bc-snackbar-action'),
    snackbarClose: document.getElementById('bc-snackbar-close'),
    name: document.getElementById('bc-name'),
    email: document.getElementById('bc-email'),
    phone: document.getElementById('bc-phone'),
    message: document.getElementById('bc-message'),
    guests: document.getElementById('bc-guests'),
    honey: document.getElementById('bc-company')
  };

  var visitorTz = (Intl.DateTimeFormat().resolvedOptions().timeZone) || '';
  var state = { viewYear: 0, viewMonth: 0, day: null, slot: null };
  // Live mode: { 'YYYY-MM-DD' (host date): [Date, …] }, null while loading
  var live = { slots: null, error: false };

  /* ---------- helpers ---------- */
  function t(key) {
    return typeof window.__i18nT === 'function' ? window.__i18nT(key) : key;
  }
  function lang() {
    try { return localStorage.getItem('language') || 'en'; } catch (e) { return 'en'; }
  }
  function locale() { return lang() === 'es' ? 'es' : 'en-US'; }

  function slotStart(y, m, d, hhmm) {
    var p = hhmm.split(':');
    return new Date(Date.UTC(y, m, d, +p[0] - CONFIG.hostUtcOffset, +p[1]));
  }
  function hostToday() {
    var n = new Date(Date.now() + CONFIG.hostUtcOffset * 3600e3);
    return { y: n.getUTCFullYear(), m: n.getUTCMonth(), d: n.getUTCDate() };
  }
  function sameDay(a, b) { return a && b && a.y === b.y && a.m === b.m && a.d === b.d; }

  function hostKey(y, m, d) {
    return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  }

  // Host dates ('YYYY-MM-DD') of the next N business days after today
  function bookableDays() {
    var today = hostToday();
    var keys = [];
    for (var i = 1; keys.length < CONFIG.businessDaysAhead && i <= 14; i++) {
      var dt = new Date(Date.UTC(today.y, today.m, today.d + i));
      if (CONFIG.weekdays.indexOf(dt.getUTCDay()) !== -1) {
        keys.push(hostKey(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate()));
      }
    }
    return keys;
  }

  function slotsFor(y, m, d) {
    if (bookableDays().indexOf(hostKey(y, m, d)) === -1) return [];
    var earliest = Date.now() + CONFIG.minNoticeHours * 3600e3;
    if (LIVE) {
      var list = live.slots && live.slots[hostKey(y, m, d)];
      return list ? list.filter(function (dt) { return dt.getTime() >= earliest; }) : [];
    }
    return CONFIG.slots
      .map(function (s) { return slotStart(y, m, d, s); })
      .filter(function (dt) { return dt.getTime() >= earliest; });
  }

  /* Phone: required, international format (+ country code). Spaces,
     dashes, dots and parentheses are allowed; a leading 00 counts as +.
     Returns E.164 ('+50255551234') or '' when invalid. The Worker checks
     the same rule. */
  function normalizePhone(raw) {
    var p = String(raw || '').trim().replace(/[\s().\-]/g, '');
    if (p.indexOf('00') === 0) p = '+' + p.slice(2);
    return /^\+[1-9]\d{6,14}$/.test(p) ? p : '';
  }
  function checkPhone() {
    var v = els.phone.value.trim();
    els.phone.setCustomValidity(v && !normalizePhone(v) ? t('book-phone-invalid') : '');
  }

  function fmtTime(date, tz) {
    var o = { hour: 'numeric', minute: '2-digit' };
    if (tz) o.timeZone = tz;
    return new Intl.DateTimeFormat(locale(), o).format(date);
  }
  function fmtRange(start, tz) {
    var end = new Date(start.getTime() + CONFIG.durationMinutes * 60e3);
    return fmtTime(start, tz) + ' – ' + fmtTime(end, tz);
  }
  function fmtDate(date, tz, long) {
    var o = long
      ? { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }
      : { weekday: 'short', month: 'short', day: 'numeric' };
    if (tz) o.timeZone = tz;
    return new Intl.DateTimeFormat(locale(), o).format(date);
  }
  function hostDateLabel(day) {
    // Noon UTC keeps the calendar date stable when formatted in UTC
    return new Intl.DateTimeFormat(locale(), { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' })
      .format(new Date(Date.UTC(day.y, day.m, day.d, 12)));
  }

  /* ---------- calendar ---------- */
  function monthHasSlots(y, m) {
    var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    for (var d = 1; d <= last; d++) if (slotsFor(y, m, d).length) return true;
    return false;
  }

  function renderWeekdays() {
    var f = new Intl.DateTimeFormat(locale(), { weekday: 'short', timeZone: 'UTC' });
    var html = '';
    for (var i = 0; i < 7; i++) {
      // 2024-01-01 was a Monday
      html += '<span>' + f.format(new Date(Date.UTC(2024, 0, 1 + i, 12))).replace('.', '') + '</span>';
    }
    els.weekdays.innerHTML = html;
  }

  function renderCalendar() {
    var y = state.viewYear, m = state.viewMonth;
    els.month.textContent = new Intl.DateTimeFormat(locale(), { month: 'long', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(Date.UTC(y, m, 15)));

    var today = hostToday();
    var first = new Date(Date.UTC(y, m, 1)).getUTCDay();   // 0 = Sun
    var lead = (first + 6) % 7;                              // Monday-first grid
    var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    var labelFmt = new Intl.DateTimeFormat(locale(), { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });

    var frag = document.createDocumentFragment();
    for (var i = 0; i < lead; i++) {
      var pad = document.createElement('span');
      pad.className = 'bc-day is-outside';
      pad.setAttribute('aria-hidden', 'true');
      frag.appendChild(pad);
    }
    for (var d = 1; d <= last; d++) {
      var day = { y: y, m: m, d: d };
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bc-day';
      btn.textContent = d;
      btn.setAttribute('aria-label', labelFmt.format(new Date(Date.UTC(y, m, d, 12))));
      if (sameDay(day, today)) btn.classList.add('is-today');
      if (!slotsFor(y, m, d).length) {
        btn.disabled = true;
      } else {
        btn.setAttribute('aria-pressed', sameDay(day, state.day) ? 'true' : 'false');
        btn.addEventListener('click', selectDay.bind(null, day));
      }
      frag.appendChild(btn);
    }
    els.days.innerHTML = '';
    els.days.appendChild(frag);

    var isCurrentMonth = y === today.y && m === today.m;
    els.prev.disabled = isCurrentMonth;
    var ny = m === 11 ? y + 1 : y, nm = (m + 1) % 12;
    els.next.disabled = !monthHasSlots(ny, nm);
  }

  function shiftMonth(delta) {
    var m = state.viewMonth + delta;
    state.viewYear += Math.floor(m / 12);
    state.viewMonth = ((m % 12) + 12) % 12;
    renderCalendar();
  }

  /* ---------- slots ---------- */
  function selectDay(day) {
    state.day = day;
    state.slot = null;
    renderCalendar();
    renderSlots();
    renderSummary();
  }

  function renderSlots() {
    els.slots.innerHTML = '';
    if (LIVE && (live.error || !live.slots)) {
      els.slotsDate.textContent = '';
      var msg = document.createElement('p');
      msg.className = 'bc-empty';
      msg.textContent = t(live.error ? 'book-load-error' : 'book-loading');
      els.slots.appendChild(msg);
      return;
    }
    if (!state.day) {
      var none = !bookableDays().some(function (k) {
        var p = k.split('-');
        return slotsFor(+p[0], +p[1] - 1, +p[2]).length;
      });
      els.slotsDate.textContent = none ? '' : t('book-pick-date');
      if (none) {
        var empty = document.createElement('p');
        empty.className = 'bc-empty';
        empty.textContent = t('book-none-open');
        els.slots.appendChild(empty);
      }
      return;
    }
    els.slotsDate.textContent = hostDateLabel(state.day);
    var list = slotsFor(state.day.y, state.day.m, state.day.d);
    if (!list.length) {
      var p = document.createElement('p');
      p.className = 'bc-empty';
      p.textContent = t('book-no-slots');
      els.slots.appendChild(p);
      return;
    }
    list.forEach(function (start) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bc-slot';
      var selected = state.slot && state.slot.getTime() === start.getTime();
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
      btn.innerHTML = '<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
      btn.firstChild.textContent = fmtRange(start, visitorTz || undefined);
      btn.addEventListener('click', function () {
        state.slot = start;
        renderSlots();
        renderSummary();
      });
      els.slots.appendChild(btn);
    });
  }

  function renderTz() {
    els.tz.textContent = t('book-tz-note').replace('{tz}', (visitorTz || 'local').replace(/_/g, ' '));
  }

  function renderSummary() {
    if (!state.slot) {
      els.summary.classList.add('is-empty');
      els.summaryText.textContent = t('book-pick-prompt');
      return;
    }
    els.summary.classList.remove('is-empty');
    els.summaryText.textContent = fmtDate(state.slot, visitorTz || undefined) + ' · ' + fmtRange(state.slot, visitorTz || undefined);
  }

  /* ---------- placeholders (not covered by data-i18n) ---------- */
  function renderPlaceholders() {
    els.prev.setAttribute('aria-label', t('book-prev'));
    els.next.setAttribute('aria-label', t('book-next'));
    els.name.placeholder = t('book-name-ph');
    els.email.placeholder = t('book-email-ph');
    els.phone.placeholder = t('book-phone-ph');
    if (els.phone.value) checkPhone();
    els.message.placeholder = t('book-message-ph');
    els.guests.placeholder = t('book-guests-ph');
    if (LIVE) {
      els.note.textContent = t('book-note-live');
      if (!els.submit.disabled) els.submit.textContent = t('book-submit-live');
    }
  }

  /* ---------- submit ---------- */
  function showError(msg) {
    els.status.textContent = msg;
    els.status.className = 'bc-status is-error';
  }
  function clearError() {
    els.status.textContent = '';
    els.status.className = 'bc-status';
  }
  function resetTurnstile() {
    window.__turnstileToken = '';
    if (window.turnstile && typeof window.turnstile.reset === 'function') window.turnstile.reset();
  }

  /* Guests: the field is type="email" multiple, so the browser already
     checks each address; here we split, trim, drop duplicates and the
     visitor's own address. The Worker applies the same rules. */
  var MAX_GUESTS = 5;
  function guestList() {
    var own = els.email.value.trim().toLowerCase();
    var seen = {};
    return els.guests.value.split(',')
      .map(function (s) { return s.trim(); })
      .filter(function (s) {
        var k = s.toLowerCase();
        if (!s || k === own || seen[k]) return false;
        seen[k] = true;
        return true;
      });
  }

  els.form.addEventListener('submit', async function (e) {
    e.preventDefault();
    clearError();

    if (!state.slot) { showError(t('book-need-slot')); return; }
    checkPhone();
    if (!els.form.reportValidity()) return;
    var phone = normalizePhone(els.phone.value);
    var guests = guestList();
    if (guests.length > MAX_GUESTS) { showError(t('book-guests-too-many')); els.guests.focus(); return; }

    var start = state.slot;
    var hostWhen = fmtDate(start, CONFIG.hostTimeZone, true) + ' · ' + fmtRange(start, CONFIG.hostTimeZone);
    var visitorWhen = fmtDate(start, visitorTz || undefined, true) + ' · ' + fmtRange(start, visitorTz || undefined);
    var about = els.message.value.trim();

    var message = [
      'BOOKING REQUEST (Book a Call page)',
      '',
      'Requested time, ' + CONFIG.hostLabel + ': ' + hostWhen,
      "Visitor's time" + (visitorTz ? ' (' + visitorTz + ')' : '') + ': ' + visitorWhen,
      'Length: ' + CONFIG.durationMinutes + ' minutes',
      'Phone: ' + phone,
      'Guests: ' + (guests.length ? guests.join(', ') : '(none)'),
      '',
      'About the project:',
      about || '(no details provided)'
    ].join('\n');

    els.submit.disabled = true;
    els.submit.textContent = t('book-sending');

    if (LIVE) {
      await submitLive(start, visitorWhen, about, guests, phone);
      return;
    }

    try {
      var res = await fetch(CONFIG.workerUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: els.name.value.trim(),
          email: els.email.value.trim(),
          message: message,
          honey: els.honey.value,
          turnstileToken: window.__turnstileToken || ''
        })
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok) {
        showError(data && data.error ? t('book-error-prefix') + ' ' + data.error : t('book-error'));
        resetTurnstile();
        return;
      }
      els.successText.textContent = t('book-success-body')
        .replace('{when}', visitorWhen)
        .replace('{email}', els.email.value.trim());
      els.form.hidden = true;
      els.success.classList.add('is-visible');
      showSnackbar(t('book-snackbar-sent').replace('{when}', snackWhen(start)));
      els.form.reset();
      resetTurnstile();
    } catch (err) {
      showError(t('book-error'));
      resetTurnstile();
    } finally {
      els.submit.disabled = false;
      els.submit.textContent = t('book-submit');
    }
  });

  async function submitLive(start, visitorWhen, about, guests, phone) {
    var email = els.email.value.trim();
    try {
      var res = await fetch(CONFIG.bookingApiUrl.replace(/\/$/, '') + '/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: els.name.value.trim(),
          email: email,
          phone: phone,
          message: about,
          guests: guests,
          start: start.toISOString(),
          tz: visitorTz,
          lang: lang(),
          honey: els.honey.value,
          turnstileToken: window.__turnstileToken || ''
        })
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok) {
        if (res.status === 409) {
          showError(t('book-slot-taken'));
          state.slot = null;
          loadAvailability();
        } else if (data && data.error === 'phone_invalid') {
          showError(t('book-phone-invalid'));
          els.phone.focus();
        } else if (data && data.error === 'captcha_failed') {
          showError(t('book-captcha-failed'));
        } else {
          showError(t('book-error'));
        }
        resetTurnstile();
        return;
      }
      els.successText.textContent = t('book-success-live-body')
        .replace('{when}', visitorWhen)
        .replace('{email}', email);
      if (data.meetLink) {
        els.meet.href = data.meetLink;
        els.meet.hidden = false;
      }
      els.form.hidden = true;
      els.success.classList.add('is-visible');
      showSnackbar(
        t('book-snackbar-booked').replace('{when}', snackWhen(start)),
        data.meetLink ? t('book-snackbar-join') : '',
        data.meetLink || ''
      );
      els.form.reset();
      resetTurnstile();
      state.slot = null;
      loadAvailability();
    } catch (err) {
      showError(t('book-error'));
      resetTurnstile();
    } finally {
      els.submit.disabled = false;
      els.submit.textContent = t('book-submit-live');
    }
  }

  els.again.addEventListener('click', function () {
    els.success.classList.remove('is-visible');
    els.form.hidden = false;
    els.meet.hidden = true;
    state.slot = null;
    renderSlots();
    renderSummary();
  });

  /* ---------- confirmation snackbar (Material 3) ---------- */
  var SNACKBAR_MS = 8000; // M3: 4–10s; longer because it has an action
  var snack = { timer: null, remaining: 0, startedAt: 0, hideTimer: null };

  function snackStartTimer() {
    clearTimeout(snack.timer);
    snack.startedAt = Date.now();
    snack.timer = setTimeout(hideSnackbar, snack.remaining);
  }
  function snackPauseTimer() {
    if (!snack.timer) return;
    clearTimeout(snack.timer);
    snack.timer = null;
    snack.remaining = Math.max(1500, snack.remaining - (Date.now() - snack.startedAt));
  }

  function showSnackbar(text, actionLabel, actionHref) {
    var bar = els.snackbar;
    if (!bar) return;
    clearTimeout(snack.hideTimer);
    els.snackbarText.textContent = text;
    if (actionLabel && actionHref) {
      els.snackbarAction.textContent = actionLabel;
      els.snackbarAction.href = actionHref;
      els.snackbarAction.hidden = false;
    } else {
      els.snackbarAction.hidden = true;
    }
    els.snackbarClose.setAttribute('aria-label', t('book-snackbar-close'));
    bar.hidden = false;
    bar.classList.remove('is-open');
    void bar.offsetWidth; // restart the enter transition
    bar.classList.add('is-open');
    snack.remaining = SNACKBAR_MS;
    snackStartTimer();
  }

  function hideSnackbar() {
    var bar = els.snackbar;
    if (!bar || bar.hidden) return;
    clearTimeout(snack.timer);
    snack.timer = null;
    bar.classList.remove('is-open');
    snack.hideTimer = setTimeout(function () { bar.hidden = true; }, 200);
  }

  if (els.snackbar) {
    els.snackbarClose.addEventListener('click', hideSnackbar);
    els.snackbarAction.addEventListener('click', function () { setTimeout(hideSnackbar, 150); });
    // Keep it up while the visitor is reading or about to click
    els.snackbar.addEventListener('mouseenter', snackPauseTimer);
    els.snackbar.addEventListener('focusin', snackPauseTimer);
    els.snackbar.addEventListener('mouseleave', function () {
      if (!els.snackbar.contains(document.activeElement)) snackStartTimer();
    });
    els.snackbar.addEventListener('focusout', function (e) {
      if (!els.snackbar.contains(e.relatedTarget)) snackStartTimer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') hideSnackbar();
    });
  }

  function snackWhen(start) {
    var tz = visitorTz || undefined;
    return fmtDate(start, tz, false) + ', ' + fmtTime(start, tz);
  }

  /* ---------- feature card images follow the theme ---------- */
  function syncThemeImages() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.bc-feature img[data-dark-src]').forEach(function (img) {
      var want = img.getAttribute(dark ? 'data-dark-src' : 'data-light-src');
      if (want && img.getAttribute('src') !== want) img.setAttribute('src', want);
    });
  }
  new MutationObserver(syncThemeImages).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme']
  });

  /* ---------- init ---------- */
  var ready = false;

  function renderAll() {
    if (!ready) return; // i18n.js may announce the language before init runs
    renderWeekdays();
    renderCalendar();
    renderSlots();
    renderTz();
    renderSummary();
    renderPlaceholders();
  }

  // Pre-select the first day that has open slots (unless the current one still does)
  function selectFirstAvailable() {
    if (state.day && slotsFor(state.day.y, state.day.m, state.day.d).length) return;
    state.day = null;
    var keys = bookableDays();
    for (var i = 0; i < keys.length; i++) {
      var p = keys[i].split('-');
      var day = { y: +p[0], m: +p[1] - 1, d: +p[2] };
      if (slotsFor(day.y, day.m, day.d).length) {
        state.day = day;
        state.viewYear = day.y;
        state.viewMonth = day.m;
        return;
      }
    }
  }

  // Live mode: fetch open times from the booking Worker (Google Calendar)
  async function loadAvailability() {
    var keys = bookableDays();
    var url = CONFIG.bookingApiUrl.replace(/\/$/, '') + '/availability?from=' + keys[0] +
      '&to=' + keys[keys.length - 1];
    try {
      var res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var data = await res.json();
      var map = {};
      (data.slots || []).forEach(function (iso) {
        var dt = new Date(iso);
        var h = new Date(dt.getTime() + CONFIG.hostUtcOffset * 3600e3);
        var key = hostKey(h.getUTCFullYear(), h.getUTCMonth(), h.getUTCDate());
        (map[key] = map[key] || []).push(dt);
      });
      live.slots = map;
      live.error = false;
    } catch (err) {
      console.error('Booking availability failed:', err);
      live.error = true;
    }
    selectFirstAvailable();
    renderAll();
  }

  function init() {
    var today = hostToday();
    state.viewYear = today.y;
    state.viewMonth = today.m;
    selectFirstAvailable();
    els.phone.addEventListener('input', checkPhone);
    els.prev.addEventListener('click', function () { shiftMonth(-1); });
    els.next.addEventListener('click', function () { shiftMonth(1); });
    syncThemeImages();
    ready = true;
    renderAll();
    if (LIVE) loadAvailability();
  }

  document.addEventListener('i18n:change', renderAll);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
