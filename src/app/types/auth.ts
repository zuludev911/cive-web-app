export interface Instance {
  id: number;
  name: string;
  representative: string;
  logo: string;
  pivot: {
    user_id: number;
    instance_id: number;
    is_active: boolean;
  };
}

export interface User {
  id: number;
  name: string;
  email: string;
  instances?: Instance[];
}

export interface AuthStore {
  user: User | null;
  instances: Instance[];
  selectedInstance: Instance | null;
  setUser: (user: User) => void;
  setInstances: (instances: Instance[]) => void;
  setSelectedInstance: (instance: Instance) => void;
  reset: () => void;
}
