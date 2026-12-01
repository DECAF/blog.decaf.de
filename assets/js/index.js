/**
 * Main JS file for Casper behaviours. No dependencies.
 */
(function () {
    "use strict";

    function ready(callback) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", callback);
        } else {
            callback();
        }
    }

    ready(function () {
        // keep videos in posts responsive (see fitvids.js)
        window.fitVids(document.querySelectorAll(".post-content"));

        // toggle the navigation
        document.querySelectorAll(".menu-button, .nav-cover, .nav-close").forEach(function (element) {
            element.addEventListener("click", function (event) {
                event.preventDefault();
                document.body.classList.toggle("nav-opened");
                document.body.classList.toggle("nav-closed");
            });
        });

        // init lazy sizes
        document.querySelectorAll("[data-lazy-src]").forEach(function (element) {
            element.classList.add("lazyload");
        });
    });
})();
