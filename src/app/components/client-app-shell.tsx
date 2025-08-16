"use client";

import { useMemo, useState } from "react";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AppSidebar } from "./app-sidebar";
import ActiveSalesTabs from "./active-sales-tabs";
import { ActiveSalesProvider } from "./active-sales-provider";
import { Instance } from "../types/auth";
import Image from "next/image";

export default function ClientAppShell({
  company,
  children,
}: {
  company: Instance;
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  console.log("Sidebar state:", sidebarOpen);

  const crumb = useMemo(
    () => ({
      parent: "Aplicación",
      current: "Dashboard",
    }),
    []
  );

  return (
    <SidebarProvider open={sidebarOpen} onOpenChange={setSidebarOpen}>
      <AppSidebar company={company} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />

          {/* Logo y nombre de la empresa en el header */}
          <div className="hidden md:flex items-center gap-2">
            <Image
              src={
                company?.logo ||
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmPbd9LDgmghigNx7g5ktf-IOSu8PZOAmcLQ&s"
              }
              width={24}
              height={24}
              alt={`${company?.name} logo`}
              className="h-6 w-6 rounded border"
            />
            <span className="text-sm font-medium truncate max-w-[180px]">
              {company.name}
            </span>
          </div>

          <Separator
            orientation="vertical"
            className="ml-2 mr-2 h-4 hidden md:block"
          />

          <Breadcrumb className="min-w-0">
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href={`/app/${company.id}`}>
                  Aplicación
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Dashboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        {/* Pestañas persistentes de Ventas Activas */}
        <ActiveSalesProvider companyId={company.id}>
          <ActiveSalesTabs />
          <div className="flex-1 p-4">{children}</div>
        </ActiveSalesProvider>
      </SidebarInset>
    </SidebarProvider>
  );
}
