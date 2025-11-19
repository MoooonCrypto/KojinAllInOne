import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">ドキュメント</h1>
          <p className="text-gray-600">メモやファイルを管理します</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          ドキュメント追加
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ドキュメント一覧</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">ドキュメントがありません</p>
        </CardContent>
      </Card>
    </div>
  )
}
