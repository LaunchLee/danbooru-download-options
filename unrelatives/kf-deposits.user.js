// ==UserScript==
// @name         LL KF Deposits
// @namespace    https://github.com/LaunchLee/danbooru-download-options/
// @updateURL    https://raw.githubusercontent.com/LaunchLee/danbooru-download-options/refs/heads/main/unrelatives/kf-deposits.user.js
// @downloadURL  https://raw.githubusercontent.com/LaunchLee/danbooru-download-options/refs/heads/main/unrelatives/kf-deposits.user.js
// @version      2026.11.29.1
// @description  Make the mini game deposites count be minused at clicking. Add a button to autoclick.
// @author       Launch Lee
// @match        https://bbs.kfpromax.com/kf_fw_ig_mybp.php
// @match        https://bbs.99gal.com/kf_fw_ig_mybp.php
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGUExURQAAAP4AihdQjSsAAAABdFJOUwBA5thmAAAAB3RJTUUH6gEOBRg3mtkzegAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAyNi0wMS0xNFQwNToxMDozMCswMDowMKg2UN4AAAAldEVYdGRhdGU6bW9kaWZ5ADIwMjYtMDEtMTRUMDU6MTA6MzArMDA6MDDZa+hiAAAAKHRFWHRkYXRlOnRpbWVzdGFtcAAyMDI2LTAxLTE0VDA1OjI0OjU1KzAwOjAwiiAp5gAAAGZJREFUOMvVkkEOgDAIBHf//2ljtChhYdOTkUubzqSUAvC/4BkTTWvBet+c0fBqMLSlsuFh5DvfJIzygkmAErgtRKZWuMschGunhFxzrQIqeSvIn3wM6l74btp58BMFO5OL9fCzOAALKwCFnzVW8wAAAABJRU5ErkJggg==
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function waitOneSecond(element) {
        let text = element.innerText;
        element.style.pointerEvents = "none";
        element.innerText = text + "(1s)";
        setTimeout(() => {
            if (element) {
                element.innerText = text + "(0s)";
            }
        }, 1000);
        setTimeout(() => {
            if (element) {
                element.style.pointerEvents = "auto";
                element.innerText = text;
            }
        }, 1500);
    }

    let consecutive = false;

    function toggleConsecutive(elementC, elementB, elementA) {
        if (!consecutive) {
            elementA.textContent = "<";
            consecutive = true;
            consecutiveClick(elementC, elementB, elementA);
        } else {
            elementA.textContent = ">";
            consecutive = false;
        }
    }

    function consecutiveClick(elementC, elementB, elementA) {
        if (consecutive) {
            if (!elementC || !elementB) {
                toggleConsecutive(elementC, elementB, elementA);
            }
            let count_num = elementC.innerText;
            if (count_num > 0) {
                elementB.click();
                if (count_num > 1) {
                    setTimeout(() => {
                        consecutiveClick(elementC, elementB, elementA);
                    }, 2000);
                } else {
                    toggleConsecutive(elementC, elementB, elementA);
                }
            } else {
                toggleConsecutive(elementC, elementB, elementA);
            }
        }
    }

    const target_trs = document.getElementsByClassName("kf_fw_ig1")[0].getElementsByTagName("tr");
    const basic_spans = target_trs[1].getElementsByTagName("span");
    const count_spans = [...basic_spans].filter((_, i) => i % 2 === 1);
    const count_btns = target_trs[2].getElementsByTagName("a");
    for (let i = 0; i < count_btns.length; i++) {
        count_btns[i].addEventListener("click", (e) => {
            let count_num = count_spans[i].innerText;
            if (count_num > 0) {
                count_spans[i].innerText = count_num - 1;
                if (count_num > 1) {
                    waitOneSecond(count_btns[i]);
                }
            }
        });
        let consecutive_btn = document.createElement("button");
        consecutive_btn.type = "button";
        consecutive_btn.textContent = ">";
        consecutive_btn.addEventListener("click", (e) => {
            toggleConsecutive(count_spans[i], count_btns[i], consecutive_btn);
        });
        let column = count_btns[i].parentElement;
        column.style.position = "relative";
        consecutive_btn.style.position = "absolute";
        consecutive_btn.style.top = ".5em";
        consecutive_btn.style.right = ".5em";
        count_btns[i].insertAdjacentElement("afterend", consecutive_btn);
    }
})();
