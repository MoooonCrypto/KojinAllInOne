# 技術スタック選定書

**作成日**: 2025-11-19
**プロジェクト**: ひとりオフィスくん
**バージョン**: MVP v1.0

---

## 1. 技術スタック構成図

```mermaid
graph TB
    subgraph "Frontend"
        A[Next.js 14 App Router]
        B[React 18]
        C[TypeScript]
        D[Tailwind CSS]
        E[shadcn/ui]
    end

    subgraph "State Management"
        F[Zustand]
        G[React Hook Form]
        H[Zod]
    end

    subgraph "Backend"
        I[Next.js API Routes]
        J[Server Actions]
    end

    subgraph "Database & Auth"
        K[Supabase PostgreSQL]
        L[Supabase Auth]
        M[Supabase Storage]
    end

    subgraph "Libraries"
        N[react-pdf]
        O[recharts]
        P[dnd-kit]
        Q[react-markdown]
        R[date-fns]
    end

    subgraph "Deploy & Hosting"
        S[Vercel]
    end

    A --> B
    A --> C
    A --> D
    B --> E
    B --> F
    B --> G
    G --> H
    A --> I
    A --> J
    I --> K
    J --> K
    L --> K
    M --> K
    B --> N
    B --> O
    B --> P
    B --> Q
    B --> R
    A --> S
```

---

## 2. コア技術（確定事項）

### 2.1 Next.js 14+ (App Router)

**選定理由**:
- ✅ React Server Components でパフォーマンス最適化
- ✅ ファイルベースルーティングでシンプル
- ✅ Server Actions で API Routes を減らせる
- ✅ Vercel との親和性が高い
- ✅ SEO対策が容易（LP用）
- ✅ 大規模な実績とコミュニティ

**バージョン**: `14.2.0` 以上

---

### 2.2 TypeScript (Strict Mode)

**選定理由**:
- ✅ 型安全性によりバグを事前に防止
- ✅ IDEサポートが強力（補完・リファクタリング）
- ✅ 大規模化に対応しやすい
- ✅ チーム開発時のドキュメント代わり

**設定**:
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

---

### 2.3 Tailwind CSS

**選定理由**:
- ✅ ユーティリティファーストで高速開発
- ✅ CSS-in-JSより軽量
- ✅ レスポンシブ対応が容易
- ✅ shadcn/ui との相性抜群
- ✅ ダークモード対応が簡単

**プラグイン**:
- `@tailwindcss/typography` (Markdown表示用)
- `@tailwindcss/forms` (フォームスタイリング)

---

### 2.4 Vercel

**選定理由**:
- ✅ Next.js の開発元、最高の親和性
- ✅ 自動デプロイ（Git push で即反映）
- ✅ プレビューURL自動生成
- ✅ エッジファンクション対応
- ✅ 無料プランで十分（個人開発）

**プラン**: Hobby (無料) → Pro ($20/月)

---

## 3. データベース・認証

### 3.1 Supabase (PostgreSQL)

**選定理由**:
- ✅ PostgreSQLベースで信頼性が高い
- ✅ リアルタイム機能（将来的に通知実装可能）
- ✅ Row Level Security で認可制御
- ✅ 無料プランが充実（500MB DB、1GB Storage）
- ✅ TypeScript型定義の自動生成
- ✅ Vercel との統合が容易

**代替案との比較**:
| 項目 | Supabase | PlanetScale | Neon | Prisma + PostgreSQL |
|------|----------|-------------|------|---------------------|
| 無料枠 | ◎ | △ | ◎ | ❌ |
| 認証 | ◎ 標準搭載 | ❌ | ❌ | ❌ |
| Storage | ◎ 標準搭載 | ❌ | ❌ | ❌ |
| 学習コスト | ○ | ○ | ○ | △ |
| スケール | ○ | ◎ | ○ | ○ |

**結論**: Supabaseが最もオールインワンでMVPに最適

---

### 3.2 Supabase Auth

**選定理由**:
- ✅ Supabase統合で追加設定不要
- ✅ メール/パスワード認証が簡単
- ✅ パスワードリセット機能標準搭載
- ✅ JWTトークン管理
- ✅ Row Level Security と連携

**認証方式**: Email + Password（MVP）

**将来対応**: Google OAuth, GitHub OAuth

---

### 3.3 Supabase Storage

**選定理由**:
- ✅ 領収書画像、添付ファイルの保存
- ✅ Supabase統合
- ✅ 無料枠 1GB

---

## 4. UIコンポーネント・スタイリング

### 4.1 shadcn/ui

