# AI Use Cases

ChatGPT・Claude.aiのチャット／Work／スケジュールで、AIへ任せる作業と人間の判断を設計した事例集。Claude Codeのルーティンと、Claude Codeの会話で続けている運用も含みます。図から概要をつかみ、気になるケースへ進めます。

## 全体図

<a href="systems/overview/"><img src="systems/overview/cover.png" width="420" alt="入口からAI、置き場、出す物、本人までのデータの流れを1枚にした全体図"></a>

**[AIに任せている仕組みの全体図](systems/overview/)**

紹介資料（1 ファイルの Web ページ）：[AIに任せていること.html](docs/AIに任せていること.html)。開いた画面の右上にある「Download raw file」で保存し、保存したファイルをブラウザで開く。

## 仕組み全体

| 日々のタスク管理 | 文脈と読書の循環 | 横断タスクボード |
| --- | --- | --- |
| [![Todoistへ集まる入力と毎日の整理](systems/daily-task-hub/cover.png)](systems/daily-task-hub/) | [![複数AI・コンテキスト・読書の連携](systems/context-reading-loop/cover.png)](systems/context-reading-loop/) | [![タスク・予定・リポジトリの作業を1枚のボードへ](systems/cross-task-board/cover.png)](systems/cross-task-board/) |
| **[メール・音声・手入力から実行へ](systems/daily-task-hub/)** | **[会話の文脈を次に読む本へつなぐ](systems/context-reading-loop/)** | **[今日やることを1枚のボードにまとめる](systems/cross-task-board/)** |

| 欲しい物から購入まで | 記事のネタから投稿まで |
| --- | --- |
| [![ChatGPTが調べて比べた欲しい物をNotionに登録し、Claude Codeが買う月を計画画面に出し、ChatGPTのメルカリプラグインがお買い得を提案する図](systems/shopping-plan/cover.png)](systems/shopping-plan/) | [![材料をClaude Codeがまとめ、Gemini 4 Neonが書き、Claudeが中身を見て、Neonが直して、記事をnoteとQiitaに、投稿をXとThreadsに出す図](systems/article-writing/cover.png)](systems/article-writing/) |
| **[欲しい物はNotionの1つの一覧に、買う月は値段とセールから決める](systems/shopping-plan/)** | **[書くAIと確かめるAIを分けて、記事と投稿を出す](systems/article-writing/)** |

[全体構成の一覧](systems/README.md)

## 個別ケース

| GUI作業の委譲 | 定期レビューの自動化 | 毎朝のメール仕分け |
| --- | --- | --- |
| [![YouTube整理の仕組み](cases/youtube-playlist-cleanup/cover.png)](cases/youtube-playlist-cleanup/) | [![定期レビューの仕組み](cases/scheduled-reviews/cover.png)](cases/scheduled-reviews/) | [![メール仕分けの仕組み](cases/daily-email-triage/cover.png)](cases/daily-email-triage/) |
| **[YouTubeマイリスト整理](cases/youtube-playlist-cleanup/)** | **[スケジュールによる定期レビュー](cases/scheduled-reviews/)** | **[毎朝のメール仕分け](cases/daily-email-triage/)** |
| AIが棚卸し・分類・操作を担当。人間が整理方針を決める。 | AIが定期的に情報を確認・分析。人間が方針と次の行動を決める。 | AIが毎朝メールを読んで仕分け・通知。人間が判定基準を決め、対応する。 |
| 整理の完了は本人の申告／件数・変更前後は未確認 | 現行設定と、直近の完了記録・保存の報告を確認／成果物の独立した検証と効果測定は未実施 | 設定・出力を確認／判定の正確さと効果は未測定 |

