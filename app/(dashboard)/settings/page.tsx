import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">設定</h1>
        <p className="text-gray-600">プロフィールや請求書テンプレートを設定します</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>プロフィール</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="business_name">屋号</Label>
            <Input id="business_name" placeholder="例: 山田太郎事務所" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="owner_name">氏名</Label>
            <Input id="owner_name" placeholder="例: 山田太郎" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">住所</Label>
            <Input id="address" placeholder="例: 東京都渋谷区..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">電話番号</Label>
            <Input id="phone" placeholder="例: 090-1234-5678" />
          </div>

          <Button>保存</Button>
        </CardContent>
      </Card>
    </div>
  )
}
