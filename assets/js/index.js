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

                var expanded = document.body.classList.contains("nav-opened");
                document.querySelectorAll(".menu-button").forEach(function (button) {
                    button.setAttribute("aria-expanded", expanded);
                });
            });
        });
    });
})();