| 毎朝のタスク整理 | ブックマークの整理 | 買い物の計画 |
| --- | --- | --- |
| [![Todoist整理の仕組み](cases/daily-todoist-triage/cover.png)](cases/daily-todoist-triage/) | [![保存から活用への仕組み](cases/bookmark-to-action/cover.png)](cases/bookmark-to-action/) | [![買い物計画の仕組み](cases/allowance-shopping-plan/cover.png)](cases/allowance-shopping-plan/) |
| **[毎朝のTodoist整理](cases/daily-todoist-triage/)** | **[ブックマークを使える情報へ](cases/bookmark-to-action/)** | **[お小遣いの買い物計画](cases/allowance-shopping-plan/)** |
| AIがInboxの分類・期限・順序を整理。人間が優先度と除外範囲を決める。 | AIが分類・移行。人間が保存先・例外・使う情報を決める。 | AIが欲しいものを読み、積立を分けた計画を画面に出す。人間が入力と順番を決める。 |
| 現行設定・直近の完了記録と更新検証の報告を確認／結果の独立検証・効果測定は未実施 | 初回の整理を確認／定期の実行は停止中で、気づいたときに依頼 | 試作・改善中。初回の画面を確認／効果は未測定 |

| 横断のスケジュール | 商品比較の記録 | 記事の執筆と投稿 |
| --- | --- | --- |
| [![横断タスクボードで今日やる順を決める仕組み](cases/daily-cross-task-board/cover.png)](cases/daily-cross-task-board/) | [![会話から商品メモと購入判断ノートを整理する仕組み](cases/shopping-decision-notes/cover.png)](cases/shopping-decision-notes/) | [![本人の答えをもとにGemini 4 Neonが下書きを書き、Claudeが中身を見て、Neonが直して公開する仕組み](cases/article-drafting-workflow/cover.png)](cases/article-drafting-workflow/) |
| **[横断タスクボードで今日やる順を決める](cases/daily-cross-task-board/)** | **[商品比較の判断をNotionに残す](cases/shopping-decision-notes/)** | **[聞き取りから記事を書き、公開まで](cases/article-drafting-workflow/)** |
| AIがタスク・予定・各リポジトリを読み、やる順と所要時間をボードに書く。人間が目標の順位を決め、ボードを見て実行する。 | AIが比較の経緯を整理。人間が判断基準を伝え、解釈を訂正する。 | Claude Codeが材料をまとめ、Gemini 4 Neonが書いて直し、Claudeと別のNeonが点検する。人間が声で答え、直し、公開のOKを出す。 |
| 8日分の作業記録で更新と検算を確認／効果は未測定 | 判断ノートの保存内容と導線を確認／記事での再利用・継続効果は未検証 | 記事5本の公開を確認。うち2本は今の分担／効果は未測定 |

| 次の会話への作業メモ | 開発の観測画面 | 家計の見通し |
| --- | --- | --- |
| [![作業を終える前に作業メモと本人待ちをファイルに書き、次の会話が読んで続ける仕組み](cases/handoff-and-todo-files/cover.png)](cases/handoff-and-todo-files/) | [![開発の状態を1画面に集める、常に動くプログラム](cases/dev-dashboard-hub/cover.png)](cases/dev-dashboard-hub/) | [![家計簿アプリの明細と計画から、目標額に届く月と見直す所を画面に出す仕組み](cases/household-cashflow-forecast/cover.png)](cases/household-cashflow-forecast/) |
| **[次の会話への作業メモと、本人待ちの置き場](cases/handoff-and-todo-files/)** | **[開発の状態を1画面に集めて常駐させる](cases/dev-dashboard-hub/)** | **[家計の口座が目標額にいつ届くかを予測する](cases/household-cashflow-forecast/)** |
| AIが作業を終える前に次の会話への作業メモと本人待ちを書き、答えを記録。人間が会話で答える。 | AIが正本を読んで描く画面を各リポジトリに作る。人間は足すリポジトリと指標を決め、画面は見るだけ。 | AIが明細を読んで検算し、計画と合わせて先の月まで予測して画面に出す。人間が暮らしの値を答え、見直すかを決める。 |
| 決まり・点検スクリプト・フック・TODO.mdへ移したコミットを確認／古くならずに続くか・効果は未検証 | 休止中（2026-12に片付けた）。4リポジトリが1画面に並ぶことは確認／効果は未測定 | 最初の予測と画面の組み直しを確認／月ごとの更新が続くか・効果は未確認 |

