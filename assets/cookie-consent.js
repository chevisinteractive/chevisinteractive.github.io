/* Cookie consent for the app pages that load Google Analytics.
   Analytics consent defaults to denied in the gtag snippet; this banner
   lets the visitor accept (granting analytics_storage) or decline.
   The choice is kept in localStorage so the banner shows once. */
(function () {
  var KEY = "chevis-cookie-consent";
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  function apply(granted) {
    if (typeof gtag === "function") {
      gtag("consent", "update", {
        analytics_storage: granted ? "granted" : "denied"
      });
    }
  }
  if (choice === "granted") { apply(true); return; }
  if (choice === "denied") { return; }

  var bar = document.createElement("div");
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Cookie notice");
  bar.style.cssText =
    "position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;" +
    "background:#fbfaf6;color:#17211c;border:1px solid #c8d2c7;border-radius:10px;" +
    "padding:16px 18px;font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;" +
    "box-shadow:0 8px 30px rgba(0,0,0,.25);z-index:9999";
  var text = document.createElement("p");
  text.style.cssText = "margin:0 0 12px";
  text.innerHTML =
    "This page can use Google Analytics cookies to count visits. They stay off " +
    "unless you accept. See our <a href=\"site-privacy.html\" style=\"color:#0d5c40\">website privacy policy</a>.";
  var row = document.createElement("div");
  row.style.cssText = "display:flex;gap:10px;flex-wrap:wrap";
  function button(label, primary, handler) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.style.cssText =
      "padding:9px 18px;border-radius:8px;cursor:pointer;font:inherit;font-weight:600;" +
      (primary
        ? "background:#0d3b2a;color:#fff;border:1px solid #0d3b2a"
        : "background:transparent;color:#17211c;border:1px solid #5d6d63");
    b.addEventListener("click", handler);
    return b;
  }
  function decide(granted) {
    try { localStorage.setItem(KEY, granted ? "granted" : "denied"); } catch (e) {}
    apply(granted);
    bar.remove();
  }
  row.appendChild(button("Accept analytics cookies", true, function () { decide(true); }));
  row.appendChild(button("Decline", false, function () { decide(false); }));
  bar.appendChild(text);
  bar.appendChild(row);
  document.body.appendChild(bar);
})();
