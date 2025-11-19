# Supabaseセットアップガイド

**作成日**: 2025-11-19
**プロジェクト**: ひとりオフィスくん

---

## 1. Supabaseプロジェクト作成

### 1.1 アカウント作成・ログイン

1. https://supabase.com/ にアクセス
2. GitHubアカウントでサインイン
3. 新規プロジェクト作成

### 1.2 プロジェクト設定

- **Organization**: 新規作成または既存選択
- **Project Name**: `hitori-office-kun`
- **Database Password**: 強力なパスワードを生成・保存
- **Region**: `Northeast Asia (Tokyo)`
- **Pricing Plan**: `Free` (MVP段階)

### 1.3 環境変数の取得

プロジェクト作成後、以下を取得:

1. **Settings** → **API**
2. 以下をコピー:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (⚠️ 絶対に公開しない)

### 1.4 ローカル環境変数設定

`.env.local` ファイルを作成:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 2. データベース初期化

### 2.1 SQL Editorでスキーマ作成

Supabase Dashboard → **SQL Editor** → **New query**

#### Step 1: ENUM型の作成

```sql
-- プロジェクトステータス
CREATE TYPE project_status AS ENUM (
  'lead',
  'negotiation',
  'contracted',
  'in_progress',
  'completed',
  'lost'
);

-- 請求書タイプ
CREATE TYPE invoice_type AS ENUM (
  'invoice',
  'quote',
  'delivery_note'
);

-- 請求書ステータス
CREATE TYPE invoice_status AS ENUM (
  'draft',
  'sent',
  'paid',
  'overdue',
  'cancelled'
);

-- 取引タイプ
CREATE TYPE transaction_type AS ENUM (
  'income',
  'expense'
);

-- カテゴリタイプ
CREATE TYPE category_type AS ENUM (
  'income',
  'expense'
);

-- タスクステータス
CREATE TYPE task_status AS ENUM (
  'todo',
  'in_progress',
  'done'
);

-- タスク優先度
CREATE TYPE task_priority AS ENUM (
  'low',
  'medium',
  'high'
);

-- 問い合わせステータス
CREATE TYPE inquiry_status AS ENUM (
  'open',
  'in_progress',
  'resolved'
);

-- 問い合わせ優先度
CREATE TYPE inquiry_priority AS ENUM (
  'low',
  'medium',
  'high'
);
```

#### Step 2: テーブル作成

詳細は `docs/04_database_design.md` を参照。以下のテーブルを順次作成:

1. profiles
2. clients
3. projects
4. categories
5. invoices
6. invoice_items
7. transactions
8. tasks
9. inquiries
10. inquiry_comments
11. documents

#### Step 3: RLSポリシー設定

各テーブルにRow Level Security (RLS) を設定。

#### Step 4: トリガー・関数作成

- `update_updated_at_column()` - updated_at自動更新
- `create_profile_for_new_user()` - プロフィール自動作成
- `calculate_invoice_totals()` - 請求書合計自動計算
- `generate_invoice_number()` - 請求書番号自動採番

---

## 3. 認証設定

### 3.1 メール認証設定

1. **Authentication** → **Settings** → **Auth Providers**
2. **Email** を有効化
3. **Email Templates** でメールテンプレートカスタマイズ（オプション）

### 3.2 サイトURL設定

1. **Authentication** → **URL Configuration**
2. **Site URL**: `http://localhost:3000` (本番: `https://your-domain.com`)
3. **Redirect URLs**:
   - `http://localhost:3000/auth/callback`
   - `https://your-domain.com/auth/callback`

---

## 4. Storage設定

### 4.1 バケット作成

1. **Storage** → **New bucket**
2. **Name**: `receipts` (領収書用)
3. **Public**: OFF (プライベート)
4. 作成後、**Policies** でRLS設定