**選定理由**:
- ✅ Tailwind CSSベース
- ✅ コピペで使える（依存なし）
- ✅ カスタマイズ性が高い
- ✅ アクセシビリティ対応済み
- ✅ Radix UI ベースで堅牢

**使用コンポーネント**:
- Button, Input, Select, Textarea
- Dialog, Dropdown Menu, Popover
- Card, Table, Tabs
- Toast (通知)
- Calendar, DatePicker

**代替案との比較**:
| 項目 | shadcn/ui | MUI | Chakra UI | Ant Design |
|------|-----------|-----|-----------|------------|
| Tailwind統合 | ◎ | ❌ | △ | ❌ |
| バンドルサイズ | ◎ 小 | ❌ 大 | ○ 中 | ❌ 大 |
| カスタマイズ性 | ◎ | △ | ○ | △ |
| 学習コスト | ○ | △ | ○ | △ |

**結論**: shadcn/ui が軽量かつカスタマイズ性高い

---

## 5. 状態管理・フォーム管理

### 5.1 Zustand

**選定理由**:
- ✅ 軽量（バンドルサイズ小）
- ✅ シンプルなAPI
- ✅ Reduxより学習コストが低い
- ✅ TypeScript対応
- ✅ グローバル状態管理に最適

**用途**:
- ユーザー情報
- ダッシュボードデータのキャッシュ
- モーダルの開閉状態

**代替案との比較**:
| 項目 | Zustand | Redux Toolkit | Jotai | Recoil |
|------|---------|---------------|-------|--------|
| バンドルサイズ | ◎ | △ | ◎ | ○ |
| 学習コスト | ◎ | ❌ | ○ | ○ |
| DevTools | ○ | ◎ | ○ | ○ |

**結論**: Zustandがシンプルで十分

---

### 5.2 React Hook Form + Zod

**選定理由**:
- ✅ パフォーマンスが高い（uncontrolled components）
- ✅ Zodでバリデーションルールを型安全に定義
- ✅ エラーハンドリングが簡単
- ✅ 再レンダリング最小化

**用途**:
- 請求書作成フォーム
- 収支記録フォーム
- タスク作成フォーム
- プロフィール編集フォーム

**Zodスキーマ例**:
```typescript
const invoiceSchema = z.object({
  clientId: z.string().uuid(),
  items: z.array(z.object({
    name: z.string().min(1),
    quantity: z.number().min(1),
    unitPrice: z.number().min(0),
  })),
  issueDate: z.date(),
});
```

---

## 6. ライブラリ

### 6.1 PDF生成: react-pdf

**選定理由**:
- ✅ Reactコンポーネントとして記述可能
- ✅ 柔軟なレイアウト
- ✅ 日本語フォント対応

**用途**:
- 請求書PDF
- 見積書PDF
- 納品書PDF
- 月次レポートPDF

**代替案**: jsPDF（低レベルAPI、複雑）

---

### 6.2 グラフ: recharts

**選定理由**:
- ✅ Reactベース
- ✅ レスポンシブ対応
- ✅ カスタマイズ性が高い
- ✅ ドキュメントが充実

**用途**:
- 月次売上・支出グラフ
- カテゴリ別円グラフ
- 年次推移グラフ

**代替案**: Chart.js（非React）、Victory（重い）

---

### 6.3 ドラッグ&ドロップ: dnd-kit

**選定理由**:
- ✅ React 18対応
- ✅ アクセシビリティ対応
- ✅ カスタマイズ性が高い
- ✅ パフォーマンスが良い

**用途**:
- タスクのカンバンボード

**代替案**: react-beautiful-dnd（メンテナンス停止）

---

### 6.4 Markdown: react-markdown

**選定理由**:
- ✅ シンプルで軽量
- ✅ プラグイン対応（シンタックスハイライト等）

**用途**:
- ドキュメントメモ
- 問い合わせコメント

---

### 6.5 日付操作: date-fns

**選定理由**:
- ✅ モジュラー設計（必要な関数だけインポート）
- ✅ Moment.jsより軽量
- ✅ イミュータブル
- ✅ TypeScript対応

**用途**:
- 日付フォーマット
- 期限計算
- 月次・年次集計

**代替案**: Day.js（軽量だが機能少ない）、Moment.js（重い・非推奨）

---

## 7. 開発ツール

### 7.1 ESLint + Prettier

**選定理由**:
- ✅ コード品質の統一
- ✅ 自動フォーマット

**設定**:
- Next.js推奨設定
- TypeScript対応
- Tailwind CSS順序自動整列

---

### 7.2 Husky + lint-staged

**選定理由**:
- ✅ コミット前に自動Lint
- ✅ 品質担保

---

## 8. パッケージ一覧

