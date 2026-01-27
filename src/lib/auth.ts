import crypto from "crypto";

type SupportedDigest = "sha256" | "sha512";

export function verifyPassword(
  password: string,
  stored: string
): boolean {
  // Format: pbkdf2:sha256:150000$salt$hash
  const [method, algorithm, iterations, salt, hash] =
    stored.split(/[:$]/);

  if (method !== "pbkdf2") return false;
  if (algorithm !== "sha256" && algorithm !== "sha512") return false;

  const derived = crypto.pbkdf2Sync(
    password,
    salt,
    Number(iterations),
    32,
    algorithm as SupportedDigest
  );

  return derived.toString("hex") === hash;
}
