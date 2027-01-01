# 仕組み全体から見る

個別ケースの図は各作業を説明し、この一覧の図は複数の入力経路・AI・正本・人間の判断のつながりを説明します。

<a href="overview/"><img src="overview/cover.png" width="420" alt="入口からAI、置き場、出す物、本人までのデータの流れを1枚にした全体図"></a>

**[AIに任せている仕組みの全体図](overview/)**

| 日々のタスク管理 | 文脈と読書の循環 | 横断タスクボード |
| --- | --- | --- |
| [![Todoistを中心とする全体像](daily-task-hub/cover.png)](daily-task-hub/) | [![コンテキストと読書の全体像](context-reading-loop/cover.png)](context-reading-loop/) | [![今日やる順をまとめるボードの全体像](cross-task-board/cover.png)](cross-task-board/) |
| [複数の入力 → Todoist → 整理 → 実行](daily-task-hub/) | [会話 → 文脈と読書記録 → レビュー → 読書](context-reading-loop/) | [タスク・予定・リポジトリ → ボード → 実行](cross-task-board/) |

| 欲しい物から購入まで | 記事のネタから投稿まで |
| --- | --- |
| [![ChatGPTが調べて比べた欲しい物をNotionに登録し、Claude Codeが買う月を計画画面に出し、ChatGPTのメルカリプラグインがお買い得を提案する図](shopping-plan/cover.png)](shopping-plan/) | [![材料をClaude Codeがまとめ、Gemini 4 Neonが書き、Claudeが中身を見て、Neonが直して、記事をnoteとQiitaに、投稿をXとThreadsに出す図](article-writing/cover.png)](article-writing/) |
| [欲しい物 → Notion → 点数・値段・セール → 買う月](shopping-plan/) | [ネタ → 書くAI → 確かめるAI → note・Qiita・X](article-writing/) |

矢印は情報・判断の流れです。すべての処理が自動で連続実行されることを意味しません。確認範囲と未確認の連携は各ページとmeta.yamlに記載しています。

[個別ケースへ戻る](../README.md)
