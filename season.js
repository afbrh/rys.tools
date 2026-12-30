// The tab icon follows the month, like the iPhone app. June art is logo.png; months without their
// own art yet borrow a neighbor's (May: April, September: August).
(function () {
  var names = ["january", "february", "march", "april", "may", "", "july", "august", "august", "october", "november", "december"];
  var name = names[new Date().getMonth()];
  if (!name) return;
  var icon = document.querySelector('link[rel="icon"]');
  if (icon) icon.href = "logo-" + name + ".png";
})();
