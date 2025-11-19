# データベース設計書

**作成日**: 2025-11-19
**プロジェクト**: ひとりオフィスくん
**DB**: Supabase (PostgreSQL 15)

---

## 1. ER図

```mermaid
erDiagram
    users ||--|| profiles : has
    users ||--o{ clients : creates
    users ||--o{ projects : creates
    users ||--o{ invoices : creates
    users ||--o{ transactions : creates
    users ||--o{ categories : creates
    users ||--o{ tasks : creates
    users ||--o{ inquiries : creates
    users ||--o{ documents : creates

    clients ||--o{ projects : "has many"
    clients ||--o{ invoices : "receives"
    clients ||--o{ inquiries : "sends"

    projects ||--o{ tasks : "has many"
    projects ||--o{ invoices : "has many"
    projects ||--o{ inquiries : "related to"
    projects ||--o{ documents : "has many"
    projects ||--o{ transactions : "related to"

    invoices ||--o{ invoice_items : "has many"
    invoices ||--o| transactions : "linked to"

    inquiries ||--o{ inquiry_comments : "has many"

    categories ||--o{ transactions : "categorizes"

    users {
        uuid id PK
        string email
        timestamp created_at
    }

    profiles {
        uuid id PK
        uuid user_id FK
        string business_name
        string owner_name
        string postal_code
        string address
        string phone
        string logo_url
        timestamp created_at
        timestamp updated_at
    }

    clients {
        uuid id PK
        uuid user_id FK
        string name
        string postal_code
        string address
        string contact_person
        string email
        string phone
        text notes
        timestamp created_at
        timestamp updated_at
    }

    projects {
        uuid id PK
        uuid user_id FK
        uuid client_id FK
        string name
        text description
        string status
        decimal amount
        date start_date
        date end_date
        timestamp created_at
        timestamp updated_at
    }

    invoices {
        uuid id PK
        uuid user_id FK
        uuid client_id FK
        uuid project_id FK
        string invoice_number
        string type
        date issue_date
        date due_date
        string status
        decimal subtotal
        decimal tax
        decimal total
        text notes
        timestamp created_at
        timestamp updated_at
    }

    invoice_items {
        uuid id PK
        uuid invoice_id FK
        string name
        text description
        integer quantity
        decimal unit_price
        decimal amount
        integer order
        timestamp created_at
    }

    transactions {
        uuid id PK
        uuid user_id FK
        uuid category_id FK
        uuid project_id FK
        uuid invoice_id FK
        string type
        date transaction_date
        decimal amount
        string description
        string receipt_url
        timestamp created_at
        timestamp updated_at
    }

    categories {
        uuid id PK
        uuid user_id FK
        string name
        string type
        string color
        integer order
        timestamp created_at
        timestamp updated_at
    }

    tasks {
        uuid id PK
        uuid user_id FK
        uuid project_id FK
        string title
        text description
        string status
        string priority
        date due_date
        integer order
        timestamp created_at
        timestamp updated_at
    }

    inquiries {
        uuid id PK
        uuid user_id FK
        uuid client_id FK
        uuid project_id FK
        string subject
        text content
        string status
        string priority
        timestamp created_at
        timestamp updated_at
    }

    inquiry_comments {
        uuid id PK
        uuid inquiry_id FK
        uuid user_id FK
        text content
        timestamp created_at
    }

    documents {
        uuid id PK
        uuid user_id FK
        uuid project_id FK
        uuid folder_id FK
        string title
        text content
        string file_url
        timestamp created_at
        timestamp updated_at
    }
```

---

## 2. テーブル定義

### 2.1 users (Supabase Auth管理)

Supabase Authが自動管理するテーブル。直接操作しない。

---

### 2.2 profiles (プロフィール)

ユーザーの事業者情報を保存。

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name VARCHAR(255),
  owner_name VARCHAR(255),
  postal_code VARCHAR(20),
  address TEXT,
  phone VARCHAR(50),
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  UNIQUE(user_id)
);

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_profiles_user_id ON profiles(user_id);
```

---

### 2.3 clients (取引先マスタ)

```sql
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  postal_code VARCHAR(20),
  address TEXT,
  contact_person VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own clients"
  ON clients FOR ALL
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_clients_user_id ON clients(user_id);
CREATE INDEX idx_clients_name ON clients(user_id, name);
```

---

### 2.4 projects (案件)

```sql
CREATE TYPE project_status AS ENUM ('lead', 'negotiation', 'contracted', 'in_progress', 'completed', 'lost');

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status project_status DEFAULT 'lead',
  amount DECIMAL(15, 2),
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own projects"
  ON projects FOR ALL
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_client_id ON projects(client_id);
CREATE INDEX idx_projects_status ON projects(user_id, status);
CREATE INDEX idx_projects_dates ON projects(user_id, start_date, end_date);
```

---

### 2.5 invoices (請求書・見積書・納品書)

```sql
CREATE TYPE invoice_type AS ENUM ('invoice', 'quote', 'delivery_note');
CREATE TYPE invoice_status AS ENUM ('draft', 'sent', 'paid', 'overdue', 'cancelled');

CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE RESTRICT,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  invoice_number VARCHAR(50) NOT NULL,
  type invoice_type DEFAULT 'invoice',
  issue_date DATE NOT NULL,
  due_date DATE,
  status invoice_status DEFAULT 'draft',
  subtotal DECIMAL(15, 2) NOT NULL DEFAULT 0,
  tax DECIMAL(15, 2) NOT NULL DEFAULT 0,
  total DECIMAL(15, 2) NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  UNIQUE(user_id, invoice_number)
);

-- RLS
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own invoices"
  ON invoices FOR ALL
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_invoices_user_id ON invoices(user_id);
CREATE INDEX idx_invoices_client_id ON invoices(client_id);
CREATE INDEX idx_invoices_project_id ON invoices(project_id);
CREATE INDEX idx_invoices_status ON invoices(user_id, status);
CREATE INDEX idx_invoices_type ON invoices(user_id, type);
CREATE INDEX idx_invoices_dates ON invoices(user_id, issue_date, due_date);
```

---

### 2.6 invoice_items (請求書明細)

```sql
CREATE TABLE invoice_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(15, 2) NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS
ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own invoice items"
  ON invoice_items FOR ALL
  USING (
    auth.uid() IN (
      SELECT user_id FROM invoices WHERE invoices.id = invoice_items.invoice_id
    )
  );

-- Index
CREATE INDEX idx_invoice_items_invoice_id ON invoice_items(invoice_id);
CREATE INDEX idx_invoice_items_order ON invoice_items(invoice_id, "order");
```

---

### 2.7 transactions (収支記録)

```sql
CREATE TYPE transaction_type AS ENUM ('income', 'expense');

CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  invoice_id UUID REFERENCES invoices(id) ON DELETE SET NULL,
  type transaction_type NOT NULL,
  transaction_date DATE NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  description TEXT NOT NULL,
  receipt_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own transactions"
  ON transactions FOR ALL
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_type ON transactions(user_id, type);
CREATE INDEX idx_transactions_date ON transactions(user_id, transaction_date DESC);
CREATE INDEX idx_transactions_category_id ON transactions(category_id);
CREATE INDEX idx_transactions_project_id ON transactions(project_id);
```

---

### 2.8 categories (カテゴリ)

```sql
CREATE TYPE category_type AS ENUM ('income', 'expense');

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  type category_type NOT NULL,
  color VARCHAR(20) DEFAULT '#3B82F6',
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  UNIQUE(user_id, name, type)
);

-- RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own categories"
  ON categories FOR ALL
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_categories_user_id ON categories(user_id);
CREATE INDEX idx_categories_type ON categories(user_id, type);
```

---

### 2.9 tasks (タスク)

```sql
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'done');
CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high');

CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status task_status DEFAULT 'todo',
  priority task_priority DEFAULT 'medium',
  due_date DATE,
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own tasks"
  ON tasks FOR ALL
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(user_id, status);
CREATE INDEX idx_tasks_due_date ON tasks(user_id, due_date);
CREATE INDEX idx_tasks_project_id ON tasks(project_id);
CREATE INDEX idx_tasks_order ON tasks(user_id, status, "order");
```

---

### 2.10 inquiries (問い合わせ)

```sql
CREATE TYPE inquiry_status AS ENUM ('open', 'in_progress', 'resolved');
CREATE TYPE inquiry_priority AS ENUM ('low', 'medium', 'high');

CREATE TABLE inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  subject VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  status inquiry_status DEFAULT 'open',
  priority inquiry_priority DEFAULT 'medium',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own inquiries"
  ON inquiries FOR ALL
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_inquiries_user_id ON inquiries(user_id);
CREATE INDEX idx_inquiries_status ON inquiries(user_id, status);
CREATE INDEX idx_inquiries_client_id ON inquiries(client_id);
CREATE INDEX idx_inquiries_project_id ON inquiries(project_id);
```

---

### 2.11 inquiry_comments (問い合わせコメント)

```sql
CREATE TABLE inquiry_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id UUID NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS
ALTER TABLE inquiry_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own inquiry comments"
  ON inquiry_comments FOR ALL
  USING (
    auth.uid() = user_id OR
    auth.uid() IN (
      SELECT user_id FROM inquiries WHERE inquiries.id = inquiry_comments.inquiry_id
    )
  );

