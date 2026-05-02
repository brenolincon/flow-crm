import { useState } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "./types";

const STORAGE_KEY = "@flowcrm:user";

const fakeUser: User = {
  id: "1",
  name: "Breno Oliveira",
  email: "breno@email.com",
  role: "admin",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem(STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const isAuthenticated = !!user;

  async function login(email: string, password: string) {
    if (!email || !password) {
      throw new Error("Informe email e senha.");
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(fakeUser));
    setUser(fakeUser);
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
