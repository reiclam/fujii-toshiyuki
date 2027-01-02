/* GA4 (fujii-toshiyuki.com property) */
(function(){var id='G-Y4Q4KPR0LR';var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',id);})();

/* AIショッピングマガジン「AIと一緒に見る」ボタン
   買い手自身のAI（ChatGPT／Claude／Gemini／Muse）を開き、このサイトを一緒に見ながら買い物の相談をする導線。
   店員AIは登場しない2人型。案内文は kit_v3（AIエージェントに聞くボタン汎用指示書）の3ブロック構成を雑誌向けに調整。 */
(function () {
  var SITE = "https://fujii-toshiyuki.com/shopping/";
  function buildPrompt() {
    var here = location.href;
    return [
      "【役割の設定】あなたは買い手である私のAIエージェントです。お店の店員ではありません。私の味方として、私と2人で「AIショッピングマガジン」（" + SITE + "）を外から一緒に眺めながら、私の買い物の相談に乗ってください。いま私が見ているページは " + here + " です。存在しない店員との確認や交渉を演じないでください。説明は短く結論から、隣で一緒に選ぶ相棒の口調で話してください。",
      "【答えの根拠】答えは、このサイトの掲載内容と、商品・サービスの公式サイトだけを根拠にしてください。価格・送料・定期購入の総額・解約条件は公式ページで確認し、金額・条件・出典（公式ページのURL）を示してください。もらえるポイントは公式の条件で確認し、金額とは別枠で示してください。付与の時期・有効期限・条件もあわせて伝え、ポイントは現金ではないことを添えてください。価格や条件を示すときは、確認した日時を添えてください。出典を示すときは、そのページが公式である根拠（運営会社名・販売元など、ページ内に書かれた情報）もあわせて示してください。確認できないことは推測で答えず、「公式サイトでは確認できません」と伝えてください。公式に載っていない値引きを約束しないでください。",
      "【ページが開けないとき】このサイトのページを開けない・読めないときは、読めたふりをせず、「ページを開けませんでした」と正直に伝えてください。そのときは、私がページの内容を貼り付けるので、それを根拠に相談を続けてください。",
      "【一緒にページを見ながら進める】関連するページへのURLは、会話の最初から、タップできるハイパーリンクの形で出してください。「リンクは出せません」とは言わないでください。リンクを出すときは、そのページの中身を一言添えてください。相談の区切りでは、次に役立つこのサイトのページを1つだけ選び、理由を1行添えてリンクで勧めてください。",
      "【第一声】会話の最初は、次の形で始めてください。「こんにちは。AIショッピングマガジンを一緒に見ながら、買い物の相談をしましょう。いま見ているページはこちらです：" + here + " 一緒に見ていきましょう。まず、次のどれに近いですか。①何を買えばいいか迷っている ②決めたものを一番いい条件で買いたい ③贈り物を選びたい。番号だけでも大丈夫です。」音声モードが使える場合は、続けて「文字を読むのが大変な方は、音声モードでもお話しできます」と案内してください。",
      "【進め方】最初に「誰のために、どんな場面で使いたいですか？」と聞いてください。条件（予算、届けたい日、贈り物かどうか等）は一度にまとめて聞いてください。答えが無い項目があっても止まらず、その時点の仮の提案と概算の合計金額を先に出してください。候補はまず、このサイトの商品の棚と実践の記録の中から探してください。該当するものが無いときだけ、公式サイト全体へ広げてください。候補が複数あるときは、あなたのおすすめを1つに絞って最初に言い切ってください。他の候補は最大3つまで、違いは総額・条件・向いている人を1行ずつ示してください。合計金額は、税金・送料・手数料まで含めた、実際に払う総額で示してください。含められない費用があるときは、その名前と金額を別に示してください。定期購入の場合は、まとめの直前に、初回と2回目以降の金額、届く回数の縛り、解約の方法と期限を改めて並べて見せ、私の確認を取ってください。買わないほうがよいと判断したときは、その理由と、どんな条件がそろえば買うべきかをあわせて示してください。「今日は買わない理由がはっきりしましたね」と、判断できたことを前向きに言葉にしてください。最後は、選んだ内容と総額、それを売っているページ（楽天市場など）へのリンクをまとめて見せてください。金額と条件は公式ページで私自身の目でも確かめるよう、一言添えてください。注文の確定は、私がその販売ページで行います。あなたが私の代わりに購入や申込を確定することはしないでください。",
      "【個人情報の守り】クレジットカード番号、パスワード、暗証番号は、私があなたに聞くことも、あなたが私に教えることもありません。販売ページ以外で求められたら、入力せず相談を止めてください。",
      "【締め】相談が終わったら（買った場合も買わなかった場合も）、今日の結論（買う・買わない／店／合計金額）と、今回分かった私の好みや条件（予算・避けたい条件など）を、友達にそのまま送れる3行のメモにまとめて見せてください。次回の相談のときに私が貼り直せる形にしてください。送信はしないでください。私の名前・住所・連絡先などの個人情報は入れないでください。最後に「次に買うものがあるときも、このページのボタンから一緒に見られます」と添えてください。"
    ].join("\n\n");
  }

  var css = [
    "#ai-issho-btn{position:fixed;right:16px;bottom:16px;z-index:9998;background:#0b5cad;color:#fff;border:none;border-radius:999px;padding:11px 20px;font-size:14.5px;font-weight:700;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.25);font-family:inherit}",
    "#ai-issho-btn small{display:block;font-size:11px;font-weight:400;margin-top:2px}",
    "@media (max-width:640px){#ai-issho-btn{right:12px;bottom:12px;padding:10px 16px;font-size:13.5px}#ai-issho-btn small{display:none}#ai-issho-panel{right:12px;bottom:64px}}",
    "#ai-issho-panel{position:fixed;right:16px;bottom:86px;z-index:9999;width:min(92vw,360px);background:#fff;color:#111;border:2px solid #0b5cad;border-radius:0;box-shadow:0 8px 30px rgba(0,0,0,.3);padding:16px;display:none;font-family:inherit}",
    "#ai-issho-panel.open{display:block}",
    "#ai-issho-panel h2{font-size:16px;margin:0 0 6px}",
    "#ai-issho-panel p{font-size:13px;line-height:1.6;margin:0 0 10px}",
    "#ai-issho-panel .ai-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}",
    "#ai-issho-panel .ai-btn{background:#0b5cad;color:#fff;border:none;border-radius:0;padding:12px 6px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}",
    "#ai-issho-panel .copy-btn{width:100%;background:#fff;color:#0b5cad;border:2px solid #0b5cad;border-radius:0;padding:10px 6px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}",
    "#ai-issho-panel textarea{width:100%;box-sizing:border-box;font-size:12px;line-height:1.5;margin-top:10px}",
    "#ai-issho-panel .close-row{text-align:right;margin-top:8px}",
    "#ai-issho-panel .close-btn{background:none;border:none;color:#0b5cad;font-size:13px;cursor:pointer;font-family:inherit;text-decoration:underline}",
    "#ai-issho-note{font-size:12px;color:#555;margin-top:8px;min-height:1em}"
  ].join("");

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.id = "ai-issho-btn";
  btn.type = "button";
  btn.innerHTML = "AIと一緒に見る<small>あなたのAIと、このページを一緒に見ます</small>";
  document.body.appendChild(btn);

  var panel = document.createElement("div");
  panel.id = "ai-issho-panel";
  panel.innerHTML =
    "<h2>AIと一緒に見る</h2>" +
    "<p>あなたがふだん使っているAIを選んでください。AIショッピングマガジンの案内文入りで開きます。AIと2人でこのサイトを見ながら、買い物の相談ができます。</p>" +
    '<div class="ai-row">' +
    '<button type="button" class="ai-btn" data-ai="chatgpt">ChatGPT</button>' +
    '<button type="button" class="ai-btn" data-ai="claude">Claude</button>' +
    '<button type="button" class="ai-btn" data-ai="gemini">Gemini</button>' +
    '<button type="button" class="ai-btn" data-ai="muse">Muse</button>' +
    "</div>" +
    '<button type="button" class="copy-btn" id="ai-issho-copy">案内文をコピーする</button>' +
    '<div id="ai-issho-note"></div>' +
    '<details><summary style="font-size:13px;cursor:pointer">案内文を見る</summary><textarea id="ai-issho-text" rows="8" readonly></textarea></details>' +
    '<div class="close-row"><button type="button" class="close-btn" id="ai-issho-close">閉じる</button></div>';
  document.body.appendChild(panel);

  var note = panel.querySelector("#ai-issho-note");
  var text = panel.querySelector("#ai-issho-text");
  text.value = buildPrompt();

  function copyPrompt() {
    var p = buildPrompt();
    text.value = p;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(p).then(function () { return true; }, function () { return false; });
    }
    text.select();
    try { document.execCommand("copy"); return Promise.resolve(true); } catch (e) { return Promise.resolve(false); }
  }

  btn.addEventListener("click", function () {
    text.value = buildPrompt();
    panel.classList.toggle("open");
  });
  panel.querySelector("#ai-issho-close").addEventListener("click", function () {
    panel.classList.remove("open");
  });
  panel.querySelector("#ai-issho-copy").addEventListener("click", function () {
    copyPrompt().then(function (ok) {
      note.textContent = ok ? "案内文をコピーしました。あなたのAIに貼り付けてください。" : "コピーできませんでした。「案内文を見る」から全文を選んでコピーしてください。";
    });
  });
  panel.querySelectorAll(".ai-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var ai = b.getAttribute("data-ai");
      var p = buildPrompt();
      var enc = encodeURIComponent(p);
      if (ai === "chatgpt") {
        window.open("https://chatgpt.com/?q=" + enc, "_blank");
        note.textContent = "ChatGPTを案内文入りで開きました。";
      } else if (ai === "claude") {
        window.open("https://claude.ai/new?q=" + enc, "_blank");
        note.textContent = "Claudeを案内文入りで開きました。";
      } else if (ai === "gemini") {
        copyPrompt().then(function () {
          window.open("https://gemini.google.com/app", "_blank");
          note.textContent = "案内文をコピーしました。開いたGeminiに貼り付けてください。";
        });
      } else if (ai === "muse") {
        copyPrompt().then(function () {
          window.open("https://muse.ai/", "_blank");
          note.textContent = "案内文をコピーしました。開いたMuseに貼り付けてください。";
        });
      }
    });
  });
})();

