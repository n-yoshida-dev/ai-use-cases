# 聞き取りから記事を書き、公開まで

![本人が声で答え、Claude Codeが材料をまとめ、Gemini 4 Neonが下書きを書き、Claude Codeが確かめて直し、本人が読んで直してnoteに出す順番を左から右に並べた概念図](cover.png)

1つのAIに記事を任せると、書いたAIが自分の文を点検することになり、AIらしい言い回しや説明の抜けに気づきにくい。そこで、書くAI・確かめるAI・読者役のAIに分けた。構成と最初の下書きはGoogleのGemini 4 Neon、材料集めと直しはClaude Codeが受け持つ。
**Neonが下書きを書いた記事を、Qiitaに1本、noteに2本公開。読者役の点検は足したばかりで、効果は未測定。**

**AI：** 資料を読んで質問、材料と決まりをまとめて依頼、構成と下書き、事実と日本語の直し、読者役の点検、画像を入れて公開。  
**人間：** 声で答える、構成のOK、画面で文を直す、公開のOK。

工夫：

- Neonは渡した物しか知らない。本人の答え・資料・文章の原則を1つの依頼にまとめ、「材料に無い体験・感想・数字を作らない」と必ず書く。
- 読者役には題と本文だけを渡す。書いた側のAIは事情を知っていて、説明の抜けに気づけないため。
- Neonが書いたままの版と、本人の直しを別々に残す。差分から文章の原則とNG辞書を足し、次の依頼に渡す（くわしくは[自分の文体に寄せる仕組み](../writing-style-learning/)）。
- 記事はnoteが基本。技術の工夫がある題材だけ、切り口を変えてQiitaにも書く。

<details>
<summary>読者役に読ませる図、直すほど自分の文体になる図を見る</summary>

![Claude Codeが題と本文だけを渡し、背景を知らない読者役のClaudeが分からない所を挙げ、Claude Codeが説明を書き足して本人に渡す図](reader.png)

![本人の直しをClaude Codeが文章の原則とNG辞書に足し、Gemini 4 Neonが次の下書きでそれを読む図](voice.png)

</details>

<details>
<summary>聞き取りから公開・告知までの手順の流れ図を見る</summary>

![Claude Codeの質問と本人の答え、Gemini 4 Neonの構成と下書き、Claude Codeの5段の直し、最大2回の読者役の点検、OKが出るまで続く本人の直しを経て公開し、直しを文章の原則に足して告知を出す流れ](flow.png)

</details>

[Neonが下書きを書いた記事（Qiita）](https://qiita.com/n-yoshida-dev/items/eff6495da9439aad87e3) ／ [Xの投稿を書く仕組み](../x-post-workflow/) ／ [記事のネタから投稿までの全体像](../../systems/article-writing/)

[一覧へ戻る](../../README.md)
