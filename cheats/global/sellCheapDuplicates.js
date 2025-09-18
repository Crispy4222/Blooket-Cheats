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
        let i = document.createElement('iframe');
        document.body.append(i);
        window.alert = i.contentWindow.alert.bind(window);
        window.confirm = i.contentWindow.confirm.bind(window);
        i.remove();
        let { webpack } = webpackJsonp.push([[], { ['1234']: (_, a, b) => { a.webpack = b }, }, [['1234']]]),
            axios = Object.values(webpack.c).find((x) => x.exports?.a?.get).exports.a,
            { sellBlook } = Object.values(webpack.c).find(x => x.exports.a?.sellBlook).exports.a;
        axios.get("https://dashboard.blooket.com/api/users").then(async ({ data: { unlocks } }) => {
            let blooks = Object.entries(unlocks).filter(([blook, amount]) => amount > 1 && !["Legendary", "Chroma", "Mystical"].includes(webpackJsonp.push([[], { ['1234']: (_, a, b) => { a.webpack = b } }, [['1234']]]).webpack("MDrD").a[blook].rarity));
            if (confirm(`Are you sure you want to sell your uncommon to epic dupes?`)) {
                let now = Date.now();
                for (const [blook, amount] of blooks) await sellBlook({ blook, numToSell: amount - 1 });
                alert(`(${Date.now() - now}ms) Results:\n${blooks.map(([blook, amount]) => `    ${blook} ${amount - 1}`).join(`\n`)}`);
            }
        }).catch(() => alert('There was an error user data!'));
    });
    const MANIFEST_URL = "https://raw.githubusercontent.com/05Konz/Blooket-Cheats/main/autoupdate/manifest.json";
    const FILE_KEY = "global/sellCheapDuplicates.js";
    const CURRENT_VERSION = 1693429947420;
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