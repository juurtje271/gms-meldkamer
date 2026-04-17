export const PERMISSIONS = {
  centralist: ["create_melding"],
  dispatcher: ["create_melding", "dispatch", "update_status"],
  supervisor: ["create_melding", "dispatch", "update_status", "manage"],
  admin: ["*"]
};

export const can = (role, action) => {
  if (!role) return false;
  if (PERMISSIONS[role]?.includes("*")) return true;
  return PERMISSIONS[role]?.includes(action);
};