// The tab icon follows the season, like the iPhone app: spring Mar-May, summer Jun-Sep
// (logo.png), fall Oct-Nov, Christmas Dec, winter Jan-Feb.
(function () {
  var month = new Date().getMonth() + 1;
  var season = month >= 3 && month <= 5 ? "spring" : month === 10 || month === 11 ? "fall"
    : month === 12 ? "christmas" : month <= 2 ? "winter" : "";
  if (!season) return;
  var icon = document.querySelector('link[rel="icon"]');
  if (icon) icon.href = "logo-" + season + ".png";
})();
