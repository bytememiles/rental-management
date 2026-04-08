import { client } from "./client";

export interface User {
  id: number;
  email: string;
  role: "default" | "admin";
  owner_id: number | null;
}

export async function login(
  email: string,
  password: string,
  remember: boolean,
): Promise<User> {
  const { data } = await client.post("/session", { email, password, remember });
  return data;
}

export async function logout(): Promise<void> {
  await client.delete("/session");
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const { data } = await client.get("/session");
    return data;
  } catch {
    return null;
  }
}
