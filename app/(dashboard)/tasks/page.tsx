import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">タスク</h1>
          <p className="text-gray-600">タスクをカンバン形式で管理します</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          タスク追加
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>未着手</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">タスクがありません</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>進行中</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">タスクがありません</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>完了</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">タスクがありません</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
