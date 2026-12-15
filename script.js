/**
 * The Millers Market — simple hash-based page switching.
 */
(function () {
    'use strict';

    var pages = document.querySelectorAll('.page-section');
    var navLinks = document.querySelectorAll('.nav-link');

    function show(name) {
        var target = document.getElementById(name + '-content') ? name : 'home';

        pages.forEach(function (page) {
            page.classList.toggle('visible', page.dataset.page === target);
        });

        navLinks.forEach(function (link) {
            var active = link.getAttribute('href') === '#' + target;
            link.classList.toggle('active', active);
            if (active) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        window.scrollTo(0, 0);
    }

    function route() {
        var name = window.location.hash.slice(1);
        // Ignore in-page anchors (e.g. the skip link) once a page is showing.
        if (!document.getElementById(name + '-content') && document.querySelector('.page-section.visible')) {
            return;
        }
        show(name);
    }

    window.addEventListener('hashchange', route);
    route();

    // --- Shop category filters ---
    var filters = document.querySelectorAll('.filter');
    var items = document.querySelectorAll('.item');

    filters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var cat = btn.dataset.filter;
            filters.forEach(function (b) {
                var on = b === btn;
                b.classList.toggle('is-active', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
            items.forEach(function (item) {
                item.hidden = cat !== 'all' && item.dataset.category !== cat;
            });
        });
    });

    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
