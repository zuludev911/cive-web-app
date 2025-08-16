"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { Home, Package, ShoppingCart, BarChart3, Settings } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { Instance } from "../types/auth";
import Image from "next/image";

export function AppSidebar({
  company,
  className,
}: {
  company?: Instance;
  className?: string;
}) {
  const params = useParams<{ companyId: string }>();
  const companyId = params?.companyId || company?.id;
  const pathname = usePathname();

  const items = useMemo(
    () => [
      { title: "Dashboard", icon: Home, href: `/app/${companyId}` },
      {
        title: "Productos",
        icon: Package,
        href: `/app/${companyId}/products`,
      },
      { title: "Ventas", icon: ShoppingCart, href: `/app/${companyId}/ventas` },
      {
        title: "Reportes",
        icon: BarChart3,
        href: `/app/${companyId}/reports`,
      },
      {
        title: "Configuración",
        icon: Settings,
        href: `/app/${companyId}/settings`,
      },
    ],
    [companyId]
  );

  return (
    <Sidebar collapsible="icon" className={cn(className)}>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-3 p-2">
          <Image
            src={
              company?.logo ||
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmPbd9LDgmghigNx7g5ktf-IOSu8PZOAmcLQ&s"
            }
            width={32}
            height={32}
            alt={`${company?.name} logo`}
            className="h-8 w-8 rounded-md border"
          />
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">{company?.name}</div>
            <div className="truncate text-xs text-muted-foreground">
              Inventario y Ventas
            </div>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>General</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                    >
                      <Link href={item.href}>
                        <Icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
