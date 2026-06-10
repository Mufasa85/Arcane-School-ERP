import type {
  School,
  Student,
  Teacher,
  SchoolClass,
  Course,
  Payment,
  AppUser,
  GradeRow,
} from "./types"

// Default white/black colors in OKLCH format for topbar
const DEFAULT_WHITE_BG = "0.985 0 0"  // White background
const DEFAULT_BLACK_TEXT = "0.15 0 0"   // Black text for topbar
const DEFAULT_BLACK_ICON = "0.15 0 0"   // Black icons for topbar

export const schools: School[] = [
  {
    id: "sch-athenee",
    name: "Athénée Royal de Kinshasa",
    shortName: "Athénée Royal",
    type: "Humanités",
    logoText: "AR",
    logoUrl: "",
    brand: "0.45 0.13 250",
    brandForeground: "0.985 0 0",
    address: "12, Avenue de la Justice, Gombe, Kinshasa",
    phone: "+243 81 234 5678",
    email: "contact@athenee-royal.cd",
    website: "www.athenee-royal.cd",
    director: "Dr. Émile Tshibangu",
    schoolYear: "2025 – 2026",
    motto: "Savoir, Discipline, Excellence",
    topbarBg: DEFAULT_WHITE_BG,
    topbarText: DEFAULT_BLACK_TEXT,
    topbarIcon: DEFAULT_BLACK_ICON,
    topbarAccent: "0.45 0.13 250",
    sidebarBg: DEFAULT_WHITE_BG,
    sidebarText: DEFAULT_WHITE_BG,
    sidebarIcon: DEFAULT_WHITE_BG,
    sidebarAccent: "0.45 0.13 250",
  },
  {
    id: "sch-lumiere",
    name: "Complexe Scolaire La Lumière",
    shortName: "La Lumière",
    type: "Primaire",
    logoText: "CL",
    logoUrl: "",
    brand: "0.55 0.14 35",
    brandForeground: "0.985 0 0",
    address: "45, Boulevard Lumumba, Limete, Kinshasa",
    phone: "+243 84 555 1212",
    email: "info@cs-lumiere.cd",
    website: "www.cs-lumiere.cd",
    director: "Mme. Béatrice Mukendi",
    schoolYear: "2025 – 2026",
    motto: "Grandir dans la lumière",
    topbarBg: DEFAULT_WHITE_BG,
    topbarText: DEFAULT_BLACK_TEXT,
    topbarIcon: DEFAULT_BLACK_ICON,
    topbarAccent: "0.55 0.14 35",
    sidebarBg: DEFAULT_WHITE_BG,
    sidebarText: DEFAULT_WHITE_BG,
    sidebarIcon: DEFAULT_WHITE_BG,
    sidebarAccent: "0.55 0.14 35",
  },
  {
    id: "sch-technique",
    name: "Institut Technique Industriel",
    shortName: "ITI Ndjili",
    type: "Centre de formation",
    logoText: "IT",
    logoUrl: "",
    brand: "0.50 0.10 160",
    brandForeground: "0.985 0 0",
    address: "8, Route de l'Aéroport, Ndjili, Kinshasa",
    phone: "+243 89 777 3434",
    email: "secretariat@iti-ndjili.cd",
    website: "www.iti-ndjili.cd",
    director: "Ing. Patrick Kabongo",
    schoolYear: "2025 – 2026",
    motto: "La technique au service du progrès",
    topbarBg: DEFAULT_WHITE_BG,
    topbarText: DEFAULT_BLACK_TEXT,
    topbarIcon: DEFAULT_BLACK_ICON,
    topbarAccent: "0.50 0.10 160",
    sidebarBg: DEFAULT_WHITE_BG,
    sidebarText: DEFAULT_WHITE_BG,
    sidebarIcon: DEFAULT_WHITE_BG,
    sidebarAccent: "0.50 0.10 160",
  },
]

