// Loaded before the stylesheets, so the page never flashes in the wrong colours.
// Without a saved choice the page follows the device. The button is in src/js/theme.js.
(function () {
  var saved = null;
  try {
    saved = localStorage.getItem('mr-faife-theme');
  } catch (error) {
    // Storage is blocked. The window's name lasts as long as the tab.
    saved = (/^mr-faife-theme:(\w+)$/.exec(window.name) || [])[1];
  }
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
})();
