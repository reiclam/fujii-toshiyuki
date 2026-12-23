# 藤井俊行 個人ホームページ（fujii-toshiyuki.com）

藤井俊行｜エージェントコマース研究家の公式サイト。デザインはプレビュー案B（活動台帳型／神田型、Space slug `teng-jing-jun-xing-ge-ren-saito-dezain5an-purebiyu`）を正本として本番化したもの。

## 表記ルール（最優先）

- **J-FEC理事長は未登記・未発表（2026-12-23 藤井さんの訂正）。** 登記されたことを確認できるまで、このサイトにもプレビューにも「理事長」と書かない。J-FECへの言及自体を入れていない。登記確認後に初めて追加する。
- 法人サイト代表プロフィール（https://www.reiclam.com/pages/profile ）の表記を超える言い方はしない。
- テレビ出演歴などの実績は創作しない。数字は出典のある実測だけ。
- 個人の住所・電話番号・メールアドレスは載せない。窓口はレイクラム経由のみ。

## 構成

- `index.html` — トップ1ページ構成（マストヘッド／ヒーロー／活動の記録／セミナー・イベント／書籍・出版物／プロフィール／出演・講演のご相談／フッター）
- `assets/fujii_bust.jpg` — ヒーロー写真（実物、上半身）
- `assets/fujii_full.jpg` — プロフィール写真（実物、全身）
- `CNAME` — fujii-toshiyuki.com
- `robots.txt` / `sitemap.xml` / `.nojekyll`

## 公開手順（ドメイン登録完了の連絡を受けてから）

1. GitHubにリポジトリを作成し、このフォルダの中身をそのまま push する（他のレイクラムサイトと同じ GitHub Pages 方式。push はリポジトリ専用鍵＋ssh.github.com:443＋ProxyCommand の既存手順）。
2. リポジトリ設定で GitHub Pages を有効化し、カスタムドメインに `fujii-toshiyuki.com` を設定する（CNAME ファイルは同梱済み）。
3. ドメインの DNS に GitHub Pages 向けレコードを設定する：
   - ルート（fujii-toshiyuki.com）: A レコード 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
   - www: CNAME を GitHub Pages のホスト名へ
4. HTTPS 証明書の発行を確認し、https://fujii-toshiyuki.com/ が開けることを実画面で確認する（PC幅・スマホ幅、OGP表示、リンク到達）。

## 公開後の工程（完了条件）

5. **法人サイトの代表プロフィールページ（https://www.reiclam.com/pages/profile ）から、この個人ホームページ（https://fujii-toshiyuki.com/ ）へのリンクを追加する。** Shopify 管理画面でプロフィールページ本文にリンクを入れ、公開ページで実際にリンクが表示され、個人HPへ遷移できることを確認して初めて完了とする。
6. 個人HP側のフッターには法人サイトへのリンクを設置済み（相互リンク）。
