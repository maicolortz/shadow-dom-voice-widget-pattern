(function () {
  function mountIsolatedWidget(hostId, targetUrl, label) {
    var host = document.getElementById(hostId) || document.createElement("div");
    host.id = hostId;
    if (!host.parentNode) document.body.appendChild(host);
    var shadow = host.shadowRoot || host.attachShadow({ mode: "open" });
    shadow.innerHTML = [
      "<style>",
      ":host { all: initial; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }",
      ".btn { position: fixed; right: 20px; bottom: 20px; z-index: 2147483000; background: #0f766e; color: #f8fafc;",
      "border: none; border-radius: 999px; padding: 12px 20px; font-size: 14px; font-weight: 700; cursor: pointer;",
      "box-shadow: 0 10px 25px rgba(15, 23, 42, 0.22); }",
      ".btn:hover { background: #0d5e58; }",
      "</style>",
      "<button class='btn' type='button'></button>"
    ].join("");
    var btn = shadow.querySelector(".btn");
    btn.textContent = label || "Open Voice Receptionist";
    btn.addEventListener("click", function () {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    });
  }
  window.mountIsolatedWidget = mountIsolatedWidget;
})();
