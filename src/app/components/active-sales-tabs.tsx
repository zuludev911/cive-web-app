"use client"

import { X, Plus, CircleDollarSign } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useActiveSales } from "./active-sales-provider"
import { cn } from "@/lib/utils"

export default function ActiveSalesTabs({ className = "" }: { className?: string }) {
  const { tabs, activeId, setActive, closeSale, addSale } = useActiveSales()

  return (
    <div className={cn("flex items-center gap-2 overflow-x-auto border-b bg-background px-2 py-2", className)} role="tablist" aria-label="Ventas activas">
      <Button variant="secondary" size="sm" onClick={() => addSale()} className="shrink-0">
        <Plus className="mr-2 h-4 w-4" />
        Nueva venta
      </Button>
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {tabs.length === 0 ? (
          <div className="truncate text-sm text-muted-foreground">
            No hay ventas activas. Crea una nueva para comenzar.
          </div>
        ) : (
          tabs.map((t) => (
            <div
              key={t.id}
              role="tab"
              aria-selected={activeId === t.id}
              className={cn(
                "group flex max-w-xs items-center gap-2 rounded-md border px-2 py-1.5 text-sm",
                activeId === t.id ? "bg-secondary" : "bg-background"
              )}
            >
              <button
                className="flex min-w-0 items-center gap-2"
                onClick={() => setActive(t.id)}
                title={t.title}
              >
                <CircleDollarSign className="h-4 w-4 text-emerald-600" />
                <span className="truncate">{t.title}</span>
              </button>
              <button
                aria-label="Cerrar venta"
                className="rounded p-1 opacity-60 hover:bg-muted hover:opacity-100"
                onClick={() => closeSale(t.id)}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
