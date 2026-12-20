// Day/night theme: light from 06:00 to 17:59 in the visitor's local time, dark otherwise.
// Loaded in <head> (not deferred) so the right theme is applied before the page paints.
(function () {
  var DAY_START = 6;  // 6 AM
  var DAY_END = 18;   // 6 PM

  function applyTheme() {
    var hour = new Date().getHours();
    var theme = (hour >= DAY_START && hour < DAY_END) ? 'light' : 'dark';
    var root = document.documentElement;
    if (root.getAttribute('data-theme') !== theme) {
      root.setAttribute('data-theme', theme);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f7fb' : '#090b11');
  }

  applyTheme();
  // Re-check every minute so an open tab switches at 6 AM / 6 PM.
  setInterval(applyTheme, 60 * 1000);
})();
