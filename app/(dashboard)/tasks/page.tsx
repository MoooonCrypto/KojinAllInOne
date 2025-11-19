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
import { Plus, GripVertical } from 'lucide-react'

type TaskStatus = 'todo' | 'in_progress' | 'done'
type TaskPriority = 'low' | 'medium' | 'high'

type Task = {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  due_date: string | null
}

const priorityColors = {
  low: 'bg-gray-200 text-gray-800',
  medium: 'bg-yellow-200 text-yellow-800',
  high: 'bg-red-200 text-red-800',
}

const priorityLabels = {
  low: '低',
  medium: '中',
  high: '高',
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo' as TaskStatus,
    priority: 'medium' as TaskPriority,
    due_date: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newTask: Task = {
      id: Date.now().toString(),
      ...formData,
      due_date: formData.due_date || null,
    }
    setTasks([...tasks, newTask])
    setFormData({
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      due_date: '',
    })
    setOpen(false)
  }

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    )
  }

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status)
  }

  const columns: { status: TaskStatus; title: string }[] = [
    { status: 'todo', title: '未着手' },
    { status: 'in_progress', title: '進行中' },
    { status: 'done', title: '完了' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">タスク</h1>
          <p className="text-gray-600">タスクをカンバン形式で管理します</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              タスク追加
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>タスクを追加</DialogTitle>
              <DialogDescription>新しいタスクを作成します</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">タイトル</Label>
                  <Input
                    id="title"
                    placeholder="タスク名を入力"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">説明</Label>
                  <Input
                    id="description"
                    placeholder="詳細を入力"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>優先度</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value: TaskPriority) =>
                      setFormData({ ...formData, priority: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">低</SelectItem>
                      <SelectItem value="medium">中</SelectItem>
                      <SelectItem value="high">高</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="due_date">期限</Label>
                  <Input
                    id="due_date"
                    type="date"
                    value={formData.due_date}
                    onChange={(e) =>
                      setFormData({ ...formData, due_date: e.target.value })
                    }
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

      <div className="grid gap-6 md:grid-cols-3">
        {columns.map((column) => (
          <Card key={column.status}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {column.title}
                <span className="text-sm font-normal text-gray-500">
                  {getTasksByStatus(column.status).length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getTasksByStatus(column.status).length === 0 ? (
                  <p className="text-sm text-gray-500">タスクがありません</p>
                ) : (
                  getTasksByStatus(column.status).map((task) => (
                    <div
                      key={task.id}
                      className="rounded-lg border bg-white p-3 shadow-sm"
                    >
                      <div className="flex items-start gap-2">
                        <GripVertical className="mt-1 h-4 w-4 text-gray-400" />
                        <div className="flex-1">
                          <h4 className="font-medium">{task.title}</h4>
                          {task.description && (
                            <p className="mt-1 text-sm text-gray-600">
                              {task.description}
                            </p>
                          )}
                          <div className="mt-2 flex items-center gap-2">
                            <span
                              className={`rounded px-2 py-1 text-xs ${priorityColors[task.priority]}`}
                            >
                              {priorityLabels[task.priority]}
                            </span>
                            {task.due_date && (
                              <span className="text-xs text-gray-500">
                                期限: {task.due_date}
                              </span>
                            )}
                          </div>
                          <div className="mt-2 flex gap-1">
                            {column.status !== 'todo' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => moveTask(task.id, 'todo')}
                                className="h-7 text-xs"
                              >
                                未着手へ
                              </Button>
                            )}
                            {column.status !== 'in_progress' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => moveTask(task.id, 'in_progress')}
                                className="h-7 text-xs"
                              >
                                進行中へ
                              </Button>
                            )}
                            {column.status !== 'done' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => moveTask(task.id, 'done')}
                                className="h-7 text-xs"
                              >
                                完了へ
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
