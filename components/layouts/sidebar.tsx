'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import {
  LayoutDashboard,
  Receipt,
  ListTodo,
  MessageSquare,
  FileText,
  FolderKanban,
  Wallet,
  Settings,
} from 'lucide-react'

const navigation = [
  { name: 'ダッシュボード', href: '/dashboard', icon: LayoutDashboard },
  { name: '会計', href: '/dashboard/accounting', icon: Wallet },
  { name: '請求書', href: '/dashboard/invoices', icon: Receipt },
  { name: 'タスク', href: '/dashboard/tasks', icon: ListTodo },
  { name: '問い合わせ', href: '/dashboard/inquiries', icon: MessageSquare },
  { name: 'ドキュメント', href: '/dashboard/documents', icon: FileText },
  { name: '案件', href: '/dashboard/projects', icon: FolderKanban },
  { name: '設定', href: '/dashboard/settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-white">
      <div className="flex h-16 items-center border-b px-6">
        <h1 className="text-xl font-bold text-primary">
          ひとりオフィスくん
        </h1>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
