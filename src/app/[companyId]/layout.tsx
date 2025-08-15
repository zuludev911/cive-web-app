"use client";

import { notFound } from "next/navigation";
import ClientAppShell from "@/components/client-app-shell";
import { useAuthStore } from "@/store/useAuthStore";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { selectedInstance } = useAuthStore();

  console.log("selectedInstance", selectedInstance);
  if (!selectedInstance) {
    notFound();
  }

  return <ClientAppShell company={selectedInstance}>{children}</ClientAppShell>;
}
