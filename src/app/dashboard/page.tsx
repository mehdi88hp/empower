"use client";

import { useAuth } from "@/contexts/AuthContext";
import { canAccess } from "@/lib/acl";

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) return "Not logged in";

  if (!canAccess(user.role, "dashboard")) {
    return "403 Forbidden";
  }

  return <h1>Admin Dashboard</h1>;
}
