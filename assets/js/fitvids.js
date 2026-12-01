/*!
 * FitVids 1.1 (modified for blog.decaf.de!)
 * Ported from jQuery to plain JavaScript.
 *
 * Copyright 2013, Chris Coyier - http://css-tricks.com + Dave Rupert - http://daverupert.com
 * Credit to Thierry Koblentz - http://www.alistapart.com/articles/creating-intrinsic-ratios-for-video/
 * Released under the WTFPL license - http://sam.zoy.org/wtfpl/
 *
 * Wraps embedded videos in a container that keeps their aspect ratio when
 * the width changes. The wrapper styles live in screen.css.
 */
(function () {
  "use strict";

  var selectors = [
    "iframe[src*='player.vimeo.com']",
    "iframe[src*='youtube.com']",
    "iframe[src*='youtube-nocookie.com']",
    "iframe[src*='kickstarter.com'][src*='video.html']",
    // MOD: add data-lazy-src selectors
    "iframe[data-lazy-src*='player.vimeo.com']",
    "iframe[data-lazy-src*='youtube.com']",
    "iframe[data-lazy-src*='youtube-nocookie.com']",
    "iframe[data-lazy-src*='kickstarter.com'][src*='video.html']",
    "object",
    "embed"
  ].join(",");

  function tagName(el) {
    return el ? el.tagName.toLowerCase() : "";
  }

  function fitVid(video) {
    var parent = video.parentElement;
    var tag = tagName(video);

    if ((tag === "embed" && tagName(parent) === "object") ||
        parent.classList.contains("fluid-width-video-wrapper")) {
      return;
    }

    var attrHeight = parseInt(video.getAttribute("height"), 10);
    var attrWidth = parseInt(video.getAttribute("width"), 10);
    var height = (tag === "object" || (video.getAttribute("height") && !isNaN(attrHeight)))
      ? attrHeight
      : parseFloat(getComputedStyle(video).height);
    var width = !isNaN(attrWidth) ? attrWidth : parseFloat(getComputedStyle(video).width);

    var wrapper = document.createElement("div");
    wrapper.className = "fluid-width-video-wrapper";
    wrapper.style.paddingTop = (height / width * 100) + "%";

    parent.insertBefore(wrapper, video);
    wrapper.appendChild(video);
    video.removeAttribute("height");
    video.removeAttribute("width");
  }

  window.fitVids = function (containers) {
    Array.prototype.forEach.call(containers, function (container) {
      Array.prototype.forEach.call(container.querySelectorAll(selectors), function (video) {
        // SwfObj conflict patch: ignore objects nested in objects
        if (!video.matches("object object")) {
          fitVid(video);
        }
      });
    });
  };
})();