| 副業の全体図 | Xの投稿 | 画面の見直し |
| --- | --- | --- |
| [![各施策の記録からAIが4つの台帳に要点を写し、点検の道具が食い違いを止めてから、6つのタブの画面を作る仕組み](cases/side-business-hub/cover.png)](cases/side-business-hub/) | [![Gemini 4 Neonが投稿文を書き、Claude Codeが点検し、本人が選んだ投稿だけがXとThreadsに出る仕組み](cases/x-post-workflow/cover.png)](cases/x-post-workflow/) | [![役を分けたAIがアプリの画面を見直す仕組み](cases/screen-review-by-roles/cover.png)](cases/screen-review-by-roles/) |
| **[副業の画面を台帳から作り、食い違いを道具で止める](cases/side-business-hub/)** | **[Xの投稿を、書くAIと読者役のAIに分ける](cases/x-post-workflow/)** | **[作ったアプリの画面を、役を分けたAIに見直させる](cases/screen-review-by-roles/)** |
| AIが各施策の記録から台帳に要点を写し、道具で点検して1つの画面に出す。人間が画面を見て直しを伝える。 | AIが題材選び・投稿文・点検・予約を分担する。人間が文を直し、出す投稿を選ぶ。 | AIが撮影・計測・指摘・直しを分担する。人間が前と後の画像を1回で見て、番号で返す。 |
| 計画の承認と6タブへの直し・道具の試験を確認／使い続けるか・効果は未確認 | 告知1本の公開と、週の案の承認・予約を確認／効果は未測定 | 2つのアプリで動いたことを確認／本人の指摘15件のうちAIが見つけたのは10件／時間の効果は未測定 |

| 文体の学習 |
| --- |
| [![本人の直しを手本にため、Gemini 4 Neonが次の記事を書き、Claudeが本人らしいかを見る仕組み](cases/writing-style-learning/cover.png)](cases/writing-style-learning/) |
| **[AIの下書きを自分の文体に寄せる](cases/writing-style-learning/)** |
| AIが本人の直しを手本にため、次の下書きに使い、本音や失敗談が消えていないかを点検する。人間はふだんどおり直す。 |
| 1本の比べ書きで動くことを確認／直す量が減るかは未測定 |

図は仕組みの概念図です。実画面や実績の証拠ではありません。
図のサービスのロゴは各社の商標で、サービスを指すためにだけ使っています（出どころは [scripts/logos/README.md](scripts/logos/README.md)）。

Claude Code製の独立アプリ・プロジェクトは、各リポジトリとポートフォリオで紹介します。

<details>
<summary>AIでケースを追加・更新する方へ（最初に読む）</summary>

**最初に最新mainの [AGENTS.md](AGENTS.md) を全文読み、指定された読み取り順に従ってください。** 操作方法やチャットが変わっても、このファイルが方針の正本です。

別チャットでは次の開始文を使えます。

```text
GitHubの n-yoshida-dev/ai-use-cases を対象に、今回のAI活用事例を記録してください。
最初に最新mainのAGENTS.mdを全文読み、そこに指定された順でREADME・記録プロンプト・テンプレート・関連ケースを読んでください。
登録対象・日本語の概念図・公開ルールを守り、同じ事例があれば更新してください。
参照できない会話や未確認の成果を補わないでください。
```

[記録プロンプト](prompts/capture-case.md) ／ [図の仕様](templates/cover-brief.md)

指示ファイルは別のチャットへ自動では届きません。依頼するときに、リポジトリと読む順の指定を渡してください。

</details>
