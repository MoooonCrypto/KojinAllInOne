import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">請求書</h1>
          <p className="text-gray-600">請求書・見積書・納品書を管理します</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          新規作成
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>請求書一覧</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">請求書がありません</p>
        </CardContent>
      </Card>
    </div>
  )
}
