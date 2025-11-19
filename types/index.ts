export type UserProfile = {
  id: string
  user_id: string
  business_name: string | null
  owner_name: string | null
  postal_code: string | null
  address: string | null
  phone: string | null
  logo_url: string | null
  created_at: string
  updated_at: string
}

export type Client = {
  id: string
  user_id: string
  name: string
  postal_code: string | null
  address: string | null
  contact_person: string | null
  email: string | null
  phone: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export type ProjectStatus =
  | 'lead'
  | 'negotiation'
  | 'contracted'
  | 'in_progress'
  | 'completed'
  | 'lost'

export type Project = {
  id: string
  user_id: string
  client_id: string | null
  name: string
  description: string | null
  status: ProjectStatus
  amount: number | null
  start_date: string | null
  end_date: string | null
  created_at: string
  updated_at: string
}

export type InvoiceType = 'invoice' | 'quote' | 'delivery_note'
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'

export type Invoice = {
  id: string
  user_id: string
  client_id: string
  project_id: string | null
  invoice_number: string
  type: InvoiceType
  issue_date: string
  due_date: string | null
  status: InvoiceStatus
  subtotal: number
  tax: number
  total: number
  notes: string | null
  created_at: string
  updated_at: string
}

export type InvoiceItem = {
  id: string
  invoice_id: string
  name: string
  description: string | null
  quantity: number
  unit_price: number
  amount: number
  order: number
  created_at: string
}

export type TransactionType = 'income' | 'expense'

export type Transaction = {
  id: string
  user_id: string
  category_id: string | null
  project_id: string | null
  invoice_id: string | null
  type: TransactionType
  transaction_date: string
  amount: number
  description: string
  receipt_url: string | null
  created_at: string
  updated_at: string
}

export type CategoryType = 'income' | 'expense'

export type Category = {
  id: string
  user_id: string
  name: string
  type: CategoryType
  color: string
  order: number
  created_at: string
  updated_at: string
}

export type TaskStatus = 'todo' | 'in_progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: string
  user_id: string
  project_id: string | null
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  due_date: string | null
  order: number
  created_at: string
  updated_at: string
}

export type InquiryStatus = 'open' | 'in_progress' | 'resolved'
export type InquiryPriority = 'low' | 'medium' | 'high'

export type Inquiry = {
  id: string
  user_id: string
  client_id: string | null
  project_id: string | null
  subject: string
  content: string
  status: InquiryStatus
  priority: InquiryPriority
  created_at: string
  updated_at: string
}

export type InquiryComment = {
  id: string
  inquiry_id: string
  user_id: string
  content: string
  created_at: string
}

export type Document = {
  id: string
  user_id: string
  project_id: string | null
  folder_id: string | null
  title: string
  content: string | null
  file_url: string | null
  created_at: string
  updated_at: string
}
