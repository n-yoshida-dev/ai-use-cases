# 会話の文脈を、次に読む本へつなぐ

![ふだんの会話を非公開コンテキストへ溜め、読書は話しかけて記録し、週1回その2つと今週の会話を読んで本ごとに点数を付け、本棚サイトで次の1冊を見る全体図](cover.png)

ChatGPTが毎週、会話から長期的に必要な差分をpersonal-ai-contextへ整理する。読書レビューでは、ChatGPTがpersonal-ai-context・参照できる最近の会話・reading-logの読書記録を合わせて、次に読む本を判断する。本ごとの点数は、課題への貢献30・緊急性25・先送り損失20・実践可能性15・読書効率10の5項目の合計100点（reading-logで公開している基準）。

| 正本・処理 | 担うこと |
| --- | --- |
| personal-ai-context（非公開） | 目標・判断基準・継続的な制約。ChatGPTが会話の差分で毎週更新し、どのAIも最新mainを読む |
| reading-log（公開） | 本、進捗、本人の感想、読後アクション、読む順位、週次レビュー |
| ChatGPTの週次読書レビュー | 両方の正本と取得できた会話を参照。reading_order・レビューをreading-logへ反映 |
| GitHub Pages・本人 | 本棚と「次に読む」を見て読む。進捗・感想を会話経由で再びreading-logへ記録 |

**読書レビューからpersonal-ai-contextへは書き戻さない。** 非公開情報は判断材料にとどめ、公開する順位の理由は必要な範囲で一般化して書く。会話全文は公開しない。

定例の更新はChatGPTの週1回だけで、書き込む直前に最新mainを確認する。2026-10-30まではClaude.aiの会話からも週1回更新していたが、Claude.aiではほとんど会話しないため止めた（本人の判断。Claude側の定期実行は無効にしたことを設定で確認）。読書レビューは、同じ週のコンテキスト更新が終わるのを待って動く連鎖ではなく、実行したときに取得できる最新の状態を使う。

連携の仕様と、ChatGPT側で設定が有効なことは確認した。毎回保存に成功しているかと、推薦の効果は検証していない。

<details>
<summary>中で動く3つの仕組みの図を見る</summary>

![本人と ChatGPT の会話を、毎週日曜に ChatGPT が整理して非公開の置き場に書き足す図](part-context.png)

![本人が話した進捗と感想を ChatGPT が読書記録に書き、本棚サイトに出る図](part-record.png)

![読書記録・非公開の置き場・今週の会話を ChatGPT が読んで本を採点し、本棚のサイトから次の 1 冊が本人に届く図](part-review.png)

</details>

<details>
<summary>週1回の振り返りの手順の流れ図を見る</summary>

![毎週日曜20:30にChatGPTが読書記録・非公開の置き場・今週の会話を読み、候補の本を5項目100点で採点し、点数をもとに次の1冊を決めて点数と振り返りをreading-logに書き、本棚サイトの「次に読む」から本人が次の1冊を採るか決める流れ](flow-review.png)

</details>

関連する個別ケース：[定期レビュー](../../cases/scheduled-reviews/)  
外部の正本：[reading-log](https://github.com/n-yoshida-dev/reading-log) ／ personal-ai-context（非公開のためリンクなし）

[全体構成一覧](../README.md) ／ [トップ](../../README.md)
