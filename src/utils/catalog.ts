export interface Product {
  id?: number
  name: string
  category: string
  price: number
  stock: number
  image: string
}

export interface CategorySummary {
  name: string
  productCount: number
  totalStock: number
  avgPrice: number
  maxPrice: number
  minPrice: number
}

const CUSTOM_CATEGORIES_KEY = "admin_custom_categories_v1"

export function getCustomCategories(): string[] {
  try {
    const raw = localStorage.getItem(CUSTOM_CATEGORIES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((x) => typeof x === "string").map((s) => s.trim()).filter(Boolean)
  } catch {
    return []
  }
}

export function setCustomCategories(categories: string[]) {
  const clean = categories
    .map((c) => c.trim())
    .filter(Boolean)
    .filter((c, i, arr) => arr.findIndex((x) => x.toLowerCase() === c.toLowerCase()) === i)
  localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(clean))
}

export function buildCategorySummaries(products: Product[], extraCategories: string[] = []): CategorySummary[] {
  const map = new Map<string, Product[]>()

  for (const p of products) {
    const name = (p.category ?? "").trim()
    if (!name) continue
    const key = name.toLowerCase()
    map.set(key, [...(map.get(key) ?? []), p])
  }

  for (const c of extraCategories) {
    const name = c.trim()
    if (!name) continue
    const key = name.toLowerCase()
    if (!map.has(key)) map.set(key, [])
  }

  const summaries: CategorySummary[] = []
  for (const [key, list] of map.entries()) {
    const displayName = list[0]?.category?.trim() || extraCategories.find((c) => c.toLowerCase() === key) || key
    const prices = list.map((x) => Number(x.price || 0)).filter((n) => Number.isFinite(n))
    const totalStock = list.reduce((acc, x) => acc + (Number(x.stock) || 0), 0)
    const productCount = list.length
    const avgPrice = prices.length ? prices.reduce((a, b) => a + b, 0) / prices.length : 0
    const minPrice = prices.length ? Math.min(...prices) : 0
    const maxPrice = prices.length ? Math.max(...prices) : 0

    summaries.push({
      name: String(displayName),
      productCount,
      totalStock,
      avgPrice,
      minPrice,
      maxPrice,
    })
  }

  summaries.sort((a, b) => b.productCount - a.productCount || a.name.localeCompare(b.name))
  return summaries
}

export function formatINR(value: number): string {
  try {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value)
  } catch {
    return `₹${Math.round(value)}`
  }
}

