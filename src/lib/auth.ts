import { headers } from "next/headers";
import { verifyToken } from "@/lib/jwt";

export async function getAuthUser() {
  const headerList = await headers();
  const authHeader = headerList.get("authorization");

  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.split(" ")[1];

  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}
