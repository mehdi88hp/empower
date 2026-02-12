"use client";

import { createContext, useContext, useState } from "react";

type User = {
  id: number;
  role: "admin" | "editor" | "user";
};

// const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<User | null>(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

const AuthContext = createContext<any>(undefined);

// export const useAuth = () => useContext(AuthContext);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};
