// src/features/auth/types.ts

export type User = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "seller";
};
