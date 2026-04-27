export function getBrandInitials(name: string) {
  const words = String(name)
    .split(/\s+/)
    .map((word) => word.trim())
    .filter(Boolean);

  if (words.length >= 2) {
    return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
  }

  const compact = words[0] ?? "";
  return compact.slice(0, 2).toUpperCase() || "V";
}
