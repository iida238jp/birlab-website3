/* Navigation is functional without JavaScript; Escape closes the mobile menu. */
document.addEventListener('keydown',function(event){
  if(event.key==='Escape'){
    const menu=document.querySelector('.mobile-navigation');
    if(menu&&menu.open){menu.open=false;menu.querySelector('summary').focus();}
  }
});

/* Optional audience measurement: load GA only after affirmative consent. */
(function () {
  const id = 'G-91FH792NTM';
  const key = 'birl-analytics-consent-v1';
  const ja = document.documentElement.lang === 'ja';
  const t = (en, jp) => ja ? jp : en;
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  let loaded = false;
  function start() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  const footer = document.querySelector('.site-footer');
  if (!footer) return;
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.textContent = t('Analytics preferences', 'アクセス解析の設定');
  footer.appendChild(settings);
  const panel = document.createElement('section');
  panel.setAttribute('aria-label', t('Analytics preferences', 'アクセス解析の設定'));
  panel.style.cssText = 'padding:1rem;border:1px solid #aaa;margin:1rem 0;max-width:48rem;';
  const note = document.createElement('p');
  note.textContent = t(
    'With your permission, we use Google Analytics cookies to measure visits, approximate location and page usage. Usage data is sent to Google. You can decline or change your choice here at any time. The website works without analytics.',
    '同意いただいた場合、Google AnalyticsのCookieを使用して訪問数、概略の地域、ページの利用状況を計測し、利用データをGoogleに送信します。拒否や設定変更はいつでも可能です。同意しなくてもサイトをご利用いただけます。');
  panel.appendChild(note);
  const link = document.createElement('a');
  link.href = 'https://policies.google.com/technologies/partner-sites';
  link.textContent = t('How Google uses data', 'Googleによるデータの使用について');
  panel.appendChild(link);
  const controls = document.createElement('p');
  panel.appendChild(controls);
  function choose(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    panel.hidden = true;
    if (value === 'yes') start();
    else {
      window['ga-disable-' + id] = true;
      document.cookie.split(';').forEach(function (entry) {
        const name = entry.split('=')[0].trim();
        if (name === '_ga' || name.indexOf('_ga_') === 0) {
          ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(function (domain) {
            document.cookie = name + '=; Max-Age=0; path=/' + domain;
          });
        }
      });
      if (loaded) location.reload();
    }
  }
  [['yes', t('Accept analytics', '同意する')], ['no', t('Decline analytics', '拒否する')]].forEach(function (item) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item[1];
    button.style.marginRight = '0.75rem';
    button.addEventListener('click', function () { choose(item[0]); });
    controls.appendChild(button);
  });
  document.body.appendChild(panel);
  panel.style.cssText += 'position:fixed;bottom:1rem;left:1rem;right:1rem;z-index:1000;margin:0 auto;background:Canvas;color:CanvasText;box-shadow:0 2px 12px #0003;max-height:80vh;overflow:auto;';
  panel.hidden = choice === 'yes' || choice === 'no';
  settings.addEventListener('click', function () { panel.hidden = !panel.hidden; });
  if (choice === 'yes') start();
})();
