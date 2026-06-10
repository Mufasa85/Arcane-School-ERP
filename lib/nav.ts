import type { LucideIcon } from "lucide-react"
import {
  LayoutDashboard,
  Settings,
  Users,
  ShieldCheck,
  GraduationCap,
  UserCog,
  School,
  BookOpen,
  CalendarClock,
  ClipboardCheck,
  PenSquare,
  FileText,
  Receipt,
  CreditCard,
  ScrollText,
  AlertCircle,
  LineChart,
  MessageSquare,
  Mail,
  Bell,
} from "lucide-react"

export type ViewId =
  | "dashboard"
  | "settings"
  | "users"
  | "roles"
  | "students"
  | "teachers"
  | "classes"
  | "courses"
  | "schedules"
  | "attendance"
  | "grades"
  | "reportcard"
  | "fees"
  | "payments"
  | "receipts"
  | "debts"
  | "finance-reports"
  | "sms"
  | "emails"
  | "notifications"
  | "results"
  | "statistics"

export interface NavItem {
  id: ViewId
  label: string
  icon: LucideIcon
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: "Général",
    items: [{ id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard }],
  },
  {
    label: "Administration",
    items: [
      { id: "settings", label: "Paramètres de l'école", icon: Settings },
      { id: "users", label: "Utilisateurs", icon: Users },
      { id: "roles", label: "Rôles et permissions", icon: ShieldCheck },
    ],
  },
  {
    label: "Académique",
    items: [
      { id: "students", label: "Élèves", icon: GraduationCap },
      { id: "teachers", label: "Enseignants", icon: UserCog },
      { id: "classes", label: "Classes", icon: School },
      { id: "courses", label: "Cours", icon: BookOpen },
      { id: "schedules", label: "Horaires", icon: CalendarClock },
      { id: "attendance", label: "Présences", icon: ClipboardCheck },
      { id: "grades", label: "Notes et évaluations", icon: PenSquare },
      { id: "reportcard", label: "Bulletins", icon: FileText },
    ],
  },
  {
    label: "Finance",
    items: [
      { id: "fees", label: "Frais scolaires", icon: Receipt },
      { id: "payments", label: "Paiements", icon: CreditCard },
      { id: "receipts", label: "Reçus", icon: ScrollText },
      { id: "debts", label: "Dettes", icon: AlertCircle },
      { id: "finance-reports", label: "Rapports financiers", icon: LineChart },
    ],
  },
  {
    label: "Communication",
    items: [
      { id: "sms", label: "SMS", icon: MessageSquare },
      { id: "emails", label: "Emails", icon: Mail },
      { id: "notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    label: "Rapports",
    items: [
      { id: "results", label: "Résultats", icon: FileText },
      { id: "statistics", label: "Statistiques", icon: LineChart },
    ],
  },
]

export const viewLabels: Record<ViewId, string> = Object.fromEntries(
  navGroups.flatMap((g) => g.items.map((i) => [i.id, i.label])),
) as Record<ViewId, string>
