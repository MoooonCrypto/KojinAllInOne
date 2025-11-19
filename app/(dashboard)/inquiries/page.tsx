import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function InquiriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">問い合わせ</h1>
          <p className="text-gray-600">顧客からの問い合わせを管理します</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          問い合わせ追加
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>問い合わせ一覧</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">問い合わせがありません</p>
        </CardContent>
      </Card>
    </div>
  )
}
