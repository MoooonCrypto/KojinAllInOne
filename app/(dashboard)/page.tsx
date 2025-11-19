import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Wallet, Receipt, ListTodo, MessageSquare } from 'lucide-react'

export default function DashboardPage() {
  const stats = [
    {
      title: '今月の売上',
      value: '¥0',
      icon: Wallet,
      change: '+0%',
    },
    {
      title: '今月の支出',
      value: '¥0',
      icon: Wallet,
      change: '+0%',
    },
    {
      title: '未対応の問い合わせ',
      value: '0件',
      icon: MessageSquare,
    },
    {
      title: '期限が近いタスク',
      value: '0件',
      icon: ListTodo,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">ダッシュボード</h1>
        <p className="text-gray-600">ビジネスの概要を確認できます</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                {stat.change && (
                  <p className="text-xs text-gray-600">{stat.change}</p>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>最近の活動</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">まだ活動がありません</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>今月の収支</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">データがありません</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
