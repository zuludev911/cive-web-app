export type Company = {
  id: string
  name: string
  logo: string
  description?: string
}

export const companies: Company[] = [
  {
    id: "1",
    name: "TechCorp Solutions",
    logo: "/abstract-tech-logo.png",
    description: "Soluciones tecnológicas empresariales",
  },
  {
    id: "2",
    name: "Retail Express",
    logo: "/retail-store-logo.png",
    description: "Cadena de tiendas retail",
  },
  {
    id: "3",
    name: "Industrial Dynamics",
    logo: "/industrial-logo.png",
    description: "Manufactura y distribución",
  },
  {
    id: "4",
    name: "Global Logistics",
    logo: "/logistics-company-logo.png",
    description: "Servicios de logística internacional",
  },
]

export function getCompanyById(id: string) {
  return companies.find((c) => c.id === id) || null
}
