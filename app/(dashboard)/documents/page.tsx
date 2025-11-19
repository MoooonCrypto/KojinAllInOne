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
import { Plus, FileText } from 'lucide-react'

type Document = {
  id: string
  title: string
  content: string
  created_at: string
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newDocument: Document = {
      id: Date.now().toString(),
      ...formData,
      created_at: new Date().toISOString().split('T')[0] ?? '',
    }
    setDocuments([newDocument, ...documents])
    setFormData({ title: '', content: '' })
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">ドキュメント</h1>
          <p className="text-gray-600">メモやファイルを管理します</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              ドキュメント追加
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>ドキュメントを追加</DialogTitle>
              <DialogDescription>
                新しいドキュメントを作成します
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">タイトル</Label>
                  <Input
                    id="title"
                    placeholder="ドキュメント名"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">内容</Label>
                  <Input
                    id="content"
                    placeholder="メモや詳細"
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">作成する</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ドキュメント一覧</CardTitle>
        </CardHeader>
        <CardContent>
          {documents.length === 0 ? (
            <p className="text-sm text-gray-600">ドキュメントがありません</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {documents.map((doc) => (
                <div key={doc.id} className="rounded-lg border bg-white p-4">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-blue-500" />
                    <div className="flex-1">
                      <h4 className="font-medium">{doc.title}</h4>
                      <p className="mt-1 text-sm text-gray-600">
                        {doc.content}
                      </p>
                      <p className="mt-2 text-xs text-gray-500">
                        {doc.created_at}
                      </p>
                    </div>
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