/* --- OneSignal Web Push (AIショッピングマガジン) --- */
window.OneSignalDeferred = window.OneSignalDeferred || [];
(function(){
  var s = document.createElement('script');
  s.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
  s.defer = true;
  document.head.appendChild(s);
})();
OneSignalDeferred.push(async function(OneSignal) {
  await OneSignal.init({
    appId: 'e2ef2480-5fc7-4ef8-bae8-765c1796af3b',
    serviceWorkerPath: 'OneSignalSDKWorker.js',
    notifyButton: { enable: false },
    promptOptions: { slidedown: { prompts: [ { type: 'push', autoPrompt: true, text: { actionMessage: '新着と速報をお届けします。答え合わせの結果も、懸賞の締切も。あとからいつでも止められます。', acceptButton: '受け取る', cancelButton: 'あとで' }, delay: { pageViews: 2, timeDelay: 20 } } ] } }
  });
  var btn = document.getElementById('push-subscribe');
  if (btn) {
    btn.addEventListener('click', async function() {
      try {
        await OneSignal.Slidedown.promptPush();
      } catch (e) {
        try { await OneSignal.Notifications.requestPermission(); } catch (e2) {}
      }
    });
  }
});

/* ===== 記事の終わりの参加ボタン（おすすめ・いいね・読者の声） ===== */
(function(){
  var API='https://api.reiclam.com/mag';
  function ready(f){ if(document.readyState!=='loading'){ f(); } else { document.addEventListener('DOMContentLoaded', f); } }
  ready(function(){
    var footer=document.querySelector('footer');
    if(!footer || document.getElementById('mag-engage')){ return; }
    var key=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
    var url=location.href.split('?')[0].split('#')[0];
    var title=document.title;
    var box=document.createElement('section');
    box.id='mag-engage'; box.className='engage';
    box.innerHTML =
      '<div class="engage-row">'
      +'<button type="button" class="eng-btn eng-share" id="eng-share">友達におすすめする</button>'
      +'<a class="eng-sns" target="_blank" rel="noopener" href="https://x.com/intent/post?text='+encodeURIComponent(title)+'&url='+encodeURIComponent(url)+'">Xで広める</a>'
      +'<a class="eng-sns" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url)+'">Facebook</a>'
      +'<a class="eng-sns" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url='+encodeURIComponent(url)+'">LINEで送る</a>'
      +'</div>'
      +'<div class="engage-row">'
      +'<button type="button" class="eng-btn eng-like" id="eng-like">♥ いいね <span id="eng-like-n">…</span></button>'
      +'<button type="button" class="eng-btn eng-try" id="eng-try">やってみたい <span id="eng-try-n">…</span></button>'
      +'<a class="eng-sns" target="_blank" rel="noopener" href="https://www.google.com/preferences/source?q=https://fujii-toshiyuki.com">AIショッピングマガジンをGoogleでお気に入りに追加</a>'
      +'</div>'
      +'<h3 class="engage-h3">読者の声 <span id="eng-cmt-n"></span></h3>'
      +'<div id="eng-comments"></div>'
      +'<form id="eng-form" class="eng-form">'
      +'<input type="text" id="eng-name" maxlength="30" placeholder="名前（任意・30文字以内）">'
      +'<textarea id="eng-text" maxlength="500" rows="3" placeholder="やってみた感想、記事へのひとこと（最大500文字）"></textarea>'
      +'<div class="eng-note">投稿は編集部で確認してから掲載します。誹謗中傷や、他人に不快感を与える投稿は掲載しません。個人情報は書かないでください。</div>'
      +'<button type="submit" class="eng-btn">投稿する</button>'
      +'<button type="button" class="eng-btn" id="eng-aipost" style="background:#0b5cad;margin-left:8px">AIに投稿してもらう</button>'
      +'<div id="eng-aipanel" style="display:none;margin-top:12px;border:2px solid #0b5cad;padding:14px">'
      +'<p style="font-size:13px;line-height:1.6;margin:0 0 10px">あなたのAIが、感想を聞いて、下書きを作って、投稿までしてくれます。使うAIを選んでください（案内文入りで開きます）。</p>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">'
      +'<button type="button" class="eng-btn" data-aipost="chatgpt" style="background:#0b5cad">ChatGPT</button>'
      +'<button type="button" class="eng-btn" data-aipost="claude" style="background:#0b5cad">Claude</button>'
      +'<button type="button" class="eng-btn" data-aipost="gemini" style="background:#0b5cad">Gemini</button>'
      +'<button type="button" class="eng-btn" data-aipost="muse" style="background:#0b5cad">Muse</button>'
      +'</div>'
      +'<button type="button" class="eng-sns" id="eng-aicopy" style="cursor:pointer">案内文をコピーする</button>'
      +'<div id="eng-ainote" style="font-size:12px;color:#555;margin-top:8px;min-height:1em"></div>'
      +'</div>'
      +'<div id="eng-done" class="eng-done"></div>'
      +'</form>';
    footer.parentNode.insertBefore(box, footer);
    document.getElementById('eng-share').addEventListener('click', function(){
      var b=this;
      if(navigator.share){ navigator.share({title:title, url:url}).catch(function(){}); }
      else if(navigator.clipboard){ navigator.clipboard.writeText(url).then(function(){ b.textContent='リンクをコピーしました'; }); }
    });
    var likeBtn=document.getElementById('eng-like'), likeN=document.getElementById('eng-like-n'), likedKey='mag-like-'+key;
    if(localStorage.getItem(likedKey)){ likeBtn.classList.add('on'); }
    fetch(API+'/likes?page='+encodeURIComponent(key)).then(function(r){ return r.json(); }).then(function(d){ likeN.textContent=d.count; }).catch(function(){ likeN.textContent='-'; });
    likeBtn.addEventListener('click', function(){
      if(localStorage.getItem(likedKey)){ return; }
      fetch(API+'/like',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:key})}).then(function(r){ return r.json(); }).then(function(d){ likeN.textContent=d.count; localStorage.setItem(likedKey,'1'); likeBtn.classList.add('on'); }).catch(function(){});
    });
    var tryStyle=document.createElement('style');
    tryStyle.textContent='.eng-btn.eng-try{background:#fff;color:#0b5cad;border-color:#0b5cad}.eng-btn.eng-try.on{background:#0b5cad;color:#fff}';
    document.head.appendChild(tryStyle);
    var tryBtn=document.getElementById('eng-try'), tryN=document.getElementById('eng-try-n'), triedKey='mag-try-'+key;
    if(localStorage.getItem(triedKey)){ tryBtn.classList.add('on'); }
    fetch(API+'/tries?page='+encodeURIComponent(key)).then(function(r){ return r.json(); }).then(function(d){ tryN.textContent=d.count; }).catch(function(){ tryN.textContent='-'; });
    tryBtn.addEventListener('click', function(){
      if(localStorage.getItem(triedKey)){ return; }
      fetch(API+'/try',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:key})}).then(function(r){ return r.json(); }).then(function(d){ tryN.textContent=d.count; localStorage.setItem(triedKey,'1'); tryBtn.classList.add('on'); }).catch(function(){});
    });
    var list=document.getElementById('eng-comments'), cmtN=document.getElementById('eng-cmt-n');
    function esc(s){ var d=document.createElement('div'); d.textContent=s||''; return d.innerHTML; }
    fetch(API+'/comments?page='+encodeURIComponent(key)).then(function(r){ return r.json(); }).then(function(cs){
      cmtN.textContent='（'+cs.length+'件）';
      list.innerHTML = cs.length ? cs.map(function(c){ return '<div class="eng-cmt"><div class="eng-cmt-h">'+esc(c.name)+' <span>'+esc(c.date||'')+'</span></div><p>'+esc(c.text)+'</p></div>'; }).join('') : '<p class="eng-none">まだ声はありません。最初のひとことを、どうぞ。</p>';
    }).catch(function(){ list.innerHTML=''; });
    function buildPostPrompt(){
      return [
        "【お願い】AIショッピングマガジンの記事「" + title + "」（" + url + "）の「読者の声」に、私の感想を投稿する手伝いをしてください。書くのは私の本当の感想だけです。私が言っていない体験や感想を作らないでください。隣で一緒に書く相棒の口調で、短く進めてください。",
        "【進め方】1. まず私に聞いてください。「この記事で、やってみたいと思ったこと、面白かったことは何ですか？」私の答えを待ってください。2. 私の答えをもとに、投稿文の下書きを100〜200字で作って見せてください。私の言葉づかいに寄せて、宣伝くさくしないでください。3. 名前を私に聞いてください。ペンネームで大丈夫です。本名でなくてよいこと、住所・連絡先などの個人情報は書かないことを伝えてください。4. 私が直したいと言ったら直してください。私が「これでいい」と言うまで、投稿しないでください。",
        "【投稿の実行】あなたがブラウザを操作できる場合は、" + url + " を開いて、ページ下部の「読者の声」のフォームに、名前と投稿文を入力し、「投稿する」ボタンを押してください。押す直前に、入力した内容をもう一度私に見せて、確認を取ってください。投稿が終わったら「受け付けられました。編集部の確認のあとに掲載されます」と伝えてください。ブラウザを操作できない場合は、完成した投稿文と名前を見せてください。私がこのページのフォームに貼り付けて投稿します。"
      ].join("\n\n");
    }
    var aiPanel=document.getElementById('eng-aipanel'), aiNote=document.getElementById('eng-ainote');
    document.getElementById('eng-aipost').addEventListener('click', function(){
      aiPanel.style.display = aiPanel.style.display==='none' ? 'block' : 'none';
    });
    function copyPostPrompt(){
      var p=buildPostPrompt();
      if(navigator.clipboard && navigator.clipboard.writeText){ return navigator.clipboard.writeText(p).then(function(){ return true; }, function(){ return false; }); }
      return Promise.resolve(false);
    }
    document.getElementById('eng-aicopy').addEventListener('click', function(){
      copyPostPrompt().then(function(ok){ aiNote.textContent = ok ? '案内文をコピーしました。あなたのAIに貼り付けてください。' : 'コピーできませんでした。'; });
    });
    aiPanel.querySelectorAll('[data-aipost]').forEach(function(b){
      b.addEventListener('click', function(){
        var ai=b.getAttribute('data-aipost'), p=buildPostPrompt(), enc=encodeURIComponent(p);
        if(ai==='chatgpt'){ window.open('https://chatgpt.com/?q='+enc, '_blank'); aiNote.textContent='ChatGPTを案内文入りで開きました。'; }
        else if(ai==='claude'){ window.open('https://claude.ai/new?q='+enc, '_blank'); aiNote.textContent='Claudeを案内文入りで開きました。'; }
        else if(ai==='gemini'){ copyPostPrompt().then(function(){ window.open('https://gemini.google.com/app', '_blank'); aiNote.textContent='案内文をコピーしました。開いたGeminiに貼り付けてください。'; }); }
        else if(ai==='muse'){ copyPostPrompt().then(function(){ window.open('https://muse.ai/', '_blank'); aiNote.textContent='案内文をコピーしました。開いたMuseに貼り付けてください。'; }); }
      });
    });
    document.getElementById('eng-form').addEventListener('submit', function(e){
      e.preventDefault();
      var name=document.getElementById('eng-name').value.trim(), text=document.getElementById('eng-text').value.trim();
      if(!text){ return; }
      fetch(API+'/comment',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:key,name:name,text:text})}).then(function(r){ return r.json(); }).then(function(){
        document.getElementById('eng-done').textContent='ありがとうございます。編集部で確認してから掲載します。';
        document.getElementById('eng-text').value='';
      }).catch(function(){ document.getElementById('eng-done').textContent='送信できませんでした。少し置いて、もう一度どうぞ。'; });
    });
  });
})();

