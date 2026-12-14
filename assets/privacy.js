document.addEventListener('DOMContentLoaded', () => {
  // v2 asks again because Avito Ads was not present when v1 consent was given.
  const key = 'kelo_privacy_v2';
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}

  const banner = document.createElement('section');
  banner.className = 'privacy-banner';
  banner.setAttribute('aria-label', 'Настройки cookies');
  banner.hidden = true;
  banner.innerHTML = `<div><strong>Использование cookies</strong><p>Сохраняем настройки браузера. Счётчик Avito Ads включается только после вашего согласия. <a href="cookies.html">Подробнее</a> · <a href="privacy.html">Конфиденциальность</a></p></div><div class="privacy-actions"><button type="button" class="outline" data-choice="necessary">Только необходимые</button><button type="button" class="gold" data-choice="all">Принять все</button></div>`;
  document.body.append(banner);

  function show() {
    banner.hidden = false;
    banner.querySelector('button').focus({ preventScroll: true });
  }
  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch {}
    banner.hidden = true;
    document.dispatchEvent(new CustomEvent('kelo:privacy-change', { detail: { choice: value } }));
  }
  banner.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => save(button.dataset.choice)));
  document.querySelectorAll('[data-cookie-settings]').forEach(button => button.addEventListener('click', show));
  if (!['all', 'necessary'].includes(choice)) banner.hidden = false;
});
