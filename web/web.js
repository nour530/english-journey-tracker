// Web version tweaks, loaded after ../src/app.js
// The desktop app uses Electron for the tray and Windows notifications.
// In a browser we hide desktop-only settings and use browser notifications.

(function () {
  const startup = document.getElementById('startup');
  if (!window.desktop && startup) {
    const label = startup.closest('label');
    if (label) label.style.display = 'none';
  }
})();

// Replaces notify() from app.js (a global function), so reminders work in the browser.
function notify(body) {
  if (!('Notification' in window)) { toast(body); return; }
  if (Notification.permission === 'default') {
    Notification.requestPermission().catch(() => {});
  }
  if (Notification.permission !== 'granted') { toast(body); return; }
  const n = new Notification('English Journey', { body, icon: '../assets/icon.png' });
  n.onclick = () => window.focus();
}
