import { AppSidebar } from "@/components/module/sidebar/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { getUser } from "@/services/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  admin,
  seller,
  customer,
}: {
  admin: React.ReactNode;
  seller: React.ReactNode;
  customer: React.ReactNode;
}) {
  // type UserRole = "user" | "admin";
  // const userRole: UserRole = "user";

  const userData = await getUser();

  const { role } = userData || {};
  console.log(role);

  if (!role) {
    redirect("/login");
  }

  return (
    <SidebarProvider>
      <AppSidebar userRole={role} />

      <SidebarInset>
        <header className="sticky top-0 z-10 bg-background flex h-16 items-center justify-between px-4 border-b">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Breadcrumb className="hidden sm:flex">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/dashboard">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {" "}
                  {role === "admin"
                    ? "Admin"
                    : role === "seller"
                      ? "Seller"
                      : "Customer"}
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <main
          className={`p-4 relative  pt-6 min-h-[calc(100vh-4rem)] gradientBg`}
        >
          {role === "admin" ? admin : role === "seller" ? seller : customer}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
