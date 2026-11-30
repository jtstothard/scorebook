// Minimal local OS detector for download, install, and docs pages.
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

  function revealHashTarget() {
    var hash = location.hash ? location.hash.slice(1) : ""
    if (!hash) return
    var target = document.getElementById(hash)
    if (!target) return
    var gated = target.closest("[data-for-os]")
    if (!gated) return
    var needed = gated.getAttribute("data-for-os")
    if (needed && root.dataset.os !== "all" && root.dataset.os !== needed) {
      sync(needed)
      target.scrollIntoView()
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var switchers = document.querySelectorAll("[data-os-switcher]")
    for (var i = 0; i < switchers.length; i++) {
      switchers[i].hidden = false
      switchers[i].addEventListener("click", function (event) {
        var btn = event.target.closest("[data-os-pick]")
        if (!btn) return
        sync(btn.getAttribute("data-os-pick") || "all")
      })
    }
    sync(root.dataset.os || "all")
    revealHashTarget()
  })

  window.addEventListener("hashchange", revealHashTarget)
})()