-- Index
CREATE INDEX idx_inquiry_comments_inquiry_id ON inquiry_comments(inquiry_id, created_at);
```

---

### 2.12 documents (ドキュメント)

```sql
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  folder_id UUID REFERENCES documents(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  file_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own documents"
  ON documents FOR ALL
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX idx_documents_user_id ON documents(user_id);
CREATE INDEX idx_documents_project_id ON documents(project_id);
CREATE INDEX idx_documents_folder_id ON documents(folder_id);
CREATE INDEX idx_documents_title ON documents(user_id, title);
```

---

## 3. 初期データ (Seed)

### 3.1 デフォルトカテゴリ

新規ユーザー登録時に自動挿入するカテゴリ:

**収入カテゴリ**:
- 売上
- その他収入

**支出カテゴリ**:
- 仕入
- 広告費
- 通信費
- 交通費
- 消耗品費
- その他経費

---

## 4. トリガー・関数

### 4.1 updated_at自動更新

```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 各テーブルにトリガー設定
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clients_updated_at
  BEFORE UPDATE ON clients
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 以下、他のテーブルにも同様に設定
```

### 4.2 プロフィール自動作成

```sql
CREATE OR REPLACE FUNCTION create_profile_for_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (user_id, business_name, owner_name)
  VALUES (NEW.id, '', '');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION create_profile_for_new_user();
```

### 4.3 請求書合計自動計算

```sql
CREATE OR REPLACE FUNCTION calculate_invoice_totals()
RETURNS TRIGGER AS $$
DECLARE
  v_subtotal DECIMAL(15, 2);
  v_tax DECIMAL(15, 2);
  v_total DECIMAL(15, 2);
BEGIN
  SELECT COALESCE(SUM(amount), 0) INTO v_subtotal
  FROM invoice_items
  WHERE invoice_id = NEW.invoice_id;

  v_tax := v_subtotal * 0.10; -- 消費税10%
  v_total := v_subtotal + v_tax;

  UPDATE invoices
  SET subtotal = v_subtotal,
      tax = v_tax,
      total = v_total
  WHERE id = NEW.invoice_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_invoice_totals
  AFTER INSERT OR UPDATE OR DELETE ON invoice_items
  FOR EACH ROW
  EXECUTE FUNCTION calculate_invoice_totals();
```

### 4.4 請求書番号自動採番

```sql
CREATE OR REPLACE FUNCTION generate_invoice_number()
RETURNS TRIGGER AS $$
DECLARE
  v_year VARCHAR(4);
  v_month VARCHAR(2);
  v_count INTEGER;
  v_number VARCHAR(50);
BEGIN
  IF NEW.invoice_number IS NULL OR NEW.invoice_number = '' THEN
    v_year := TO_CHAR(NEW.issue_date, 'YYYY');
    v_month := TO_CHAR(NEW.issue_date, 'MM');

    SELECT COUNT(*) + 1 INTO v_count
    FROM invoices
    WHERE user_id = NEW.user_id
      AND TO_CHAR(issue_date, 'YYYY-MM') = v_year || '-' || v_month;

    v_number := v_year || v_month || '-' || LPAD(v_count::TEXT, 4, '0');
    NEW.invoice_number := v_number;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER auto_generate_invoice_number
  BEFORE INSERT ON invoices
  FOR EACH ROW
  EXECUTE FUNCTION generate_invoice_number();
```

---

## 5. View (ビュー)

### 5.1 ダッシュボード集計ビュー

```sql
CREATE OR REPLACE VIEW dashboard_summary AS
SELECT
  t.user_id,
  DATE_TRUNC('month', t.transaction_date) AS month,
  SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE 0 END) AS total_income,
  SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END) AS total_expense,
  SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE -t.amount END) AS net_profit
FROM transactions t
GROUP BY t.user_id, DATE_TRUNC('month', t.transaction_date);
```

---

## 6. パフォーマンス最適化

### 6.1 インデックス戦略

- **主キー**: 全テーブルにUUID主キー
- **外部キー**: 全外部キーにインデックス
- **検索条件**: よく使う検索条件（user_id, status, date等）にインデックス
- **複合インデックス**: user_id + 検索条件

### 6.2 パーティショニング（将来）

トランザクションテーブルが大きくなった場合、年・月でパーティション分割を検討。

---

## 7. バックアップ・リストア

Supabaseの自動バックアップ機能を利用:
- 日次自動バックアップ（7日間保持）
- 手動スナップショット

---

## 8. マイグレーション管理

Supabase CLIでマイグレーション管理:

```bash
# 新規マイグレーション作成
supabase migration new create_initial_schema

# マイグレーション適用
supabase db push

# ローカルDBリセット
supabase db reset
```

---

## まとめ

**テーブル数**: 12テーブル
- users (Supabase Auth管理)
- profiles
- clients
- projects
- invoices
- invoice_items
- transactions
- categories
- tasks
- inquiries
- inquiry_comments
- documents

**主要機能**:
- Row Level Security (RLS) 全テーブルに適用
- 自動トリガー (updated_at, 請求書合計計算, 採番)
- インデックス最適化
- リレーショナル整合性

**次のステップ**: Phase 5でSupabase上にスキーマを構築
