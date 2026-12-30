/* MAG-BADGE v2 */
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

/* --- App Badge（AIショッピングマガジン）v2 ---
   通知が届くたびに未読数を+1してホーム画面アイコンに赤いバッジを付ける。
   通知の表示はOneSignal側が担当するので、ここでは showNotification を呼ばない。
   未読数は IndexedDB に保持し、ページ側（ai-issho.js）が開かれた時点で0に戻す。
   DB名・ストア名・キーは ai-issho.js と同一にすること。
   v2：IndexedDB が失敗したら count=1 にフォールバックし、どちらの場合も
   最後に必ず setAppBadge を試みる。各段階の結果は観測用に
   https://api.reiclam.com/mag/badgelog へ GET で送る（送信失敗は無視）。 */
var MAG_BADGE_DB = "ai-magazine-badge";
var MAG_BADGE_STORE = "kv";
var MAG_BADGE_KEY = "unread";
var MAG_BADGE_LOG = "https://api.reiclam.com/mag/badgelog";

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

function magBadgeGet(db) {
  return new Promise(function (resolve, reject) {
    var tx = db.transaction(MAG_BADGE_STORE, "readonly");
    var req = tx.objectStore(MAG_BADGE_STORE).get(MAG_BADGE_KEY);
    req.onsuccess = function () { resolve(req.result || 0); };
    req.onerror = function () { reject(req.error); };
  });
}

function magBadgeSet(db, value) {
  return new Promise(function (resolve, reject) {
    var tx = db.transaction(MAG_BADGE_STORE, "readwrite");
    tx.objectStore(MAG_BADGE_STORE).put(value, MAG_BADGE_KEY);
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
      "?v=2&stage=" + encodeURIComponent(stage) +
      "&count=" + encodeURIComponent(count) +
      "&result=" + encodeURIComponent(result) +
      "&ua=" + encodeURIComponent(magBadgeShortUa());
    return fetch(url, { method: "GET", credentials: "omit" })
      .then(function () {}, function () {});
  } catch (e) {
    return Promise.resolve();
  }
}

self.addEventListener("push", function (event) {
  event.waitUntil(
    (async function () {
      var count = 1;
      var idbOk = false;
      try {
        var db = await magBadgeOpenDb();
        count = (await magBadgeGet(db)) + 1;
        await magBadgeSet(db, count);
        db.close();
        idbOk = true;
      } catch (e) {
        count = 1;
        idbOk = false;
      }
      await magBadgeLog("push", count, idbOk ? "ok" : "ng");
      var badgeOk = false;
      try {
        if (self.navigator && self.navigator.setAppBadge) {
          await self.navigator.setAppBadge(count);
          badgeOk = true;
        }
      } catch (e) {
        badgeOk = false;
      }
      await magBadgeLog("badge", count, badgeOk ? "ok" : "ng");
    })()
  );
});
