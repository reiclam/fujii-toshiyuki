importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

/* --- App Badge（AIショッピングマガジン） ---
   通知が届くたびに未読数を+1してホーム画面アイコンに赤いバッジを付ける。
   通知の表示はOneSignal側が担当するので、ここでは showNotification を呼ばない。
   未読数は IndexedDB に保持し、ページ側（ai-issho.js）が開かれた時点で0に戻す。
   DB名・ストア名・キーは ai-issho.js と同一にすること。 */
var MAG_BADGE_DB = "ai-magazine-badge";
var MAG_BADGE_STORE = "kv";
var MAG_BADGE_KEY = "unread";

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

self.addEventListener("push", function (event) {
  event.waitUntil(
    (async function () {
      try {
        var db = await magBadgeOpenDb();
        var count = (await magBadgeGet(db)) + 1;
        await magBadgeSet(db, count);
        db.close();
        if (self.navigator && self.navigator.setAppBadge) {
          await self.navigator.setAppBadge(count);
        }
      } catch (e) {
        /* バッジ処理の失敗を通知表示へ影響させない */
      }
    })()
  );
});
