import { createHash, randomBytes } from "node:crypto";

export function mintToken(): string {
  return randomBytes(32).toString("hex");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function mintId(prefix = "gs"): string {
  return `${prefix}_${randomBytes(16).toString("hex")}`;
}
