(() => {
  'use strict';
  const status = document.getElementById('copy-status');
  let statusTimer;
  function announce(message) {
    clearTimeout(statusTimer);
    status.textContent = message;
    status.classList.add('visible');
    statusTimer = setTimeout(() => status.classList.remove('visible'), 2600);
  }
  function fallbackCopy(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px';
    document.body.append(field);
    field.select();
    field.setSelectionRange(0, text.length);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (_) {}
    field.remove();
    return copied;
  }
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const target = document.getElementById(button.dataset.copy);
      if (!target) return;
      const text = target.textContent.trim();
      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try { await navigator.clipboard.writeText(text); copied = true; } catch (_) {}
      }
      if (!copied) copied = fallbackCopy(text);
      if (copied) {
        announce(button.dataset.copy.startsWith('prompt') ? 'プロンプト全文をコピーしました' : '検索ワードをコピーしました');
        button.focus({preventScroll:true});
      } else {
        const dialog = document.getElementById('copy-fallback');
        const textarea = dialog.querySelector('textarea');
        textarea.value = text;
        dialog.showModal();
        textarea.focus();
        textarea.select();
      }
    });
  });
})();
