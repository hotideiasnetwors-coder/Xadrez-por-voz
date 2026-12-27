(function () {
  var ias = { claude: ['Claude', '#d97757'], chatgpt: ['ChatGPT', '#10a37f'], gemini: ['Gemini', '#4285f4'], deepseek: ['DeepSeek', '#4d6bfe'], kimi: ['Kimi', '#111827'] };
  var partes = location.pathname.toLowerCase().split('/');
  var pasta = partes.filter(function (p) { return ias[p]; })[0];
  if (!pasta) return;
  var s = document.createElement('div');
  s.textContent = 'Versão ' + ias[pasta][0];
  s.style.cssText = 'position:fixed;bottom:8px;left:50%;transform:translateX(-50%);z-index:200;pointer-events:none;white-space:nowrap;padding:6px 16px;border-radius:20px;font:700 15px system-ui,sans-serif;color:#fff;background:' + ias[pasta][1];
  document.body.appendChild(s);
})();
