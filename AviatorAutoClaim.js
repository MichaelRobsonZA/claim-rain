// ==UserScript==
// @name         Aviator Auto Claim + Chat Scroll (Angular Compatible)
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Auto-clicks Aviator Rain claim buttons (Angular components) and auto-scrolls chat globally
// @author       mike + GPT
// @match        *://*/*
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';

    console.log("✅ Aviator Auto Claim + Chat Scroll loaded");

    let active = false;
    let loop;

    // --- Floating Toggle Button Style ---
    GM_addStyle(`
        #aviatorAutoBtn {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 999999;
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background-color: #b30000;
            color: white;
            font-weight: bold;
            font-size: 12px;
            text-align: center;
            line-height: 70px;
            cursor: pointer;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            user-select: none;
        }
        #aviatorAutoBtn.active {
            background-color: #009933;
        }
    `);

    // --- Create Floating Button ---
    const btn = document.createElement("div");
    btn.id = "aviatorAutoBtn";
    btn.innerText = "Auto OFF";
    document.body.appendChild(btn);

    // --- Function: Auto-Click Claim Button ---
    function autoClickClaim() {
        // Check for Angular chat claim elements
        const claims = document.querySelectorAll("app-chat-message-claim, .claim-message, [class*='claim']");
        claims.forEach(claim => {
            if (claim && claim.offsetParent !== null) {
                try {
                    const clickable = claim.querySelector("button, div, span, svg, svg-icon");
                    if (clickable) {
                        clickable.click();
                        console.log("🎯 Clicked claim:", claim);
                    }
                } catch (err) {}
            }
        });
    }

    // --- Function: Auto Scroll Chats ---
    function autoScrollChats() {
        const chats = document.querySelectorAll(`
            .chat, .chat-container, .chat-room, .chat-message-rain-wrapper,
            [class*='chat'], [class*='messages'], [id*='chat'], [id*='messages']
        `);
        chats.forEach(el => {
            if (el.scrollHeight > el.clientHeight && getComputedStyle(el).overflowY !== "visible") {
                el.scrollTop = el.scrollHeight;
            }
        });
    }

    // --- Combined Action ---
    function performActions() {
        autoClickClaim();
        autoScrollChats();
    }

    // --- Toggle ON/OFF ---
    btn.addEventListener("click", () => {
        active = !active;
        if (active) {
            btn.classList.add("active");
            btn.innerText = "Auto ON";
            console.log("✅ Auto Claim + Scroll ENABLED");
            loop = setInterval(performActions, 400);
        } else {
            btn.classList.remove("active");
            btn.innerText = "Auto OFF";
            console.log("⛔ Auto Claim + Scroll DISABLED");
            clearInterval(loop);
        }
    });

    console.log("🚀 Aviator Auto Claim + Chat Scroll ready");
})();
