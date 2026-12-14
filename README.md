# ナース働き方ラボ（静的サイト）

AI×アフィリエイト1日5,000円事業（goal ai-1-5-000）の本命導線。看護師の転職・働き方に特化。
公開（GitHub push）は未実施。2026-12-14構築。

## 構成
- index.html：働き方診断（3問タップ、結果で相談先タイプ提示）
- compare.html：転職エージェント比較（レバウェル看護／MCナースネット／マイナビ看護師）
- articles/yakin-teate.html：夜勤手当の計算方法と相場（計算ツール付き）
- articles/nikoutai-sankoutai.html：二交代・三交代比較
- articles/agent-tsukaikata.html：エージェント登録前の注意点と使い方
- articles/hokkaido-kyujin.html：北海道の求人の探し方
- about.html / privacy.html
- assets/style.css / assets/app.js、sitemap.xml、robots.txt

## アフィリエイトリンク差し替え手順
CTAは現在、各公式サイトへの通常リンク。提携承認後、HTML内の
`<!-- AFFILIATE-CTA:<key> ... -->` コメント直後の `<a data-affiliate="<key>">` の href を
アフィリエイトリンクに差し替える。key は levawell / mc / mynavi。
差し替え箇所は `grep -rn "data-affiliate" .` で一覧できる。

## 公開前にやること（未確認事項）
1. 独自ドメイン確定後、canonical / OGP / sitemap.xml / robots.txt の `https://willing8.github.io/nurse-hatarakikata-lab` を実ドメインに置換。
2. ASP提携承認後、上記手順でCTAリンクを差し替え。提携条件（掲載可否・表記指定）を各プログラムで確認。
3. アクセス解析を導入する場合は privacy.html にツール名を明記。
4. 問い合わせ先（メール等）の設置要否を決定。現状は未設置。
5. 夜勤手当の数値は日本看護協会「2025年病院看護実態調査報告書」の引用値（2026-12-14確認）。報告書PDF本文との最終照合を公開前に行う。
6. 求人数など変動する数字は意図的に断定していない。追加する場合は出典と確認日を付ける。

## 編集方針
- 運営者は匿名（現役看護師21年目、集中治療・心臓血管外科の経験のみ開示）。勤務先・居住地の特定情報は書かない。
- 体験していない口コミ・体験談は書かない。数字・制度は公式出典＋確認日。
- 全ページ上部にPR表記（ステマ規制対応）。
