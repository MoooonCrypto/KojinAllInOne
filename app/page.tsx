import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  LayoutDashboard,
  Receipt,
  ListTodo,
  MessageSquare,
  FileText,
  FolderKanban,
  Wallet,
  Check,
} from 'lucide-react'

export default function LandingPage() {
  const features = [
    {
      icon: Wallet,
      title: '簡易会計',
      description: '収入・支出を記録し、月次レポートで収支を可視化',
    },
    {
      icon: Receipt,
      title: '請求書作成',
      description: '請求書・見積書・納品書を簡単に作成',
    },
    {
      icon: ListTodo,
      title: 'タスク管理',
      description: 'カンバンボード形式で直感的にタスクを管理',
    },
    {
      icon: MessageSquare,
      title: '問い合わせ管理',
      description: '顧客からの問い合わせを一元管理',
    },
    {
      icon: FileText,
      title: 'ドキュメント管理',
      description: 'メモやファイルを整理して保存',
    },
    {
      icon: FolderKanban,
      title: '案件管理',
      description: '商談から完了まで案件のステータスを追跡',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">
            ひとりオフィスくん
          </h1>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">ログイン</Button>
            </Link>
            <Link href="/signup">
              <Button>無料で始める</Button>
            </Link>
          </div>
        </nav>
      </header>

      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold text-gray-900">
          個人事業主のための
          <br />
          <span className="text-blue-600">オールインワン</span>
          <br />
          オフィスツール
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          会計、請求書、タスク管理、問い合わせ対応...
          <br />
          バラバラなツールはもう不要。すべてを一つに。
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/signup">
            <Button size="lg" className="px-8 py-6 text-lg">
              無料で始める
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
              ダッシュボードへ
            </Button>
          </Link>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h3 className="mb-12 text-center text-3xl font-bold text-gray-900">
            必要な機能を、シンプルに
          </h3>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title}>
                  <CardHeader>
                    <Icon className="h-8 w-8 text-blue-600" />
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h3 className="mb-6 text-3xl font-bold text-gray-900">
            今すぐ始めよう
          </h3>
          <p className="mb-8 text-lg text-gray-600">
            全機能をお試しいただけます
          </p>
          <Link href="/signup">
            <Button size="lg" className="px-10 py-6 text-lg">
              無料で始める
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t bg-gray-50 py-12">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p className="mb-2 text-xl font-bold text-gray-900">
            ひとりオフィスくん
          </p>
          <p className="text-sm">
            © 2025 Hitori Office Kun. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
