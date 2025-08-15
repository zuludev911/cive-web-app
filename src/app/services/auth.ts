import { api } from "../config/api";
import { Instance, User } from "@/types/auth";

export const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const response = await api.post<{ token: string; user: User }>("/login", {
    email,
    password,
  });
  return response.data;
};

export const getInstances = async () => {
  const response = await api.get<Instance[]>("/instances");
  return response.data;
};
