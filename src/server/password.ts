import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
const options = { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };
const derive = (password: string, salt: string) =>
  new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, options, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt);
  return `scrypt$131072$8$1$${salt}$${key.toString("hex")}`;
}
export async function verifyPassword(password: string, encoded: string) {
  const parts = encoded.split("$");
  if (
    parts.length !== 6 ||
    parts[0] !== "scrypt" ||
    parts[1] !== "131072" ||
    parts[2] !== "8" ||
    parts[3] !== "1"
  )
    return false;
  const key = await derive(password, parts[4]);
  const stored = Buffer.from(parts[5], "hex");
  return stored.length === key.length && timingSafeEqual(stored, key);
}
export const temporaryPassword = () =>
  `Temp-${randomBytes(15).toString("base64url")}!`;
