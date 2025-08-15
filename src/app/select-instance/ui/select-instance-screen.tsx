"use client";

import { Card, CardContent } from "@/app/components/ui/card";
import { useAuthStore } from "@/store/useAuthStore";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function SelectInstanceScreen() {
  const { instances } = useAuthStore.getState();
  // console.log(instances);
  const [selectedCompany, setSelectedCompany] = useState<number | null>(
    () => instances.find((instance) => instance.pivot.is_active)?.id || null
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Selecciona tu Empresa
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tienes acceso a múltiples empresas. Selecciona la empresa con la que
            deseas trabajar hoy.
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
          {instances.map((instance) => (
            <Card
              key={instance.id}
              className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] ${
                selectedCompany === instance.id
                  ? "ring-2 ring-blue-500 shadow-lg"
                  : "hover:border-blue-200"
              }`}
              onClick={() => setSelectedCompany(instance.id)}
            >
              <CardContent className="p-6 pt-6 flex flex-col justify-center">
                <div className="flex items-center space-x-4">
                  {/* Logo */}
                  <div className="flex-shrink-0">
                    <Image
                      src={
                        instance.logo ||
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmPbd9LDgmghigNx7g5ktf-IOSu8PZOAmcLQ&s"
                      }
                      alt={`${instance.name} logo`}
                      className="w-16 h-16 rounded-lg object-cover border-2 border-gray-100"
                      width={64}
                      height={64}
                    />
                  </div>

                  {/* Company Info */}
                  <div className="flex-1 min-w-0">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">
                          {instance.name}
                        </h3>
                      </div>

                      <p className="text-sm text-gray-600 mb-3">
                        {instance.representative}
                      </p>
                    </div>
                  </div>
                  {selectedCompany === instance.id ? (
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        {/* <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Acceso Rápido
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">4</div>
              <div className="text-sm text-gray-600">Empresas Activas</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">12</div>
              <div className="text-sm text-gray-600">Almacenes Totales</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">3</div>
              <div className="text-sm text-gray-600">Roles Asignados</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">24/7</div>
              <div className="text-sm text-gray-600">Acceso Disponible</div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
