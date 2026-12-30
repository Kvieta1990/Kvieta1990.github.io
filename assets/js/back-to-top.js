/*
 * back-to-top.js: round "up" button at the bottom left of the window.
 *
 * It is centred under the table of contents when there is one, otherwise it
 * sits at the left edge of the content container. When the footer scrolls into
 * view the button rides up on top of it. Styles: beautifuljekyll.css.
 */
(function () {
  "use strict";

  var SHOW_AFTER = 300;   // px scrolled before the button appears
  var NAV_CLEAR = 90;     // px; never lift the button under the navbar

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "back-to-top";
  btn.title = "Back to top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" ' +
    'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 19.500V5M5.500 11.500L12 5l6.500 6.500"/></svg>';
  document.body.appendChild(btn);

  var footer = document.querySelector("body > footer");
  var queued = false;

  function place() {
    queued = false;
    var size = btn.offsetWidth;
    var gap = parseFloat(getComputedStyle(btn).bottom) || 0;
    // Bottom of the area that fixed elements are laid out in. Taken from the
    // button itself (offsetTop ignores the transform), because on phones a page
    // with wide content makes this area taller than clientHeight.
    var H = btn.offsetTop + size + gap;

    var toc = document.getElementById("toc-container");
    var r = toc && toc.getBoundingClientRect();
    var left;
    if (r && r.width) {
      left = r.left + (r.width - size) / 2;
    } else {
      var box = document.querySelector("div.container-md");
      left = box ? box.getBoundingClientRect().left + 12 : 12;
    }
    btn.style.left = Math.max(12, left) + "px";

    var lift = footer ? Math.max(0, H - footer.getBoundingClientRect().top) : 0;
    lift = Math.min(lift, Math.max(0, H - gap - size - NAV_CLEAR));
    btn.style.transform = "translateY(" + -lift + "px)";

    btn.classList.toggle("visible", window.pageYOffset > SHOW_AFTER);
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(place);
  }

  btn.addEventListener("click", function () {
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  });

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  window.addEventListener("load", queue);
  // Late content (figures, math, comments) moves the footer without a scroll.
  if (window.ResizeObserver) new ResizeObserver(queue).observe(document.body);
  place();
})();
