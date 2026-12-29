// ==UserScript==
// @name         YouTube Transcript Button
// @namespace    https://github.com/tubeagentkit/youtube-transcript-userscript
// @version      1.0.1
// @description  Adds a Transcript button under YouTube videos and Shorts that opens the full timestamped transcript on GetYouTubeTranscript in a new tab.
// @author       tubeagentkit
// @license      MIT
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @icon         https://getyoutubetranscript.com/favicon.ico
// @homepageURL  https://github.com/tubeagentkit/youtube-transcript-userscript
// @supportURL   https://github.com/tubeagentkit/youtube-transcript-userscript/issues
// @downloadURL  https://raw.githubusercontent.com/tubeagentkit/youtube-transcript-userscript/main/youtube-transcript-button.user.js
// @updateURL    https://raw.githubusercontent.com/tubeagentkit/youtube-transcript-userscript/main/youtube-transcript-button.user.js
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const BUTTON_ID = 'gyt-transcript-button';
    const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

    // The video ID comes from the page URL only: ?v= on watch pages, /shorts/<id> on Shorts and
    // /live/<id> on shared live stream links, where YouTube shows the watch page but keeps the address.
    function currentVideoId() {
        const url = new URL(location.href);
        const fromQuery = url.searchParams.get('v');
        if (fromQuery && VIDEO_ID.test(fromQuery)) return fromQuery;
        const fromPath = url.pathname.match(/^\/(?:shorts|live)\/([A-Za-z0-9_-]{11})/);
        return fromPath ? fromPath[1] : null;
    }

    function transcriptUrl(videoId) {
        // The site redirects to the language the video actually has when it is not English.
        return 'https://getyoutubetranscript.com/transcript/' + videoId + '/en';
    }

    // Where the button goes: next to the like/share row on watch pages, the action bar on Shorts.
    // YouTube keeps hidden and preloaded copies of these rows around, so only one on screen counts.
    function onScreen(el) {
        if (el.offsetParent === null) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
    }

    const SHORTS_BAR = 'reel-action-bar-view-model';

    function findAnchor() {
        const selectors = [
            'ytd-watch-metadata #top-level-buttons-computed',
            'ytd-watch-metadata #actions',
            SHORTS_BAR,
            'ytm-slim-video-action-bar-renderer',
        ];
        for (const selector of selectors) {
            const visible = [...document.querySelectorAll(selector)].find(onScreen);
            if (visible) return visible;
        }
        return null;
    }

    function buildButton(videoId, vertical) {
        const link = document.createElement('a');
        link.id = BUTTON_ID;
        link.href = transcriptUrl(videoId);
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Transcript';
        link.title = 'Open the full transcript of this video in a new tab';
        Object.assign(link.style, {
            display: 'inline-flex',
            alignItems: 'center',
            height: '36px',
            justifyContent: 'center',
            padding: vertical ? '0 10px' : '0 16px',
            margin: vertical ? '8px 0 0' : '0 0 0 8px',
            borderRadius: '18px',
            background: 'var(--yt-spec-badge-chip-background, rgba(0,0,0,0.05))',
            color: 'var(--yt-spec-text-primary, #0f0f0f)',
            font: (vertical ? '500 12px' : '500 14px') + '/36px Roboto, Arial, sans-serif',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
        });
        link.addEventListener('mouseenter', () => (link.style.filter = 'brightness(0.92)'));
        link.addEventListener('mouseleave', () => (link.style.filter = ''));
        return link;
    }

    function render() {
        const videoId = currentVideoId();
        const existing = document.getElementById(BUTTON_ID);
        if (!videoId) {
            if (existing) existing.remove();
            return;
        }
        if (existing && onScreen(existing)) {
            // YouTube reuses the page between videos, so keep the link pointing at the current one.
            existing.href = transcriptUrl(videoId);
            return;
        }
        if (existing) existing.remove();
        const anchor = findAnchor();
        if (anchor) anchor.appendChild(buildButton(videoId, anchor.matches(SHORTS_BAR)));
    }

    // YouTube is a single-page app that re-renders the action row after each in-app navigation,
    // which can drop the button after any navigation event has already fired. A one-second check
    // that only touches the DOM when the button is missing or stale keeps it in place.
    setInterval(render, 1000);
    window.addEventListener('yt-navigate-finish', render);
    render();
})();