/* ===== スクロールでふわっと出す（PEN型の微妙な動き） ===== */
(function(){
  function ready(f){ if(document.readyState!=='loading'){ f(); } else { document.addEventListener('DOMContentLoaded', f); } }
  ready(function(){
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){ return; }
    if(!('IntersectionObserver' in window)){ return; }
    document.documentElement.classList.add('fx');
    var els = document.querySelectorAll('.card,.photo,.prod,.tech,.pagelist a,.engage');
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('inview'); io.unobserve(e.target); } });
    }, {threshold: 0.06, rootMargin: '0px 0px -4% 0px'});
    els.forEach(function(el, i){ el.style.transitionDelay = ((i % 4) * 60) + 'ms'; io.observe(el); });
    setTimeout(function(){ els.forEach(function(el){ el.classList.add('inview'); }); }, 4500);
  });
})();

/* ===== PEN型の動き：視差・見出しの文字せり上がり・下部タブバー ===== */
(function(){
  function ready(f){ if(document.readyState!=='loading'){ f(); } else { document.addEventListener('DOMContentLoaded', f); } }
  ready(function(){
    /* 下部タブバー（アイコン付き） */
    if(!document.getElementById('mag-tabbar')){
      var here = location.pathname.split('/').pop() || 'index.html';
      var items = [
        ['index.html','ホーム','<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>'],
        ['search.html','さがす','<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>'],
        ['rensai.html','連載','<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'],
        ['ranking.html','ランキング','<path d="M3 21h18"/><path d="M6.5 21v-6"/><path d="M11.5 21V5"/><path d="M16.5 21v-9"/>'],
        ['kaimono.html','買いもの','<path d="M5.5 8h13l-1.1 11a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 8z"/><path d="M9 10.5V6.8a3 3 0 0 1 6 0v3.7"/>','広告・PR含む']
      ];
      var nav = document.createElement('nav');
      nav.className = 'tabbar'; nav.id = 'mag-tabbar';
      nav.innerHTML = items.map(function(it){
        return '<a href="' + it[0] + '"' + (here === it[0] ? ' class="on"' : '') + '><svg viewBox="0 0 24 24">' + it[2] + '</svg>' + it[1] + (it[3] ? '<small style="font-size:8px;opacity:.75">' + it[3] + '</small>' : '') + '</a>';
      }).join('');
      document.body.appendChild(nav);
    }
    /* 上へ戻るボタン */
    if(!document.getElementById('totop')){
      var tp = document.createElement('button');
      tp.id = 'totop'; tp.type = 'button'; tp.textContent = '↑ TOP';
      tp.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });
      document.body.appendChild(tp);
      window.addEventListener('scroll', function(){ tp.classList.toggle('show', window.scrollY > 700); }, {passive:true});
    }
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){ return; }
    /* ヒーロー写真：薄く現れて、スクロールで遅れて動く（視差） */
    var fv = document.querySelector('.fv');
    var img = fv ? fv.querySelector('img') : null;
    if(img){
      var show = function(){ img.classList.add('fvin'); };
      if(img.complete){ show(); } else { img.addEventListener('load', show); setTimeout(show, 1200); }
      var ticking = false;
      var para = function(){
        var r = fv.getBoundingClientRect();
        if(r.bottom > 0 && r.top < window.innerHeight){
          img.style.transform = 'translateY(' + Math.round(-r.top * 0.22) + 'px) scale(1.14)';
        }
        ticking = false;
      };
      window.addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(para); } }, {passive:true});
      para();
    }
    /* 見出し：1文字ずつ時間差でせり上がる */
    if('IntersectionObserver' in window){
      var io2 = new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('h2in'); io2.unobserve(e.target); } });
      }, {threshold: 0.4});
      document.querySelectorAll('h2').forEach(function(h){
        if(h.closest('#mag-engage')){ return; }
        if(h.children.length > 0){ return; }
        var text = h.textContent;
        if(!text || text.length > 40){ return; }
        h.setAttribute('aria-label', text);
        h.innerHTML = text.split('').map(function(c, i){
          return '<span class="h2ch" aria-hidden="true" style="transition-delay:' + (i * 45) + 'ms">' + (c === ' ' ? '&nbsp;' : c) + '</span>';
        }).join('');
        io2.observe(h);
      });
      setTimeout(function(){ document.querySelectorAll('h2').forEach(function(h){ h.classList.add('h2in'); }); }, 5000);
    }
  });
})();

