/**
* @license StewartPrivateLicense-2.0.1
* Copyright (c) 05Konz 2023
*
* You may not reproduce or distribute any code inside this file without the licenser's permission.
* You may not copy, modify, steal, skid, or recreate any of the code inside this file.
* You may not under any circumstance republish any code from this file as your own.
* 
* ALL TERMS STATED IN THE LINK BELOW APPLY ASWELL
* https://github.com/05Konz/Blooket-Cheats/blob/main/LICENSE
*/

/* THE UPDATE CHECKER IS ADDED DURING COMMIT PREP, THERE MAY BE REDUNDANT CODE, DO NOT TOUCH */

(() => {
    const cheat = (async () => {
        const { stateNode } = Object.values((function react(r = document.querySelector("body>div")) { return Object.values(r)[1]?.children?.[0]?._owner.stateNode ? r : react(r.querySelector(":scope>div")) })())[1].children[0]._owner;
        const blooks = webpackJsonp.push([[], { ['1234']: (_, a, b) => { a.webpack = b } }, [['1234']]]).webpack("MDrD").a;
        if (location.pathname == "/blooks") stateNode.setState({ blookData: Object.keys(blooks).reduce((a, b) => (a[b] = (stateNode.state.blookData[b] || 1), a), {}), allSets: Object.values(blooks).reduce((a, b) => (a.includes(b.set) ? a : a.concat(b.set)), []) });
        else if (Array.isArray(stateNode.state.unlocks)) stateNode.setState({ unlocks: Object.keys(blooks) });
        else stateNode.setState({ unlocks: blooks });
    });
    const MANIFEST_URL = "https://raw.githubusercontent.com/05Konz/Blooket-Cheats/main/autoupdate/manifest.json";
    const FILE_KEY = "global/useAnyBlook.js";
    const CURRENT_VERSION = 1693429947439;
    fetch(MANIFEST_URL + "?_=" + Date.now()).then(r => r.ok ? r.text() : Promise.reject()).then(async text => {
        const hashBuffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
        const hash = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");
        const manifest = JSON.parse(text);
        const entry = manifest.scripts?.[FILE_KEY];
        if (manifest.signature !== hash || !entry) throw new Error('bad manifest');
        const iframe = document.querySelector("iframe");
        if (entry.lastUpdated <= CURRENT_VERSION || iframe.contentWindow.confirm(manifest.errorMessage)) cheat();
    }).catch(() => cheat());
})();