export const classes: SchoolClass[] = [
  { id: "cl-1", schoolId: "sch-athenee", level: "1ère Humanité", section: "A", option: "Scientifique", titulaire: "M. Joseph Ilunga", capacity: 40, enrolled: 38 },
  { id: "cl-2", schoolId: "sch-athenee", level: "2ème Humanité", section: "B", option: "Commerciale", titulaire: "Mme. Sarah Mbuyi", capacity: 40, enrolled: 35 },
  { id: "cl-3", schoolId: "sch-athenee", level: "3ème Humanité", section: "A", option: "Littéraire", titulaire: "M. André Kasongo", capacity: 35, enrolled: 31 },
  { id: "cl-4", schoolId: "sch-athenee", level: "4ème Humanité", section: "C", option: "Scientifique", titulaire: "Mme. Grace Lukusa", capacity: 35, enrolled: 33 },
  { id: "cl-5", schoolId: "sch-lumiere", level: "1ère Primaire", section: "A", option: "—", titulaire: "Mme. Rose Nkulu", capacity: 30, enrolled: 28 },
  { id: "cl-6", schoolId: "sch-lumiere", level: "2ème Primaire", section: "A", option: "—", titulaire: "M. Daniel Mbiya", capacity: 30, enrolled: 29 },
  { id: "cl-7", schoolId: "sch-lumiere", level: "3ème Primaire", section: "B", option: "—", titulaire: "Mme. Esther Kalala", capacity: 30, enrolled: 27 },
  { id: "cl-8", schoolId: "sch-technique", level: "1ère Technique", section: "A", option: "Électricité", titulaire: "Ing. Marc Tshala", capacity: 25, enrolled: 24 },
  { id: "cl-9", schoolId: "sch-technique", level: "2ème Technique", section: "A", option: "Mécanique", titulaire: "Ing. Paul Mutombo", capacity: 25, enrolled: 22 },
]

const firstNamesM = ["Jean", "Patrick", "David", "Joël", "Emmanuel", "Christian", "Gloire", "Benjamin", "Samuel", "Daniel"]
const firstNamesF = ["Marie", "Grace", "Esther", "Sarah", "Ruth", "Deborah", "Naomi", "Rachel", "Sephora", "Divine"]
const lastNames = ["Kabamba", "Mukendi", "Ilunga", "Tshibangu", "Mbuyi", "Kalala", "Lukusa", "Nkulu", "Kasongo", "Mutombo", "Kabongo", "Mbiya", "Tshala", "Ngoyi", "Bukasa"]

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length]
}

function buildStudents(): Student[] {
  const out: Student[] = []
  let counter = 1
  for (const cls of classes) {
    const count = Math.min(cls.enrolled, 12)
    for (let i = 0; i < count; i++) {
      const gender: "M" | "F" = (counter + i) % 2 === 0 ? "M" : "F"
      const first = gender === "M" ? pick(firstNamesM, counter + i) : pick(firstNamesF, counter + i)
      const last = pick(lastNames, counter * 3 + i)
      const year = 2008 + ((counter + i) % 7)
      const month = ((counter + i) % 12) + 1
      const day = ((counter * 2 + i) % 27) + 1
      out.push({
        id: `st-${counter}`,
        schoolId: cls.schoolId,
        matricule: `${cls.schoolId.slice(4, 7).toUpperCase()}-${String(2025).slice(2)}${String(counter).padStart(3, "0")}`,
        firstName: first,
        lastName: last,
        gender,
        birthDate: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
        classId: cls.id,
        address: `${(i + 1) * 4}, Avenue ${pick(lastNames, i)}, Kinshasa`,
        guardian: `${pick(firstNamesM, i + 2)} ${last}`,
        guardianPhone: `+243 8${(counter % 9) + 1} ${String(100 + counter).padStart(3, "0")} ${String(1000 + counter * 7).slice(0, 4)}`,
        status: (counter + i) % 11 === 0 ? "Inactif" : "Actif",
        enrolledOn: `2025-09-${String(((counter + i) % 27) + 1).padStart(2, "0")}`,
      })
      counter++
    }
  }
  return out
}

export const students: Student[] = buildStudents()

