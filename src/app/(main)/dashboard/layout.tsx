import type { ReactNode } from "react";

import { APP_LEVEL } from "@/config/app";
import { ClientManagementProvider } from "@/features/client-management/client-management-state";
import { DashboardShell } from "@/features/common/shell/dashboard-shell";
import { AppSidebar } from "@/navigation/app-sidebar";

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <DashboardShell appLevel={APP_LEVEL} Sidebar={AppSidebar}>
      <ClientManagementProvider>{children}</ClientManagementProvider>
    </DashboardShell>
  );
}
