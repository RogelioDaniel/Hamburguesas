import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Re-export format utilities here so components can import from @/lib/utils
// (prevents the recurring bug of importing from @/lib/format)
export {
  formatCurrency,
  formatDate,
  spiceLabel,
  spiceDots,
  categoryLabel,
  cacheGet,
  cacheSet,
  orderCode,
} from "@/lib/format";