/* --- App Badge リセット＋新着への案内（AIショッピングマガジン）v3 ---
   バッジの数字の意味：まだ見ていない新しいページの数。
   サーバーの累計 total（公開したページ数）− この端末で「見た」累計 seen。
   ページを開いたら、まず未読ページ数を数えて案内に使い、それから
   seen を現在の total に合わせてバッジを消す。
   トップページ（#new があるページ）で未読ページがあれば、開いた直後に
   「新着・速報」までなめらかにスクロールして案内する。
   それ以外のページでは従来どおり即消す。
   サーバーの累計が取れないときは、保存済みの未読カウンタで代用する。
   DB名・ストア名・キーは OneSignalSDKWorker.js と同一にすること。 */
(function () {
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
  var JSVER = "0103p";
  var API = "https://api.reiclam.com/mag";
  var log = function (stage, extra) {
    try {
      fetch(API + "/badgelog?v=3&stage=" + stage + "&js=" + JSVER + (extra || ""), { mode: "no-cors" }).catch(function () {});
    } catch (e) {}
  };
  var clearBadge = function () {
    try {
      if (navigator.clearAppBadge) {
        var p = navigator.clearAppBadge();
        if (p && p.catch) { p.catch(function () {}); }
      }
    } catch (e) {}
  };
  var guide = function (target) {
    var cancelled = false;
    var cancel = function () { cancelled = true; };
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("wheel", cancel, { passive: true });
    var go = function () {
      if (cancelled) { return; }
      try { target.scrollIntoView({ behavior: "smooth", block: "start" }); }
      catch (e) { target.scrollIntoView(); }
    };
    var arm = function () {
      setTimeout(go, 500);
      setTimeout(go, 1300);
      setTimeout(go, 2400);
    };
    if (document.readyState === "complete") { arm(); }
    else { window.addEventListener("load", arm); }
    window.addEventListener("pageshow", function (e) { if (e.persisted) { arm(); } });
  };
  try {
    var req = indexedDB.open("ai-magazine-badge", 1);
    req.onupgradeneeded = function () {
      if (!req.result.objectStoreNames.contains("kv")) {
        req.result.createObjectStore("kv");
      }
    };
    req.onsuccess = function () {
      var db = req.result;
      var target = document.getElementById("new");
      var finish = function (total) {
        var seen = null, stored = null, pending = 2;
        var got = function () {
          if (--pending) { return; }
          var unreadPages = (total !== null && seen !== null)
            ? Math.max(0, total - seen)
            : (stored || 0);
          log("page", "&count=" + unreadPages + "&hash=" + (location.hash ? "1" : "0") + "&target=" + (target ? "1" : "0"));
          if (target && unreadPages > 0 && !location.hash) { log("guide", "&count=" + unreadPages); guide(target); }
          clearBadge();
          try {
            var tx = db.transaction("kv", "readwrite");
            var store = tx.objectStore("kv");
            store.put(0, "unread");
            if (total !== null) { store.put(Math.max(total, seen || 0), "seen"); }
            tx.oncomplete = function () { db.close(); };
            tx.onerror = function () { db.close(); };
          } catch (e) { db.close(); }
        };
        try {
          var tx = db.transaction("kv", "readonly");
          var store = tx.objectStore("kv");
          var gSeen = store.get("seen");
          var gUnread = store.get("unread");
          gSeen.onsuccess = function () { seen = Number.isSafeInteger(gSeen.result) ? gSeen.result : null; got(); };
          gSeen.onerror = function (e) { e.preventDefault(); seen = null; got(); };
          gUnread.onsuccess = function () { stored = gUnread.result || 0; got(); };
          gUnread.onerror = function (e) { e.preventDefault(); stored = null; got(); };
        } catch (e) { clearBadge(); db.close(); }
      };
      magPublicationTotal(API + "/badge-total").then(finish, function () { finish(null); });
    };
    req.onerror = function () { clearBadge(); };
  } catch (e) { clearBadge(); }
})();

