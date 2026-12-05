"use server";

import { cookies } from "next/headers";
import type { Permission } from "@/types/permission";

export const setPermissionsCookie = async (permissions: Permission[]) => {
  const cookieStore = await cookies();
  cookieStore.set("permissions", JSON.stringify(permissions), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60, // 7 days
    path: "/",
  });
};

export const getPermissionsCookie = async (): Promise<Permission[]> => {
  const cookieStore = await cookies();
  const permissions = cookieStore.get("permissions")?.value;
  
  if (!permissions) return [];
  
  try {
    return JSON.parse(permissions);
  } catch (err) {
    console.error("Failed to parse permissions cookie:", err);
    return [];
  }
};

export const clearPermissionsCookie = async () => {
  const cookieStore = await cookies();
  cookieStore.delete("permissions");
};