### 8.1 依存関係 (dependencies)

```json
{
  "next": "^14.2.0",
  "react": "^18.3.0",
  "react-dom": "^18.3.0",
  "typescript": "^5.4.0",

  "@supabase/supabase-js": "^2.43.0",
  "@supabase/auth-helpers-nextjs": "^0.10.0",

  "zustand": "^4.5.0",
  "react-hook-form": "^7.51.0",
  "zod": "^3.23.0",

  "@radix-ui/react-dialog": "^1.0.5",
  "@radix-ui/react-dropdown-menu": "^2.0.6",
  "@radix-ui/react-select": "^2.0.0",
  "@radix-ui/react-tabs": "^1.0.4",

  "tailwindcss": "^3.4.0",
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.1.0",
  "tailwind-merge": "^2.3.0",

  "@react-pdf/renderer": "^3.4.0",
  "recharts": "^2.12.0",
  "@dnd-kit/core": "^6.1.0",
  "@dnd-kit/sortable": "^8.0.0",
  "react-markdown": "^9.0.0",
  "date-fns": "^3.6.0",

  "lucide-react": "^0.376.0"
}
```

### 8.2 開発依存関係 (devDependencies)

```json
{
  "@types/node": "^20.12.0",
  "@types/react": "^18.3.0",
  "@types/react-dom": "^18.3.0",

  "eslint": "^8.57.0",
  "eslint-config-next": "^14.2.0",
  "prettier": "^3.2.0",
  "prettier-plugin-tailwindcss": "^0.5.14",

  "husky": "^9.0.0",
  "lint-staged": "^15.2.0",

  "supabase": "^1.176.0"
}
```

---

## 9. ディレクトリ構造

```
/
├── app/                      # Next.js App Router
│   ├── (auth)/              # 認証グループ
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/         # ダッシュボードグループ
│   │   ├── layout.tsx       # 共通レイアウト
│   │   ├── page.tsx         # ダッシュボード
│   │   ├── accounting/      # 会計
│   │   ├── invoices/        # 請求書
│   │   ├── tasks/           # タスク
│   │   ├── inquiries/       # 問い合わせ
│   │   ├── documents/       # ドキュメント
│   │   ├── projects/        # 案件
│   │   └── settings/        # 設定
│   ├── api/                 # API Routes
│   └── layout.tsx           # ルートレイアウト
│
├── components/              # コンポーネント
│   ├── ui/                  # shadcn/ui コンポーネント
│   ├── features/            # 機能別コンポーネント
│   │   ├── invoices/
│   │   ├── tasks/
│   │   └── ...
│   └── layouts/             # レイアウトコンポーネント
│
├── lib/                     # ユーティリティ
│   ├── supabase/            # Supabase関連
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── hooks/               # カスタムフック
│   ├── utils/               # ヘルパー関数
│   └── validations/         # Zodスキーマ
│
├── store/                   # Zustand ストア
│   ├── user.ts
│   └── dashboard.ts
│
├── types/                   # TypeScript型定義
│   └── index.ts
│
├── public/                  # 静的ファイル
│   ├── fonts/
│   └── images/
│
├── docs/                    # ドキュメント
│
├── .env.local               # 環境変数（Gitignore）
├── .env.example             # 環境変数サンプル
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 10. 環境変数

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 11. スケーラビリティ考慮

### 11.1 将来的な拡張
- **複数ユーザー対応**: Row Level Securityで対応可能
- **リアルタイム通知**: Supabase Realtime
- **メール送信**: Resend or SendGrid
- **ファイル容量増加**: Supabase Pro or AWS S3移行
- **API公開**: Next.js API Routes拡張

### 11.2 パフォーマンス最適化
- React Server Components活用
- 画像最適化（next/image）
- Dynamic Import（コード分割）
- ISR（Incremental Static Regeneration）

---

## 12. セキュリティ

### 12.1 対策リスト
- ✅ HTTPS必須（Vercel自動）
- ✅ CSRF対策（Next.js標準）
- ✅ XSS対策（React自動エスケープ）
- ✅ SQL Injection対策（Supabase Prepared Statements）
- ✅ パスワードハッシュ化（Supabase Auth）
- ✅ Row Level Security（Supabase）
- ✅ 環境変数の適切な管理

---

## まとめ

**技術スタック確定**:

| カテゴリ | 技術 |
|---------|------|
| Frontend | Next.js 14, React 18, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| State | Zustand, React Hook Form, Zod |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| Deploy | Vercel |
| Libraries | react-pdf, recharts, dnd-kit, react-markdown, date-fns |

**選定理由**: MVP開発に最適な、軽量でシンプル、かつスケール可能な構成
