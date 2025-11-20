// ==UserScript==
// @name         Auto Vote for Alijah France
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Automatically votes for Alijah France multiple times
// @author       Guardian
// @match        https://www.dnj.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Player name hardcoded
    const playerName = "Alijah France";

    // Number of votes to cast
    const voteCount = 1000;

    function vote() {
        // Find the player option by text
        let player = [...document.querySelectorAll("label")].find(el => el.textContent.includes(playerName));
        let button = [...document.querySelectorAll("button")].find(el => el.textContent.includes("Vote"));

        if (player && button) {
            player.click();
            button.click();
            console.log("Voted for " + playerName);
        } else {
            console.log("Player or button not found.");
        }
    }

    // Loop votes with a delay
    let i = 0;
    let interval = setInterval(() => {
        if (i >= voteCount) {
            clearInterval(interval);
            console.log("Finished voting for " + playerName);
        } else {
            vote();
            i++;
        }
    }, 5000); // 5 seconds between votes
})();
