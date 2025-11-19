import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function AccountingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">会計</h1>
          <p className="text-gray-600">収入・支出を管理します</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          収支を記録
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>今月の収入</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">¥0</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>今月の支出</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">¥0</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>最近の取引</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">取引がありません</p>
        </CardContent>
      </Card>
    </div>
  )
}
