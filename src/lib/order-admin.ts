import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export type AdminAuthResult = "authorized" | "missing-config" | "unauthorized";

export function authorizeOrderAdmin(req: NextRequest): AdminAuthResult {
  const expected = process.env.ORDER_ADMIN_TOKEN;
  if (!expected) return "missing-config";

  const authorization = req.headers.get("authorization");
  const supplied = authorization?.startsWith("Bearer ") ? authorization.slice(7) : "";
  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);
  if (expectedBuffer.length !== suppliedBuffer.length) return "unauthorized";
  return timingSafeEqual(expectedBuffer, suppliedBuffer) ? "authorized" : "unauthorized";
}
