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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus } from 'lucide-react'

type Invoice = {
  id: string
  invoice_number: string
  client_name: string
  issue_date: string
  total: number
  status: 'draft' | 'sent' | 'paid'
}

const statusLabels = {
  draft: '下書き',
  sent: '送付済み',
  paid: '入金済み',
}

const statusColors = {
  draft: 'bg-gray-200 text-gray-800',
  sent: 'bg-blue-200 text-blue-800',
  paid: 'bg-green-200 text-green-800',
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    client_name: '',
    issue_date: new Date().toISOString().split('T')[0] ?? '',
    total: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newInvoice: Invoice = {
      id: Date.now().toString(),
      invoice_number: `INV-${Date.now().toString().slice(-6)}`,
      ...formData,
      total: parseFloat(formData.total),
      status: 'draft',
    }
    setInvoices([newInvoice, ...invoices])
    setFormData({
      client_name: '',
      issue_date: new Date().toISOString().split('T')[0] ?? '',
      total: '',
    })
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">請求書</h1>
          <p className="text-gray-600">請求書・見積書・納品書を管理します</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              新規作成
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>請求書を作成</DialogTitle>
              <DialogDescription>新しい請求書を作成します</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="client_name">取引先名</Label>
                  <Input
                    id="client_name"
                    placeholder="例: 株式会社サンプル"
                    value={formData.client_name}
                    onChange={(e) =>
                      setFormData({ ...formData, client_name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="issue_date">発行日</Label>
                  <Input
                    id="issue_date"
                    type="date"
                    value={formData.issue_date}
                    onChange={(e) =>
                      setFormData({ ...formData, issue_date: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="total">合計金額</Label>
                  <Input
                    id="total"
                    type="number"
                    min="0"
                    step="1"
                    placeholder="100000"
                    value={formData.total}
                    onChange={(e) =>
                      setFormData({ ...formData, total: e.target.value })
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
          <CardTitle>請求書一覧</CardTitle>
        </CardHeader>
        <CardContent>
          {invoices.length === 0 ? (
            <p className="text-sm text-gray-600">請求書がありません</p>
          ) : (
            <div className="space-y-3">
              {invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between border-b pb-3"
                >
                  <div>
                    <p className="font-medium">{invoice.invoice_number}</p>
                    <p className="text-sm text-gray-600">
                      {invoice.client_name} · {invoice.issue_date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded px-2 py-1 text-xs ${statusColors[invoice.status]}`}
                    >
                      {statusLabels[invoice.status]}
                    </span>
                    <p className="text-lg font-bold">
                      ¥{invoice.total.toLocaleString()}
                    </p>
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