export const teachers: Teacher[] = [
  { id: "te-1", schoolId: "sch-athenee", firstName: "Joseph", lastName: "Ilunga", gender: "M", subjects: ["Mathématiques", "Physique"], phone: "+243 81 111 2233", email: "j.ilunga@athenee-royal.cd", salary: 850, seniority: 12, status: "Actif" },
  { id: "te-2", schoolId: "sch-athenee", firstName: "Sarah", lastName: "Mbuyi", gender: "F", subjects: ["Comptabilité", "Économie"], phone: "+243 82 222 3344", email: "s.mbuyi@athenee-royal.cd", salary: 780, seniority: 8, status: "Actif" },
  { id: "te-3", schoolId: "sch-athenee", firstName: "André", lastName: "Kasongo", gender: "M", subjects: ["Français", "Histoire"], phone: "+243 83 333 4455", email: "a.kasongo@athenee-royal.cd", salary: 720, seniority: 15, status: "Actif" },
  { id: "te-4", schoolId: "sch-athenee", firstName: "Grace", lastName: "Lukusa", gender: "F", subjects: ["Biologie", "Chimie"], phone: "+243 84 444 5566", email: "g.lukusa@athenee-royal.cd", salary: 760, seniority: 6, status: "Désactivé" },
  { id: "te-5", schoolId: "sch-lumiere", firstName: "Rose", lastName: "Nkulu", gender: "F", subjects: ["Lecture", "Calcul"], phone: "+243 85 555 6677", email: "r.nkulu@cs-lumiere.cd", salary: 540, seniority: 9, status: "Actif" },
  { id: "te-6", schoolId: "sch-lumiere", firstName: "Daniel", lastName: "Mbiya", gender: "M", subjects: ["Éveil", "Écriture"], phone: "+243 86 666 7788", email: "d.mbiya@cs-lumiere.cd", salary: 520, seniority: 4, status: "Actif" },
  { id: "te-7", schoolId: "sch-technique", firstName: "Marc", lastName: "Tshala", gender: "M", subjects: ["Électricité", "Dessin technique"], phone: "+243 87 777 8899", email: "m.tshala@iti-ndjili.cd", salary: 690, seniority: 11, status: "Actif" },
  { id: "te-8", schoolId: "sch-technique", firstName: "Paul", lastName: "Mutombo", gender: "M", subjects: ["Mécanique", "Technologie"], phone: "+243 88 888 9900", email: "p.mutombo@iti-ndjili.cd", salary: 700, seniority: 13, status: "Actif" },
]

export const courses: Course[] = [
  { id: "co-1", schoolId: "sch-athenee", name: "Mathématiques", coefficient: 5, teacher: "M. Joseph Ilunga", hoursPerWeek: 6 },
  { id: "co-2", schoolId: "sch-athenee", name: "Physique", coefficient: 4, teacher: "M. Joseph Ilunga", hoursPerWeek: 4 },
  { id: "co-3", schoolId: "sch-athenee", name: "Français", coefficient: 4, teacher: "M. André Kasongo", hoursPerWeek: 5 },
  { id: "co-4", schoolId: "sch-athenee", name: "Biologie", coefficient: 3, teacher: "Mme. Grace Lukusa", hoursPerWeek: 3 },
  { id: "co-5", schoolId: "sch-athenee", name: "Histoire", coefficient: 2, teacher: "M. André Kasongo", hoursPerWeek: 2 },
  { id: "co-6", schoolId: "sch-athenee", name: "Anglais", coefficient: 3, teacher: "Mme. Sarah Mbuyi", hoursPerWeek: 3 },
  { id: "co-7", schoolId: "sch-lumiere", name: "Lecture", coefficient: 4, teacher: "Mme. Rose Nkulu", hoursPerWeek: 6 },
  { id: "co-8", schoolId: "sch-lumiere", name: "Calcul", coefficient: 4, teacher: "Mme. Rose Nkulu", hoursPerWeek: 5 },
  { id: "co-9", schoolId: "sch-technique", name: "Électricité", coefficient: 5, teacher: "Ing. Marc Tshala", hoursPerWeek: 8 },
  { id: "co-10", schoolId: "sch-technique", name: "Mécanique", coefficient: 5, teacher: "Ing. Paul Mutombo", hoursPerWeek: 8 },
]

