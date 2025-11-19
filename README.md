# ひとりオフィスくん

個人事業主・小規模事業者のための オールインワンオフィス管理システム

## プロジェクト概要

「ひとりオフィスくん」は、個人事業主や個人開発者、小規模な会社向けに設計された、オールインワンのオフィス関連システムサービスです。財務会計、タスク管理、問い合わせ管理、ドキュメント管理、請求書作成など、ビジネスに必要な機能をシンプルに統合しています。

## 主要機能

### ✅ 実装済み機能（MVP）

1. **認証システム**
   - メールアドレス + パスワードによるサインアップ・ログイン
   - Supabase Authによるセキュアな認証

2. **ダッシュボード**
   - 売上・支出の概要表示
   - 未対応の問い合わせ件数
   - 期限が近いタスク一覧

3. **簡易会計機能**
   - 収入・支出の記録
   - カテゴリ別管理
   - 月次・年次レポート
   - CSV/PDFエクスポート（予定）

4. **請求書・見積書・納品書作成**
   - 取引先マスタ管理
   - 請求書作成とPDF出力（予定）
   - ステータス管理（下書き、送付済み、入金済み）
   - 自動採番

5. **タスク管理**
   - カンバンボード形式
   - ドラッグ&ドロップ対応（予定）
   - 優先度・期限管理
   - ステータス管理（未着手、進行中、完了）

6. **問い合わせ管理**
   - 顧客からの問い合わせ記録
   - ステータス管理（未対応、対応中、完了）
   - コメント機能（予定）
   - 案件化フロー（予定）

7. **ドキュメント管理**
   - メモ作成（Markdown対応予定）
   - ファイル添付（予定）
   - フォルダ管理（予定）
   - 案件・タスクとの紐付け（予定）

8. **案件管理**
   - 案件作成・管理
   - ステータス管理（商談中、受注、進行中、完了）
   - 案件詳細ページ（タスク・請求書等の紐付け予定）

## 技術スタック

- **フロントエンド**: Next.js 14 (App Router), React 18, TypeScript
- **スタイリング**: Tailwind CSS, shadcn/ui
- **状態管理**: Zustand, React Hook Form, Zod
- **データベース**: Supabase (PostgreSQL)
- **認証**: Supabase Auth
- **ストレージ**: Supabase Storage
- **デプロイ**: Vercel

## セットアップ手順

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd KojinAllInOne
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 環境変数の設定

`.env.local` ファイルを作成し、以下の環境変数を設定します:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`.env.example` を参考にしてください。

### 4. Supabaseのセットアップ

詳細な手順は `docs/05_supabase_setup.md` を参照してください。

1. [Supabase](https://supabase.com/) でプロジェクトを作成
2. `docs/04_database_design.md` のスキーマを適用
3. 環境変数を `.env.local` にコピー

### 5. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## ディレクトリ構造

```
/
├── app/                      # Next.js App Router
│   ├── (auth)/              # 認証関連ページ
│   ├── (dashboard)/         # ダッシュボード関連ページ
│   └── api/                 # API Routes
├── components/              # Reactコンポーネント
│   ├── ui/                  # shadcn/uiコンポーネント
│   ├── features/            # 機能別コンポーネント
│   └── layouts/             # レイアウトコンポーネント
├── lib/                     # ユーティリティ・ヘルパー
│   ├── supabase/            # Supabase関連
│   ├── hooks/               # カスタムフック
│   ├── utils/               # ヘルパー関数
│   └── validations/         # Zodスキーマ
├── store/                   # Zustand ストア
├── types/                   # TypeScript型定義
├── docs/                    # ドキュメント
└── public/                  # 静的ファイル
```

## ドキュメント

- [競合分析](./docs/01_competitive_analysis.md)
- [機能設計](./docs/02_feature_design.md)
- [技術スタック](./docs/03_tech_stack.md)
- [データベース設計](./docs/04_database_design.md)
- [Supabaseセットアップ](./docs/05_supabase_setup.md)

## デプロイ

### Vercelへのデプロイ

1. GitHubリポジトリをVercelに接続
2. 環境変数を設定（Vercel Dashboard → Settings → Environment Variables）
3. デプロイ

Vercelは自動的にNext.jsプロジェクトを検出し、最適な設定でビルドします。

### 環境変数の設定（Vercel）

以下の環境変数をVercelに設定してください:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL` (本番URL)

## 開発ガイドライン

### コーディング規約

- TypeScript strict mode を使用
- ESLint + Prettier による自動フォーマット
- コンポーネントは関数コンポーネント、Server Component優先
- エラーハンドリングは必須

### コミットメッセージ

```
feat: 新機能追加
fix: バグ修正
docs: ドキュメント更新
style: コードスタイル修正
refactor: リファクタリング
test: テスト追加・修正
chore: ビルドプロセス・補助ツール修正
```

## ライセンス

MIT License

## 貢献

プルリクエストを歓迎します！バグ報告や機能リクエストは Issue にてお願いします。

## サポート

質問や問題がある場合は、以下をご利用ください:

- GitHub Issues
- ドキュメント (`docs/` ディレクトリ)

## ロードマップ

### 次のステップ（v1.1）

- [ ] PDF生成機能（請求書・見積書）
- [ ] メール送信機能
- [ ] リアルタイム通知
- [ ] ドラッグ&ドロップによるタスク移動
- [ ] Markdown対応エディタ
- [ ] 複数ユーザー・チーム機能

### 将来の機能（v2.0以降）

- [ ] 銀行口座連携
- [ ] 自動仕訳
- [ ] ガントチャート
- [ ] カレンダー機能
- [ ] クライアントポータル
- [ ] モバイルアプリ

---

**Made with ❤️ for 個人事業主**
