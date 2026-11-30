// Minimal local OS detector for the Download and First Launch sections.
// No cookies, no storage, no network requests. Without JS both OSs stay visible.
;(function () {
  var root = document.documentElement
  var ua = navigator.userAgent || ""
  var plat =
    (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    ua
  var detected =
    /mac/i.test(plat) && !/iphone|ipad|ipod/i.test(ua)
      ? "mac"
      : /win/i.test(plat)
        ? "win"
        : "all"

  root.dataset.os = detected

  function sync(value) {
    root.dataset.os = value
    var buttons = document.querySelectorAll("[data-os-pick]")
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i]
      btn.setAttribute(
        "aria-pressed",
        String(btn.getAttribute("data-os-pick") === value)
      )
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var switchers = document.querySelectorAll("[data-os-switcher]")
    if (!switchers.length) return
    for (var i = 0; i < switchers.length; i++) {
      switchers[i].hidden = false
      switchers[i].addEventListener("click", function (event) {
        var btn = event.target.closest("[data-os-pick]")
        if (!btn) return
        sync(btn.getAttribute("data-os-pick") || "all")
      })
    }
    sync(root.dataset.os || "all")
  })
})()
