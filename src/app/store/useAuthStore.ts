import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthStore } from "@/types/auth";

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      instances: [],
      selectedInstance: null,
      setUser: (user) => set({ user }),
      setInstances: (instances) => set({ instances }),
      setSelectedInstance: (instance) => set({ selectedInstance: instance }),
      reset: () => set({ user: null, instances: [], selectedInstance: null }),
    }),
    { name: "auth-store" }
  )
);
