export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    return new Intl.DateTimeFormat("es-MX", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(d);
  } catch {
    return isoDate;
  }
}

export function spiceLabel(level: number): string {
  if (level === 0) return "Sin picor";
  if (level === 1) return "Picor suave";
  if (level === 2) return "Picor medio";
  return "Picor intenso";
}

export function spiceDots(level: number): string {
  return "●".repeat(level) + "○".repeat(3 - level);
}

export function categoryLabel(category: string): string {
  const map: Record<string, string> = {
    res: "Res Angus",
    pollo: "Pollo",
    veggie: "Vegetariana",
    picante: "Picante",
    autor: "Edición de autor",
  };
  return map[category] ?? category;
}

// Simple in-memory cache (alta concurrencia, sin Redis)
const cache = new Map<string, { data: unknown; expires: number }>();

export function cacheGet<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expires) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

export function cacheSet<T>(key: string, data: T, ttlMs = 60_000): void {
  cache.set(key, { data, expires: Date.now() + ttlMs });
}

export function orderCode(): string {
  const year = new Date().getFullYear();
  const randomPart = globalThis.crypto?.randomUUID
    ? globalThis.crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`
        .slice(-10)
        .toUpperCase();
  return `CV-${year}-${randomPart}`;
}
