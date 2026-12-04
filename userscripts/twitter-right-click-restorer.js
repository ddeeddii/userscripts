// ==UserScript==
// @name         Twitter Restore Right Click
// @namespace    github.com/ddeeddii
// @version      1.0
// @description  Stops Twitter (or X if you're uncool) from blocking image right clicks (which they do in an attempt to make you link to the image). Note: may have unintended side effects elsewhere on the website.
// @match        https://x.com/*
// @match        https://www.x.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';
    window.addEventListener('contextmenu', e => {
        e.stopImmediatePropagation();
    }, true);
})();
