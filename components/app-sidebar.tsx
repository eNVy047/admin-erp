"use client"

import * as React from "react"
import {
  ArchiveX,
  Command,
  File,
  Inbox,
  Send,
  Trash2,
  AudioWaveform,
  BookOpen,
  Bot,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  Library,
  User,
  Home,
  GraduationCap,
  School,
  CreditCard,
  Book,
  LayoutGrid,
  Layers,
  FileQuestion,
  Calendar,
  Bell,
  Building,
} from "lucide-react"
import Image from "next/image"

import { NavUser } from "@/components/nav-user"
import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
// import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  SidebarRail,
} from "@/components/ui/sidebar"

// Combined data
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Inbox",
      url: "#",
      icon: Inbox,
      isActive: true,
    },
    {
      title: "Apps",
      url: "#",
      icon: File,
      isActive: false,
    },

  ],

  navSecondary: [
    {
      title: "Home",
      url: "/Home",
      icon: Home,
      items: [
        { title: "Admin", url: "/Home" },
        { title: "Teachers", url: "/Teachers" },
        { title: "Students", url: "/Students" },
      ],
    },
    {
      title: "Students",
      url: "/Students",
      icon: GraduationCap,
      items: [
        { title: "Genesis", url: "/Students" },
        { title: "Explorer", url: "/Students" },
        { title: "Quantum", url: "/Students" },
      ],
    },
    {
      title: "Teachers",
      url: "/Teachers",
      icon: School,
      items: [
        { title: "Introduction", url: "/Teachers" },
        { title: "Get Started", url: "/Teachers" },
        { title: "Tutorials", url: "/Teachers" },
        { title: "Changelog", url: "/Teachers" },
      ],
    },
    {
      title: "Library",
      url: "/Library",
      icon: Library,
      items: [
        { title: "Books", url: "/Library" },
        { title: "Journals", url: "/Library" },
        { title: "Magazines", url: "/Library" },
        { title: "Newspapers", url: "/Library" },
      ],
    },
    {
      title: "Accounts",
      url: "/Accounts",
      icon: CreditCard,
      items: [
        { title: "Super Admin", url: "/Accounts" },
        { title: "Admin", url: "/Accounts" },
        { title: "Teacher", url: "/Accounts" },
        { title: "Student", url: "/Accounts" },
      ],
    },
    {
      title: "Subjects",
      url: "/Subjects",
      icon: Book,
      items: [
        { title: "Mathematics", url: "/Subjects" },
        { title: "Science", url: "/Subjects" },
        { title: "Social Studies", url: "/Subjects" },
        { title: "English", url: "/Subjects" },
      ],
    },
    {
      title: "Courses",
      url: "/Courses",
      icon: BookOpen,
      items: [
        { title: "Course 1", url: "/Courses/Course1" },
        { title: "Course 2", url: "/Courses/Course2" },
        { title: "Course 3", url: "/Courses/Course3" },
      ],
    },
    {
      title: "Sections",
      url: "/Sections",
      icon: Layers,
      items: [
        { title: "Section 1", url: "/Sections" },
        { title: "Section 2", url: "/Sections" },
        { title: "Section 3", url: "/Sections" },
      ],
    },
    {
      title: "Exams",
      url: "/Exams",
      icon: FileQuestion,
      items: [
        { title: "Exam 1", url: "/Exams" },
        { title: "Quizzes", url: "/Exams" },
        { title: "Assignments", url: "/Exams" },
      ],
    },
    {
      title: "Routines",
      url: "/Routines",
      icon: Calendar,
      items: [
        { title: "Routine 1", url: "/Routines" },
        { title: "Routine 2", url: "/Routines" },
        { title: "Routine 3", url: "/Routines" },
      ],
    },
    {
      title: "Notices",
      url: "/Notices",
      icon: Bell,
      items: [
        { title: "Notice 1", url: "/Notices" },
        { title: "Notice 2", url: "/Notices" },
        { title: "Notice 3", url: "/Notices" },
      ],
    },
    {
      title: "Hostels",
      url: "/Hostels",
      icon: Building,
      items: [
        { title: "Hostel 1", url: "/Hostels" },
        { title: "Hostel 2", url: "/Hostels" },
        { title: "Hostel 3", url: "/Hostels" },
      ],
    },
    {
      title: "Settings",
      url: "/Settings",
      icon: Settings2,
      items: [
        { title: "Settings 1", url: "/Settings" },
        { title: "Settings 2", url: "/Settings" },
        { title: "Settings 3", url: "/Settings" },
      ],
    },

  ]
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [activeItem, setActiveItem] = React.useState(data.navMain[0])
  const { setOpen } = useSidebar()

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}
    >
      {/* Primary icon sidebar */}
      <Sidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
                <a href="#">
                  <div className="flex aspect-square size-12 items-center justify-center rounded-lg overflow-hidden">
                    <Image
                      src="/logo.png"
                      alt="Logo"
                      width={48}
                      height={48}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">Acme Inc</span>
                    <span className="truncate text-xs">Enterprise</span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {data.navMain.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={{
                        children: item.title,
                        hidden: false,
                      }}
                      onClick={() => {
                        setActiveItem(item)
                        setOpen(true)
                      }}
                      isActive={activeItem?.title === item.title}
                      className="px-2.5 md:px-2"
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>


      </Sidebar>

      {/* Secondary Sidebar (replaces mails section) */}
      <Sidebar collapsible="none" className="hidden flex-1 md:flex">

        <SidebarContent>
          <NavMain items={data.navSecondary} />
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={data.user} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    </Sidebar>
  )
}