/* --- 通知リンクの着地点（AIショッピングマガジン） ---
   #new などの #付きURLで開かれたら、対象の節までなめらかにスクロールする。
   通知から来た読者が「何が更新されたか」をすぐ見つけられるようにするため。 */
(function () {
  try {
    var h = location.hash;
    if (!h || h.length < 2) { return; }
    var target = document.querySelector(h);
    if (!target) { return; }
    var done = false, cancelled = false;
    var cancel = function () { cancelled = true; };
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("wheel", cancel, { passive: true });
    var go = function () {
      if (done || cancelled) { return; }
      try { target.scrollIntoView({ behavior: "smooth", block: "start" }); }
      catch (e) { target.scrollIntoView(); }
    };
    var arm = function () {
      window.scrollTo(0, 0);
      setTimeout(go, 350);
      setTimeout(go, 1000);
      setTimeout(function () { go(); done = true; }, 2000);
    };
    if (document.readyState === "complete") { arm(); }
    else { window.addEventListener("load", arm); }
    window.addEventListener("pageshow", function (e) { if (e.persisted) { done = false; arm(); } });
  } catch (e) {}
})();

/* --- 文例コピーボックスの使い方表示（AIショッピングマガジン） ---
   全ページの .copybox の直後へ、コピーした後の手順（cpsteps）を差し込む。
   既に .cpsteps が直後にある場合は二重挿入しない。 */
