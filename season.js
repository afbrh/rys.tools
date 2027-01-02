// The tab icon follows the month, like the iPhone app. June art is logo.png.
(function () {
  var names = ["january", "february", "march", "april", "may", "", "july", "august", "september", "october", "november", "december"];
  var name = names[new Date().getMonth()];
  if (!name) return;
  var icon = document.querySelector('link[rel="icon"]');
  if (icon) icon.href = icon.getAttribute("href").replace("logo.png", "logo-" + name + ".png");
})();
