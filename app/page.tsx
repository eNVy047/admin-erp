import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Users
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
              A
            </div>
            <span className="text-lg font-bold tracking-tight">Admin ERP</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
              Testimonials
            </Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">
                Log in
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 lg:py-32">
          {/* Background Gradient */}
          <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-slate-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px]">
            <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 mb-6">
              <Badge variant="outline" className="mr-2 text-primary border-primary/20">v2.0</Badge>
              Now with AI-powered analytics
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl mx-auto">
              Manage Your University <br className="hidden sm:inline" />
              <span className="text-primary">Like a Modern Enterprise</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Streamline administration, track student progress, and oversee exams with the most comprehensive ERP solution designed for higher education.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all">
                  Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Book a Demo
                </Button>
              </Link>
            </div>

            {/* Dashboard Preview Mockup */}
            <div className="mt-16 relative mx-auto max-w-5xl rounded-xl border bg-background p-2 shadow-2xl skew-y-1 transform transition-all hover:skew-y-0 duration-700">
              <div className="rounded-lg border bg-muted/50 p-4 aspect-[16/9] flex items-center justify-center text-muted-foreground">
                {/* Placeholder for actual dashboard image */}
                <div className="text-center">
                  <LayoutDashboard className="h-20 w-20 mx-auto opacity-20 mb-4" />
                  <p className="text-sm">Interactive Dashboard Preview</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y bg-muted/50 py-12">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold">50+</h3>
                <p className="text-sm text-muted-foreground">Partner Universities</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold">15k+</h3>
                <p className="text-sm text-muted-foreground">Students Managed</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold">99.9%</h3>
                <p className="text-sm text-muted-foreground">Uptime Guarantee</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold">24/7</h3>
                <p className="text-sm text-muted-foreground">Expert Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground">
                Key Features
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything you need to run your campus</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our platform provides a complete suite of tools to handle every aspect of university management, from admission to alumni.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
              <Card className="bg-gradient-to-br from-card to-muted/50 border-muted">
                <CardHeader>
                  <Users className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Student Profiles</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Comprehensive digital profiles for every student, tracking academic history, attendance, and personal details in one secure place.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-card to-muted/50 border-muted">
                <CardHeader>
                  <BarChart3 className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Advanced Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Gain actionable insights into institutional performance with AI-driven reports on grades, attendance trends, and resource utilization.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-card to-muted/50 border-muted">
                <CardHeader>
                  <ShieldCheck className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Secure & Compliant</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Enterprise-grade security with role-based access control (RBAC), ensuring sensitive data remains protected and FERPA/GDPR compliant.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-card to-muted/50 border-muted">
                <CardHeader>
                  <GraduationCap className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Exam Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Streamline examination scheduling, hall ticket generation, and result publishing with automated grading integration.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-card to-muted/50 border-muted">
                <CardHeader>
                  <BookOpen className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Curriculum Planning</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Dynamic syllabus management tools that allow faculty to plan courses, track progress, and share resources effortlessly.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-card to-muted/50 border-muted">
                <CardHeader>
                  <LayoutDashboard className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Custom Dashboards</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Personalized views for Admins, Teachers, and Students, surfacing only the most relevant information and actions for each role.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
          <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to transform your institution?</h2>
            <p className="mx-auto mt-4 max-w-[700px] text-primary-foreground/80 md:text-xl">
              Join the leading universities already using Admin ERP to deliver a world-class educational experience.
            </p>
            <Button size="lg" variant="secondary" className="mt-8 h-12 px-8 text-primary font-bold">
              <Link href="/auth/register">Get Started Now</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <span className="text-lg font-bold">Admin ERP</span>
              <p className="text-sm text-muted-foreground">
                Empowering meaningful education through intelligent technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Features</Link></li>
                <li><Link href="#" className="hover:text-foreground">Pricing</Link></li>
                <li><Link href="#" className="hover:text-foreground">Roadmap</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">About Us</Link></li>
                <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
                <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-foreground">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Admin ERP Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
