import { AppSidebar } from "@/components/app-sidebar";
import { PresentationModeProvider } from "@/components/presentation-mode";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PresentationModeProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>{children}</SidebarInset>
      </SidebarProvider>
    </PresentationModeProvider>
  );
}
