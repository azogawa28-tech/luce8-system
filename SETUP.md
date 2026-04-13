# Luce8 SNS運用システム セットアップ手順

## 必要なもの（全て無料〜）
- GitHub アカウント → https://github.com
- Vercel アカウント → https://vercel.com（GitHubでログイン可）
- Supabase アカウント → https://supabase.com（GitHubでログイン可）
- Anthropic APIキー → https://console.anthropic.com
- Claude Code（PCにインストール済み）

---

## Step 1: GitHubにコードをアップ

```bash
# プロジェクトフォルダに移動
cd luce8-system

# Gitの初期化
git init
git add .
git commit -m "initial commit"

# GitHubで新しいリポジトリを作成後（名前: luce8-system）
git remote add origin https://github.com/あなたのユーザー名/luce8-system.git
git push -u origin main
```

---

## Step 2: Supabaseのセットアップ

1. https://supabase.com にログイン
2. 「New Project」を作成（名前: luce8）
3. 左メニュー「SQL Editor」を開く
4. `lib/schema.sql` の内容をコピーして実行
5. 左メニュー「Settings」→「API」からキーをコピー

---

## Step 3: Anthropic APIキーの取得

1. https://console.anthropic.com にログイン
2. 「API Keys」→「Create Key」
3. キーをコピー（一度しか表示されません）

---

## Step 4: Vercelにデプロイ

1. https://vercel.com にGitHubでログイン
2. 「New Project」→ luce8-systemのリポジトリを選択
3. 「Environment Variables」に以下を追加：

```
ANTHROPIC_API_KEY = sk-ant-xxxxx（Step3でコピーしたキー）
NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = xxxxx
SUPABASE_SERVICE_ROLE_KEY = xxxxx
```

4. 「Deploy」ボタンを押す

---

## Step 5: 完了！

デプロイ完了後、VercelがURLを発行します。
例: https://luce8-system.vercel.app

このURLを奥様にLINEで送ればスマホからすぐ使えます。

---

## 月額コスト目安

| サービス | 費用 |
|---------|------|
| Vercel | 無料 |
| Supabase | 無料 |
| Anthropic API | 約200〜800円/月 |
| **合計** | **約200〜800円/月** |