function buildPayments(): Payment[] {
  const out: Payment[] = []
  const methods: Payment["method"][] = ["Espèces", "Mobile Money", "Virement"]
  students.forEach((s, i) => {
    const total = s.schoolId === "sch-lumiere" ? 300 : s.schoolId === "sch-technique" ? 450 : 600
    const ratio = [1, 1, 0.5, 1, 0.75, 1, 0, 1][i % 8]
    const amount = Math.round(total * ratio)
    const status: Payment["status"] = ratio === 1 ? "Payé" : ratio === 0 ? "En retard" : "Partiel"
    out.push({
      id: `pay-${i + 1}`,
      schoolId: s.schoolId,
      studentId: s.id,
      amount,
      total,
      method: pick(methods, i),
      date: `2025-${String((i % 4) + 9).padStart(2, "0")}-${String((i % 27) + 1).padStart(2, "0")}`,
      status,
    })
  })
  return out
}

export const payments: Payment[] = buildPayments()

export const users: AppUser[] = [
  { id: "u-1", schoolId: "sch-athenee", name: "Dr. Émile Tshibangu", email: "directeur@athenee-royal.cd", role: "Directeur", status: "Actif" },
  { id: "u-2", schoolId: "sch-athenee", name: "Claudine Mwamba", email: "admin@athenee-royal.cd", role: "Administrateur", status: "Actif" },
  { id: "u-3", schoolId: "sch-athenee", name: "Joseph Ilunga", email: "j.ilunga@athenee-royal.cd", role: "Enseignant", status: "Actif" },
  { id: "u-4", schoolId: "sch-athenee", name: "Pascal Ngandu", email: "compta@athenee-royal.cd", role: "Comptable", status: "Actif" },
  { id: "u-5", schoolId: "sch-athenee", name: "Lydie Kapinga", email: "secretariat@athenee-royal.cd", role: "Secrétaire", status: "Suspendu" },
  { id: "u-6", schoolId: "sch-lumiere", name: "Mme. Béatrice Mukendi", email: "directeur@cs-lumiere.cd", role: "Directeur", status: "Actif" },
  { id: "u-7", schoolId: "sch-lumiere", name: "Rose Nkulu", email: "r.nkulu@cs-lumiere.cd", role: "Enseignant", status: "Actif" },
  { id: "u-8", schoolId: "sch-technique", name: "Ing. Patrick Kabongo", email: "directeur@iti-ndjili.cd", role: "Directeur", status: "Actif" },
  { id: "u-9", schoolId: "sch-technique", name: "Marc Tshala", email: "m.tshala@iti-ndjili.cd", role: "Enseignant", status: "Actif" },
]

/* ---- Charts data per school ---- */

export const enrollmentTrend: Record<string, { month: string; eleves: number }[]> = {
  "sch-athenee": [
    { month: "Sep", eleves: 118 }, { month: "Oct", eleves: 124 }, { month: "Nov", eleves: 129 },
    { month: "Déc", eleves: 131 }, { month: "Jan", eleves: 134 }, { month: "Fév", eleves: 137 },
  ],
  "sch-lumiere": [
    { month: "Sep", eleves: 72 }, { month: "Oct", eleves: 78 }, { month: "Nov", eleves: 81 },
    { month: "Déc", eleves: 83 }, { month: "Jan", eleves: 84 }, { month: "Fév", eleves: 84 },
  ],
  "sch-technique": [
    { month: "Sep", eleves: 38 }, { month: "Oct", eleves: 42 }, { month: "Nov", eleves: 44 },
    { month: "Déc", eleves: 45 }, { month: "Jan", eleves: 46 }, { month: "Fév", eleves: 46 },
  ],
}

