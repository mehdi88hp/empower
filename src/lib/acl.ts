export const canAccess = (role: string, permission: string) => {
  const map: any = {
    admin: ["dashboard", "users", "settings"],
    editor: ["dashboard", "posts"],
    user: ["dashboard"],
  };

  return map[role]?.includes(permission);
};
