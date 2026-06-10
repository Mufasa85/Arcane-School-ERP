export type SchoolType = "Primaire" | "Secondaire" | "Humanités" | "Centre de formation"

export interface School {
  id: string
  name: string
  shortName: string
  type: SchoolType
  logoText: string
  logoUrl: string
  /** OKLCH lightness/chroma/hue string used as the live brand accent */
  brand: string
  brandForeground: string
  address: string
  phone: string
  email: string
  website: string
  director: string
  schoolYear: string
  motto: string
  /** Topbar customization */
  topbarBg: string
  topbarText: string
  topbarIcon: string
  topbarAccent: string
  /** Sidebar customization */
  sidebarBg: string
  sidebarText: string
  sidebarIcon: string
  sidebarAccent: string
}

export interface Student {
  id: string
  schoolId: string
  matricule: string
  firstName: string
  lastName: string
  gender: "M" | "F"
  birthDate: string
  classId: string
  address: string
  guardian: string
  guardianPhone: string
  status: "Actif" | "Inactif"
  enrolledOn: string
}

export interface Teacher {
  id: string
  schoolId: string
  firstName: string
  lastName: string
  gender: "M" | "F"
  subjects: string[]
  phone: string
  email: string
  salary: number
  seniority: number
  status: "Actif" | "Désactivé"
}

export interface SchoolClass {
  id: string
  schoolId: string
  level: string
  section: string
  option: string
  titulaire: string
  capacity: number
  enrolled: number
}

export interface Course {
  id: string
  schoolId: string
  name: string
  coefficient: number
  teacher: string
  hoursPerWeek: number
}

export interface AttendanceRecord {
  studentId: string
  status: "Présent" | "Absent" | "Retard" | "Justifié"
}

export interface GradeRow {
  studentId: string
  course: string
  interro: number
  exam: number
}

export interface Payment {
  id: string
  schoolId: string
  studentId: string
  amount: number
  total: number
  method: "Espèces" | "Mobile Money" | "Virement"
  date: string
  status: "Payé" | "Partiel" | "En retard"
}

export interface AppUser {
  id: string
  schoolId: string
  name: string
  email: string
  role: "Directeur" | "Administrateur" | "Enseignant" | "Comptable" | "Secrétaire"
  status: "Actif" | "Suspendu"
}
