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
import {
  Search,
  Bell,
  CheckCircle,
  Eye,
  TrendingUp,
  Plus,
  Pin,
  Calendar,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react"
import data from "./data.json"

const iconMap = {
  bell: Bell,
  "check-circle": CheckCircle,
  eye: Eye,
}

export default function NoticesPage() {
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
                  placeholder="Search notices..."
                  className="w-64 pl-8"
                />
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Notice
              </Button>
            </div>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          {/* Metrics Cards */}
          <div className="grid gap-4 md:grid-cols-3">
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
                      <span>this month</span>
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Notices List */}
          <div className="grid gap-4 md:grid-cols-1">
            {data.items.map((notice, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">{notice.title}</CardTitle>
                            {notice.pinned && (
                              <Badge variant="secondary" className="gap-1">
                                <Pin className="h-3 w-3" />
                                Pinned
                              </Badge>
                            )}
                          </div>
                          <CardDescription className="mt-1">
                            {notice.description}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-4">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {notice.date}
                        </span>
                        <div className="flex items-center gap-2">
                          <Facebook className="h-3 w-3 text-muted-foreground" />
                          <Twitter className="h-3 w-3 text-muted-foreground" />
                          <Instagram className="h-3 w-3 text-muted-foreground" />
                        </div>
                        <div className="flex items-center gap-1 ml-auto">
                          <Eye className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {notice.views} views
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