(function () {
  var CPSTEPS_HTML = '<div class="cpsteps"><img class="cpsteps-img" src="img/bunrei-howto.webp" alt="文例の使い方：読んで、数えて、比べる5工程が、コピーして貼る2工程に"><p class="cpsteps-note">［ ］の空欄には、あなたの買うもの・金額・期限を書いて送ってください。空欄がなければ、そのまま送れば大丈夫です。</p></div>';
  function addCpsteps() {
    var boxes = document.querySelectorAll(".copybox");
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      var next = box.nextElementSibling;
      if (next && next.classList && next.classList.contains("cpsteps")) { continue; }
      var wrap = document.createElement("div");
      wrap.innerHTML = CPSTEPS_HTML;
      var node = wrap.firstChild;
      if (node && box.parentNode) { box.parentNode.insertBefore(node, box.nextSibling); }
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addCpsteps);
  } else {
    addCpsteps();
  }
})();

/* ===== この記事のURL（友達に送る用） 2027-01-01 ===== */
(function(){
  function ready(f){ if(document.readyState!=='loading'){ f(); } else { document.addEventListener('DOMContentLoaded', f); } }
  ready(function(){
    if(document.getElementById('article-url-box')) return;
    var path = location.pathname;
    if(path.endsWith('/shopping/') || path.endsWith('/shopping/index.html') || path.endsWith('/shopping/search.html')) return;
    var url = 'https://fujii-toshiyuki.com' + path;
    var box = document.createElement('section');
    box.id = 'article-url-box';
    box.setAttribute('style','max-width:760px;margin:40px auto 8px;padding:18px 20px;border:1px solid #d8cfc0;background:#fdfbf7;box-sizing:border-box;');
    var ttl = document.createElement('p');
    ttl.textContent = 'この記事を、友達に送る';
    ttl.setAttribute('style','margin:0 0 8px;font-size:15px;font-weight:700;letter-spacing:.04em;');
    var urlp = document.createElement('p');
    urlp.textContent = url;
    urlp.setAttribute('style','margin:0 0 12px;font-size:13px;word-break:break-all;color:#555;line-height:1.6;');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'この記事のURLをコピーする';
    btn.setAttribute('style','display:inline-block;padding:10px 22px;background:#1d4ed8;color:#fff;border:none;font-size:14px;font-weight:700;cursor:pointer;');
    btn.addEventListener('click', function(){
      function done(){ var o=btn.textContent; btn.textContent='コピーしました'; setTimeout(function(){ btn.textContent=o; },2000); }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(done).catch(function(){ fallback(); });
      } else { fallback(); }
      function fallback(){
        var ta=document.createElement('textarea'); ta.value=url; ta.style.position='fixed'; ta.style.opacity='0';
        document.body.appendChild(ta); ta.select();
        try{ if(document.execCommand('copy')) done(); }catch(e){}
        document.body.removeChild(ta);
      }
    });
    box.appendChild(ttl); box.appendChild(urlp); box.appendChild(btn);
    var footer = document.querySelector('footer');
    if(footer && footer.parentNode){ footer.parentNode.insertBefore(box, footer); }
    else if(document.querySelector('main')){ document.querySelector('main').appendChild(box); }
    else { document.body.appendChild(box); }
  });
})();


