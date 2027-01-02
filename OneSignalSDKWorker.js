/* MAG-BADGE v4 */
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

/* --- App Badge（AIショッピングマガジン）v3 ---
   バッジの数字の意味：まだ見ていない新しいページの数。
   サーバー（マガジンAPI）が持つ「公開したページの累計 total」から、
   この端末で「見た」累計 seen（IndexedDB）を引いた差分をバッジにする。
   （v2 までは「未読の通知の通数」だったため、公開ページ数と合わなかった）
   通知の表示はOneSignal側が担当するので、ここでは showNotification を呼ばない。
   ページ側（ai-issho.js）が開かれた時点で seen を現在の total に合わせ、
   バッジは消える。DB名・ストア名・キーは ai-issho.js と同一にすること。
   累計を両方とも取得できないときだけ、従来どおり unread を +1 して代用する。
   各段階の結果は観測用に https://api.reiclam.com/mag/badgelog へ
   GET で送る（送信失敗は無視）。 */
var MAG_BADGE_DB = "ai-magazine-badge";
var MAG_BADGE_STORE = "kv";
var MAG_BADGE_KEY = "unread";
var MAG_BADGE_SEEN_KEY = "seen";
var MAG_BADGE_LOG = "https://api.reiclam.com/mag/badgelog";
var MAG_BADGE_TOTAL = "https://api.reiclam.com/mag/badge-total";

function magBadgeOpenDb() {
  return new Promise(function (resolve, reject) {
    var req = indexedDB.open(MAG_BADGE_DB, 1);
    req.onupgradeneeded = function () {
      if (!req.result.objectStoreNames.contains(MAG_BADGE_STORE)) {
        req.result.createObjectStore(MAG_BADGE_STORE);
      }
    };
    req.onsuccess = function () { resolve(req.result); };
    req.onerror = function () { reject(req.error); };
  });
}

function magBadgeGet(db, key) {
  return new Promise(function (resolve, reject) {
    var tx = db.transaction(MAG_BADGE_STORE, "readonly");
    var req = tx.objectStore(MAG_BADGE_STORE).get(key);
    req.onsuccess = function () { resolve(req.result == null ? null : req.result); };
    req.onerror = function () { reject(req.error); };
  });
}

function magBadgeSet(db, key, value) {
  return new Promise(function (resolve, reject) {
    var tx = db.transaction(MAG_BADGE_STORE, "readwrite");
    tx.objectStore(MAG_BADGE_STORE).put(value, key);
    tx.oncomplete = function () { resolve(); };
    tx.onerror = function () { reject(tx.error); };
  });
}

function magBadgeShortUa() {
  var ua = (self.navigator && self.navigator.userAgent) || "";
  var tags = [];
  if (/iPhone/.test(ua)) tags.push("iPhone");
  else if (/iPad/.test(ua)) tags.push("iPad");
  else if (/Android/.test(ua)) tags.push("Android");
  else if (/Windows/.test(ua)) tags.push("Windows");
  else if (/Macintosh|Mac OS/.test(ua)) tags.push("Mac");
  else if (/Linux/.test(ua)) tags.push("Linux");
  if (/Edg\//.test(ua)) tags.push("Edge");
  else if (/CriOS|Chrome/.test(ua)) tags.push("Chrome");
  else if (/FxiOS|Firefox/.test(ua)) tags.push("Firefox");
  else if (/Safari/.test(ua)) tags.push("Safari");
  return tags.length ? tags.join("-") : ua.slice(0, 40);
}

function magBadgeLog(stage, count, result) {
  try {
    var url = MAG_BADGE_LOG +
      "?v=3&stage=" + encodeURIComponent(stage) +
      "&count=" + encodeURIComponent(count) +
      "&result=" + encodeURIComponent(result) +
      "&ua=" + encodeURIComponent(magBadgeShortUa());
    return fetch(url, { method: "GET", credentials: "omit" })
      .then(function () {}, function () {});
  } catch (e) {
    return Promise.resolve();
  }
}

/* MAG-BADGE v4: OneSignal shows messages. Keep the page and worker on the same
   publication count while the server feed catches up. Never add feeds together. */
function magPublicationTotal(apiUrl) {
  function read(url) {
    var ctrl = new AbortController();
    var limit = setTimeout(function () { ctrl.abort(); }, 3500);
    return fetch(url, {credentials:"omit", cache:"no-store", signal:ctrl.signal})
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .finally(function () { clearTimeout(limit); });
  }
  return Promise.all([read(apiUrl), read("/shopping/badge-publications.json")]).then(function (both) {
    var api = both[0], pub = both[1];
    var total = api && Number.isSafeInteger(api.total) && api.total >= 0 ? api.total : null;
    if (!pub || pub.schema !== 1 || pub.base !== 110 || !Array.isArray(pub.pages) ||
        !pub.pages.length || !pub.pages.every(function (p) { return /^[a-z0-9-]+[.]html$/.test(p); })) return total;
    var minimum = pub.base + new Set(pub.pages).size;
    return Math.max(total || 0, minimum);
  });
}
self.addEventListener("push", function (event) {
  event.waitUntil(
    (async function () {
      var unread = 1;
      var result = "ok";
      try {
        var total = await magPublicationTotal(MAG_BADGE_TOTAL);
        if (total === null) { throw new Error("no total"); }
        var db = await magBadgeOpenDb();
        var seen = await magBadgeGet(db, MAG_BADGE_SEEN_KEY);
        unread = Number.isSafeInteger(seen) ? Math.max(0, total - seen) : 1;
        await magBadgeSet(db, MAG_BADGE_KEY, unread);
        db.close();
      } catch (e) {
        /* サーバーの累計が取れないときの代用：従来どおり +1 */
        try {
          var db2 = await magBadgeOpenDb();
          unread = (await magBadgeGet(db2, MAG_BADGE_KEY)) + 1;
          await magBadgeSet(db2, MAG_BADGE_KEY, unread);
          db2.close();
          result = "fallback";
        } catch (e2) {
          unread = 1;
          result = "ng";
        }
      }
      await magBadgeLog("push", unread, result);
      var badgeOk = false;
      try {
        if (self.navigator && self.navigator.setAppBadge) {
          if (unread > 0) {
            await self.navigator.setAppBadge(unread);
          } else if (self.navigator.clearAppBadge) {
            await self.navigator.clearAppBadge();
          }
          badgeOk = true;
        }
      } catch (e) {
        badgeOk = false;
      }
      await magBadgeLog("badge", unread, badgeOk ? "ok" : "ng");
    })()
  );
});
