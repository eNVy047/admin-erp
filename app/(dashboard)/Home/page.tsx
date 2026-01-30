"use client"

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
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  UserCheck,
  UsersRound,
  DollarSign,
  Search,
  Bell,
  MessageSquare,
  Calendar,
  TrendingUp,
  Facebook,
  Twitter,
  Instagram,
  MoreVertical,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import data from "./data.json"

const iconMap = {
  users: Users,
  "user-check": UserCheck,
  "users-round": UsersRound,
  "dollar-sign": DollarSign,
}

const earningsData = [
  { name: "Jan", earnings: 30, expense: 20 },
  { name: "Feb", earnings: 35, expense: 25 },
  { name: "Mar", earnings: 40, expense: 30 },
  { name: "Apr", earnings: 45, expense: 35 },
  { name: "May", earnings: 38, expense: 28 },
  { name: "Jun", earnings: 42, expense: 32 },
  { name: "Jul", earnings: 40, expense: 30 },
  { name: "Aug", earnings: 43, expense: 33 },
  { name: "Sep", earnings: 41, expense: 31 },
  { name: "Oct", earnings: 44, expense: 34 },
  { name: "Nov", earnings: 39, expense: 29 },
  { name: "Dec", earnings: 46, expense: 36 },
]

const studentData = [
  { name: "Male", value: 55, color: "#f97316" },
  { name: "Female", value: 45, color: "#1e40af" },
]

export default function HomePage() {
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
                <MessageSquare className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs">
                  3
                </Badge>
              </Button>
            </div>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          {/* Metrics Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {data.metrics.map((metric, index) => {
              const Icon = iconMap[metric.icon as keyof typeof iconMap]
              return (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {metric.title}
                    </CardTitle>
                    {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{metric.value}</div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-green-500">{metric.change}</span>
                      <span>from last month</span>
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Charts Row */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            {/* Earnings Chart */}
            <Card className="lg:col-span-4">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Earnings</CardTitle>
                    <CardDescription>Monthly earnings and expenses</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    2023
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={earningsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="earnings" fill="#1e40af" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="expense" fill="#f97316" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="flex gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded bg-blue-700" />
                    <span className="text-sm text-muted-foreground">Earnings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded bg-orange-500" />
                    <span className="text-sm text-muted-foreground">Expense</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Students Chart */}
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Students</CardTitle>
                <CardDescription>Male vs Female distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={studentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {studentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded bg-orange-500" />
                      <span className="text-sm">Male</span>
                    </div>
                    <span className="text-sm font-medium">55%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded bg-blue-700" />
                      <span className="text-sm">Female</span>
                    </div>
                    <span className="text-sm font-medium">45%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Row */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Notice Board */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Notice Board</CardTitle>
                    <CardDescription>
                      Create a notice or find messages for you!
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {data.notices.map((notice, index) => (
                  <div key={index} className="flex gap-3 pb-4 border-b last:border-0">
                    <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm">{notice.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {notice.description}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-muted-foreground">
                          {notice.date}
                        </span>
                        <div className="flex items-center gap-1">
                          <Facebook className="h-3 w-3 text-muted-foreground" />
                          <Twitter className="h-3 w-3 text-muted-foreground" />
                          <Instagram className="h-3 w-3 text-muted-foreground" />
                        </div>
                        <div className="flex items-center gap-1 ml-auto">
                          <span className="text-xs text-muted-foreground">
                            {notice.views} views
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Community Card */}
            <Card className="bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-950 dark:to-orange-950">
              <CardHeader>
                <CardTitle>Join the community</CardTitle>
                <CardDescription>
                  Join different community and keep updated with the live notices and messages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Explore now</Button>
                <div className="mt-4 h-32 bg-muted/50 rounded-lg flex items-center justify-center">
                  <Users className="h-12 w-12 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
