(() => {
  const button = document.getElementById('pwaInstallBtn');
  if (!button) return;
  let promptEvent = null;
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const update = () => { button.hidden = installed(); };
  addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    button.hidden = false;
  });
  addEventListener('appinstalled', () => {
    promptEvent = null;
    button.hidden = true;
    alert('Church Scripture has been installed.');
  });
  button.addEventListener('click', async () => {
    if (installed()) { update(); return; }
    if (promptEvent) {
      promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      promptEvent = null;
      if (choice && choice.outcome === 'accepted') button.hidden = true;
      return;
    }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    alert(ios
      ? 'To install, open this page in Safari, tap Share, then choose Add to Home Screen.'
      : 'Open your browser menu (⋮) and choose Install app or Add to Home screen.');
  });
  update();
  addEventListener('pageshow', update);
  if ('serviceWorker' in navigator) {
    addEventListener('load', () => navigator.serviceWorker.register('./sw.js', {scope:'./'})
      .catch(error => console.error('Service worker registration failed:', error)));
  }
})();