```sql
-- ユーザーは自分のファイルのみアクセス可能
CREATE POLICY "Users can upload own files"
ON storage.objects FOR INSERT
WITH CHECK (auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view own files"
ON storage.objects FOR SELECT
USING (auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete own files"
ON storage.objects FOR DELETE
USING (auth.uid()::text = (storage.foldername(name))[1]);
```

### 4.2 追加バケット（オプション）

- `logos` - プロフィールロゴ
- `documents` - ドキュメント添付ファイル

---

## 5. 初期データ投入（Seed）

### 5.1 デフォルトカテゴリ

新規ユーザー登録時にトリガーで自動作成するか、手動で以下を実行:

```sql
-- サンプルユーザーのカテゴリ（実際はトリガーで自動作成）
INSERT INTO categories (user_id, name, type, color, "order") VALUES
  ('user-uuid-here', '売上', 'income', '#10B981', 0),
  ('user-uuid-here', 'その他収入', 'income', '#3B82F6', 1),
  ('user-uuid-here', '仕入', 'expense', '#EF4444', 0),
  ('user-uuid-here', '広告費', 'expense', '#F59E0B', 1),
  ('user-uuid-here', '通信費', 'expense', '#8B5CF6', 2),
  ('user-uuid-here', '交通費', 'expense', '#EC4899', 3),
  ('user-uuid-here', '消耗品費', 'expense', '#14B8A6', 4),
  ('user-uuid-here', 'その他経費', 'expense', '#6B7280', 5);
```

---

## 6. Next.jsとの統合確認

### 6.1 接続テスト

ローカルで以下を実行:

```bash
npm run dev
```

ブラウザで `http://localhost:3000` にアクセスし、以下を確認:

- Supabaseクライアントが正常に初期化されるか
- 認証フローが動作するか

### 6.2 デバッグ

問題がある場合:

1. `.env.local` の環境変数を再確認
2. Supabase Dashboard → **Logs** でエラー確認
3. ブラウザのコンソールでエラー確認

---

## 7. 本番環境への移行

### 7.1 Vercelデプロイ時

1. Vercel Dashboard → **Project** → **Settings** → **Environment Variables**
2. `.env.local` の内容をコピー
3. 本番用のSupabase URLとキーを設定

### 7.2 Supabase本番設定

1. **Settings** → **API**
2. **Site URL** を本番URLに変更
3. **Redirect URLs** に本番URLを追加

---

## 8. トラブルシューティング

### 問題: RLSでデータが取得できない

**原因**: Row Level Security ポリシーが正しく設定されていない

**解決**:
1. SQL Editorで該当テーブルのRLSを確認
2. ポリシーが `auth.uid() = user_id` になっているか確認
3. 必要に応じてポリシーを修正

### 問題: 認証後リダイレクトしない

**原因**: Redirect URLが設定されていない

**解決**:
1. **Authentication** → **URL Configuration**
2. **Redirect URLs** に `/auth/callback` を追加

### 問題: Storageにアクセスできない

**原因**: Storage RLSポリシーが設定されていない

**解決**:
1. **Storage** → バケット選択 → **Policies**
2. ユーザーがアクセスできるポリシーを作成

---

## 9. セキュリティチェックリスト

- [ ] `service_role` キーは `.env.local` のみで使用（Gitに含めない）
- [ ] 全テーブルにRLSを有効化
- [ ] Storageバケットにもポリシー設定
- [ ] 本番環境のURLを正しく設定
- [ ] APIキーを定期的にローテーション（Pro以上）

---

## 10. 次のステップ

Supabaseセットアップ完了後:

1. Phase 5-3: 認証機能実装
2. Phase 5-3: ダッシュボード実装
3. Phase 5-3: 各機能モジュール実装

---

## 参考リンク

- Supabase公式ドキュメント: https://supabase.com/docs
- Next.js統合ガイド: https://supabase.com/docs/guides/auth/auth-helpers/nextjs
- RLS設定例: https://supabase.com/docs/guides/auth/row-level-security
