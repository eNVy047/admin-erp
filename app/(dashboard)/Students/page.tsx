"use client"

import { useEffect, useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Search,
  Bell,
  Calendar,
  CheckCircle,
  Edit,
  Trash2,
  MoreVertical,
  TrendingUp,
} from "lucide-react"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import { fetcher } from "@/lib/api"

// Interfaces matching the data structure
interface StudentData {
  title: string
  description: string
  profile: {
    name: string
    location: string
    description: string
  }
  stats: {
    title: string
    value: string
    period: string
    description: string
    icon: string
  }[]
  attendance: {
    total: string
    present: number
    absent: number
  }
  items: {
    title: string
    description: string
  }[]
  exams: {
    examName: string
    studentId: string
    class: string
    subject: string
    grade: string
    date: string
  }[]
}

const iconMap = {
  bell: Bell,
  calendar: Calendar,
  "check-circle": CheckCircle,
}

export default function StudentsPage() {
  const [data, setData] = useState<StudentData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        // First try to fetch data
        let result = await fetcher("/students/dashboard")

        // If no data (or empty), seed it automatically for this demo
        if (!result.data) {
          console.log("No data found, seeding defaults...")
          await fetcher("/students/seed", { method: "POST" })
          result = await fetcher("/students/dashboard")
        }

        setData(result.data)
      } catch (err) {
        console.error(err)
        setError("Failed to load student data. Please ensure the backend is running.")
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <div className="text-red-500 text-xl">{error || "No data available"}</div>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </div>
    )
  }

  const attendanceData = [
    { name: "Present", value: data.attendance.present, color: "#8b5cf6" },
    { name: "Absent", value: data.attendance.absent, color: "#f97316" },
  ]

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "350px",
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <SidebarInset>
        <header className="bg-background sticky top-0 z-10 flex shrink-0 items-center gap-4 border-b px-4 py-3">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex flex-1 items-center gap-4">
            <h1 className="text-lg font-semibold">{data.title}</h1>
            <div className="ml-auto flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  className="w-64 pl-8"
                />
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          {/* Profile Card */}
          <Card className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950">
            <CardContent className="p-6">
              <div className="flex items-start gap-6">
                <Avatar className="h-24 w-24 border-4 border-background">
                  <AvatarImage src="/placeholder-avatar.jpg" />
                  <AvatarFallback className="text-2xl bg-purple-500 text-white">
                    {data.profile.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold">{data.profile.name}</h2>
                  <p className="text-muted-foreground mt-1">{data.profile.location}</p>
                  <p className="text-sm text-muted-foreground mt-3 max-w-2xl">
                    {data.profile.description}
                  </p>
                  <Button className="mt-4" variant="outline">
                    View Full Profile
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {data.stats.map((stat, index) => {
              const Icon = iconMap[stat.icon as keyof typeof iconMap]
              return (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    {Icon && <Icon className="h-5 w-5 text-muted-foreground" />}
                    <Badge variant="secondary">{stat.period}</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <CardTitle className="text-sm mt-2">{stat.title}</CardTitle>
                    <CardDescription className="text-xs mt-1">
                      {stat.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Charts and Table Row */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* Attendance Chart */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Attendance</CardTitle>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={attendanceData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {attendanceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-center mt-2">
                  <p className="text-sm font-semibold">{data.attendance.total} Students</p>
                </div>
                <div className="space-y-2 mt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded bg-purple-500" />
                      <span className="text-sm">Present</span>
                    </div>
                    <span className="text-sm font-medium">{data.attendance.present}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded bg-orange-500" />
                      <span className="text-sm">Absent</span>
                    </div>
                    <span className="text-sm font-medium">{data.attendance.absent}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Exam Results Table */}
            <Card className="md:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>All Exam Results</CardTitle>
                    <CardDescription>Student examination records</CardDescription>
                  </div>
                </div>
                <div className="relative mt-4">
                  <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by name or roll"
                    className="pl-8"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12"></TableHead>
                      <TableHead>Exam Name</TableHead>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.exams.map((exam, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <input type="checkbox" className="rounded" />
                        </TableCell>
                        <TableCell className="font-medium">{exam.examName}</TableCell>
                        <TableCell>{exam.studentId}</TableCell>
                        <TableCell>{exam.class}</TableCell>
                        <TableCell>{exam.subject}</TableCell>
                        <TableCell>
                          <Badge variant={exam.grade === "A+" ? "default" : "secondary"}>
                            {exam.grade}
                          </Badge>
                        </TableCell>
                        <TableCell>{exam.date}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