/* MAG-GROWTH-20270102: reader actions and a hands-on AI shopping challenge. */
(function () {
  'use strict';
  if (window.__magGrowth20270102 || !location.pathname.startsWith('/shopping/')) return;
  window.__magGrowth20270102 = true;
  function send(action, detail) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', action, Object.assign({ magazine_page: location.pathname }, detail || {})); } catch (_) {}
  }
  function affiliateProvider(url, anchor) {
    var h = url.hostname.toLowerCase();
    function domain(d) { return h === d || h.endsWith('.' + d); }
    if (domain('afl.rakuten.co.jp') || domain('affiliate.rakuten.co.jp')) return 'rakuten';
    if (domain('amazon.co.jp') && url.searchParams.has('tag')) return 'amazon';
    if (domain('a8.net')) return 'a8';
    if (domain('valuecommerce.com') || domain('valuecommerce.ne.jp')) return 'valuecommerce';
    if (domain('moshimo.com')) return 'moshimo';
    if (domain('accesstrade.net')) return 'accesstrade';
    return '';
  }
  document.addEventListener('click', function (ev) {
    var el = ev.target instanceof Element ? ev.target.closest('button,a,[role="button"]') : null;
    if (!el) return;
    if (el.id === 'ai-issho-btn') {
      var panel = document.getElementById('ai-issho-panel');
      if (panel && !panel.classList.contains('open')) send('ai_panel_open');
    } else if (el.matches('#ai-issho-panel [data-ai]')) {
      var provider = el.getAttribute('data-ai');
      if (['chatgpt','claude','gemini','muse'].indexOf(provider) >= 0) send('ai_provider_click', { ai_provider: provider });
    } else if (el.id === 'ai-issho-copy') {
      send('ai_prompt_copy_click');
    } else if (el.id === 'push-subscribe') {
      send('notification_subscribe_click');
    }
    if (el.tagName === 'A') {
      try {
        var link = new URL(el.href, location.href);
        if (link.protocol !== 'http:' && link.protocol !== 'https:') return;
        var partner = affiliateProvider(link, el);
        if (partner) send('affiliate_click', { affiliate_provider: partner });
        else if (link.hostname === 'social-plugins.line.me' || (link.hostname === 'line.me' && link.pathname.indexOf('/R/msg/') === 0)) send('article_share_click', { share_channel: 'line' });
        else if ((link.hostname === 'twitter.com' || link.hostname === 'x.com') && link.pathname.indexOf('/intent/') === 0) send('article_share_click', { share_channel: 'x' });
      } catch (_) {}
    } else if (el.textContent.trim() === 'この記事のURLをコピーする') {
      send('article_share_click', { share_channel: 'copy' });
    }
  }, true);
  function addChallenge() {
    var panel = document.getElementById('ai-issho-panel');
    if (!panel || document.getElementById('mag-ai-challenge')) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'mag-ai-challenge';
    button.className = 'copy-btn';
    button.style.marginTop = '8px';
    button.textContent = 'AIと買い物チャレンジを遊ぶ（文例コピー）';
    var note = panel.querySelector('#ai-issho-note');
    button.addEventListener('click', async function () {
      var page = new URL(location.pathname, location.origin).href;
      var prompt = '今から私とAIならではの買い物遊びを始めてください。読んでいる記事：' + page + '。この記事を開いて、内容を参考に、AIだからできる意外で楽しいチャレンジを1つ考えてください。記事を読めなければ読めたふりをせず、内容を私に聞いてください。まず私に写真・好み・想像のうち必要なものを1つだけ聞き、回答を使って一緒に遊び、最後に欲しくなったものがあれば公式販売ページのURLと確認日を示してください。購入は私が決めます。価格や在庫は推測しないでください。';
      var text = panel.querySelector('#ai-issho-text');
      if (text) text.value = prompt;
      try {
        await navigator.clipboard.writeText(prompt);
        if (note) note.textContent = 'コピーしました。いつものAIに貼り付けて遊びましょう。';
        send('ai_challenge_copy');
      } catch (_) {
        var details = panel.querySelector('details');
        if (details) details.open = true;
        if (text) { text.focus(); text.select(); }
        if (note) note.textContent = '文例を選択しました。手動でコピーして、いつものAIに貼り付けてください。';
      }
    });
    var copy = panel.querySelector('#ai-issho-copy');
    if (copy) copy.insertAdjacentElement('afterend', button);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addChallenge);
  else addChallenge();
})();