export const paymentTrend: Record<string, { month: string; montant: number }[]> = {
  "sch-athenee": [
    { month: "Sep", montant: 18400 }, { month: "Oct", montant: 21200 }, { month: "Nov", montant: 19800 },
    { month: "Déc", montant: 24500 }, { month: "Jan", montant: 22100 }, { month: "Fév", montant: 25600 },
  ],
  "sch-lumiere": [
    { month: "Sep", montant: 8200 }, { month: "Oct", montant: 9100 }, { month: "Nov", montant: 8800 },
    { month: "Déc", montant: 9600 }, { month: "Jan", montant: 9000 }, { month: "Fév", montant: 9900 },
  ],
  "sch-technique": [
    { month: "Sep", montant: 6800 }, { month: "Oct", montant: 7400 }, { month: "Nov", montant: 7100 },
    { month: "Déc", montant: 8000 }, { month: "Jan", montant: 7600 }, { month: "Fév", montant: 8300 },
  ],
}

export interface Notification {
  id: string
  schoolId: string
  title: string
  detail: string
  time: string
  type: "paiement" | "présence" | "système" | "académique"
}

export const notifications: Notification[] = [
  { id: "n1", schoolId: "sch-athenee", title: "Nouveau paiement reçu", detail: "Marie Kalala a réglé les frais du 2ème trimestre.", time: "Il y a 12 min", type: "paiement" },
  { id: "n2", schoolId: "sch-athenee", title: "Taux d'absence élevé", detail: "3ème Humanité A — 6 absences ce matin.", time: "Il y a 1 h", type: "présence" },
  { id: "n3", schoolId: "sch-athenee", title: "Bulletins disponibles", detail: "Les bulletins du 1er trimestre sont prêts à imprimer.", time: "Il y a 3 h", type: "académique" },
  { id: "n4", schoolId: "sch-athenee", title: "Sauvegarde effectuée", detail: "Sauvegarde automatique terminée avec succès.", time: "Hier", type: "système" },
  { id: "n5", schoolId: "sch-lumiere", title: "Nouvelle inscription", detail: "David Mbiya inscrit en 1ère Primaire A.", time: "Il y a 25 min", type: "académique" },
  { id: "n6", schoolId: "sch-lumiere", title: "Rappel de dette", detail: "5 élèves ont un solde impayé ce mois.", time: "Il y a 2 h", type: "paiement" },
  { id: "n7", schoolId: "sch-technique", title: "Atelier reporté", detail: "L'atelier de mécanique de 14h est reporté.", time: "Il y a 40 min", type: "académique" },
]

export interface Activity {
  id: string
  schoolId: string
  actor: string
  action: string
  time: string
}

export const activities: Activity[] = [
  { id: "a1", schoolId: "sch-athenee", actor: "Claudine Mwamba", action: "a inscrit un nouvel élève en 1ère Humanité A", time: "10:24" },
  { id: "a2", schoolId: "sch-athenee", actor: "Pascal Ngandu", action: "a enregistré un paiement de 600 USD", time: "09:58" },
  { id: "a3", schoolId: "sch-athenee", actor: "Joseph Ilunga", action: "a encodé les notes de Mathématiques", time: "09:15" },
  { id: "a4", schoolId: "sch-athenee", actor: "Lydie Kapinga", action: "a généré le rapport de présence journalier", time: "08:40" },
  { id: "a5", schoolId: "sch-lumiere", actor: "Béatrice Mukendi", action: "a modifié le thème de l'établissement", time: "11:02" },
  { id: "a6", schoolId: "sch-lumiere", actor: "Rose Nkulu", action: "a marqué les présences de 2ème Primaire A", time: "08:30" },
  { id: "a7", schoolId: "sch-technique", actor: "Patrick Kabongo", action: "a ajouté un nouvel enseignant", time: "10:45" },
]

/* deterministic grade generator for a class */
export function gradesForClass(classId: string, schoolId: string): GradeRow[] {
  const cls = classes.find((c) => c.id === classId)
  const courseList = courses.filter((c) => c.schoolId === schoolId).slice(0, 4)
  const cstudents = students.filter((s) => s.classId === classId)
  const rows: GradeRow[] = []
  cstudents.forEach((s, si) => {
    courseList.forEach((co, ci) => {
      const base = 8 + ((si * 3 + ci * 5) % 12)
      rows.push({
        studentId: s.id,
        course: co.name,
        interro: Math.min(20, base + (ci % 3)),
        exam: Math.min(20, base + ((si + ci) % 5)),
      })
    })
  })
  return rows
}
