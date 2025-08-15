"use client"

import { Button } from "@/components/ui/button"
import { useActiveSales } from "@/components/active-sales-provider"

export default function VentasPage() {
  const { addSale } = useActiveSales()
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Ventas</h2>
      <p className="text-sm text-muted-foreground">
        Crea y gestiona ventas. Las ventas activas se muestran en las pestañas superiores y persisten entre secciones.
      </p>
      <Button onClick={() => addSale()}>Nueva venta</Button>
      <div className="h-48 rounded-md border bg-muted/30" />
    </div>
  )
}
