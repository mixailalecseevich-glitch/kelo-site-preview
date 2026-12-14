(function () {
  'use strict';
  const counterId = 3298260;
  const consentKey = 'kelo_privacy_v2';
  let loaded = false;

  function consented() {
    try { return localStorage.getItem(consentKey) === 'all'; } catch { return false; }
  }

  function loadCounter() {
    if (loaded || !consented() || !['kelo-srub.ru', 'www.kelo-srub.ru'].includes(location.hostname)) return;
    loaded = true;
    var _apxl = window._apxl || (window._apxl = []);
    _apxl.push({ id: counterId, start: (new Date()).getTime() });
    _apxl.q = _apxl.q || [];
    _apxl.sendEvent = _apxl.sendEvent || function (args) {
      _apxl.q.push([args, location.href, (new Date()).getTime()]);
    };
    if (document.getElementById('apxl-code')) return;
    const tag = document.createElement('script');
    tag.type = 'text/javascript';
    tag.async = true;
    tag.id = 'apxl-code';
    tag.src = 'https://ac.avito.ru/tag.js';
    document.head.appendChild(tag);
  }

  document.addEventListener('kelo:privacy-change', function (event) {
    if (event.detail.choice === 'all') loadCounter();
    else if (loaded) location.reload();
  });
  document.addEventListener('click', function (event) {
    if (!loaded || !consented()) return;
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.href;
    const goalName = href.startsWith('tel:') ? 'phone_click' :
      href.startsWith('https://max.ru/') ? 'max_click' : null;
    if (goalName) window._apxl?.sendEvent?.({ type: 'reachGoal', id: counterId, goalName });
  }, true);
  loadCounter();
})();
