(() => {
  'use strict';

  function mount() {
    if (document.getElementById('route-promotion')) return;
    const dialog = document.createElement('dialog');
    dialog.id = 'route-promotion';
    dialog.className = 'popup popup-mask';
    dialog.setAttribute('aria-labelledby', 'route-promotion-title');
    dialog.setAttribute('aria-describedby', 'route-promotion-note');
    const registration = 'https://189.24.66.76/register?aff=DjVQGjJK';
    dialog.innerHTML = `
      <div class="popup-content">
        <button class="popup-close" type="button" aria-label="关闭广告" autofocus>×</button>
        <span class="popup-ad-label ad-label">广告 · 第三方推广</span>
        <div class="popup-stack">
          <a class="popup-link" href="${registration}" target="_blank" rel="sponsored noopener noreferrer" aria-describedby="route-promotion-note">
            <h2 class="popup-title" id="route-promotion-title">Clash 机场推荐</h2>
            <img class="popup-image" alt="Clash 机场推荐广告" referrerpolicy="no-referrer">
          </a>
          <p class="popup-foot" id="route-promotion-note">点击图片或按钮将在新标签页打开第三方推广注册页，不会直接下载文件。</p>
          <div class="popup-shop-wrap"><a class="popup-shop-btn" href="${registration}" target="_blank" rel="sponsored noopener noreferrer" aria-describedby="route-promotion-note">加速器下载</a></div>
        </div>
      </div>`;
    const image = dialog.querySelector('.popup-image');
    image.addEventListener('error', () => {
      const fallback = document.createElement('span');
      fallback.className = 'popup-fallback';
      fallback.textContent = '推广图片暂未加载';
      image.replaceWith(fallback);
    }, { once: true });
    image.src = 'https://free.picui.cn/free/2026/06/05/6a229370bf0c1.png';
    document.body.append(dialog);

    const close = dialog.querySelector('.popup-close');
    let previousFocus;
    function open() {
      if (dialog.open) return;
      previousFocus = document.activeElement;
      dialog.showModal();
      close.focus({ preventScroll: true });
    }
    close.addEventListener('click', () => dialog.close());
    // Native modal dialogs handle Escape and make the background inert.
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      const target = previousFocus?.isConnected && previousFocus !== document.body
        ? previousFocus : document.querySelector('main, h1, .brand');
      if (!target) return;
      const temporary = target.tabIndex < 0 && !target.hasAttribute('tabindex');
      if (temporary) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      if (temporary) target.removeAttribute('tabindex');
    });
    window.addEventListener('pageshow', open);
    open();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
