'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Plus } from 'lucide-react'

type Inquiry = {
  id: string
  subject: string
  client_name: string
  content: string
  status: 'open' | 'in_progress' | 'resolved'
  created_at: string
}

const statusLabels = {
  open: '未対応',
  in_progress: '対応中',
  resolved: '完了',
}

const statusColors = {
  open: 'bg-red-200 text-red-800',
  in_progress: 'bg-yellow-200 text-yellow-800',
  resolved: 'bg-green-200 text-green-800',
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    subject: '',
    client_name: '',
    content: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newInquiry: Inquiry = {
      id: Date.now().toString(),
      ...formData,
      status: 'open',
      created_at: new Date().toISOString().split('T')[0] ?? '',
    }
    setInquiries([newInquiry, ...inquiries])
    setFormData({ subject: '', client_name: '', content: '' })
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">問い合わせ</h1>
          <p className="text-gray-600">顧客からの問い合わせを管理します</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              問い合わせ追加
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>問い合わせを追加</DialogTitle>
              <DialogDescription>
                新しい問い合わせを記録します
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="client_name">顧客名</Label>
                  <Input
                    id="client_name"
                    placeholder="例: 山田太郎"
                    value={formData.client_name}
                    onChange={(e) =>
                      setFormData({ ...formData, client_name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">件名</Label>
                  <Input
                    id="subject"
                    placeholder="問い合わせの件名"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">内容</Label>
                  <Input
                    id="content"
                    placeholder="問い合わせの詳細"
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">追加する</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>問い合わせ一覧</CardTitle>
        </CardHeader>
        <CardContent>
          {inquiries.length === 0 ? (
            <p className="text-sm text-gray-600">問い合わせがありません</p>
          ) : (
            <div className="space-y-3">
              {inquiries.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="rounded-lg border bg-white p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{inquiry.subject}</h4>
                      <p className="mt-1 text-sm text-gray-600">
                        {inquiry.client_name} · {inquiry.created_at}
                      </p>
                      <p className="mt-2 text-sm">{inquiry.content}</p>
                    </div>
                    <span
                      className={`rounded px-2 py-1 text-xs ${statusColors[inquiry.status]}`}
                    >
                      {statusLabels[inquiry.status]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
