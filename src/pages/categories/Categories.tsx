import { useEffect, useMemo, useState } from "react"
import axios from "axios"
import Layout from "../../component/layout/layout"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import {
  buildCategorySummaries,
  formatINR,
  type Product,
} from "../../utils/catalog"

type Category = {
  id?: number
  name: string
}

const Categories = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const highlight = (searchParams.get("highlight") ?? "").trim().toLowerCase()

  const [products, setProducts] = useState<Product[]>([])
  const [serverCategories, setServerCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState("")
  const [customCategoryName, setCustomCategoryName] = useState("")

  const refresh = async () => {
    setLoading(true)
    setError(null)
    try {
      const [prodRes, catRes] = await Promise.all([
        axios.get("http://localhost:3000/products"),
        axios.get("http://localhost:3000/categories"),
      ])
      setProducts(prodRes.data ?? [])
      setServerCategories(catRes.data ?? [])
    } catch (e) {
      setError("Could not load data. Is json-server running on http://localhost:3000 ?")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  const categories = useMemo(() => {
    const extra = serverCategories.map((c) => c.name)
    return buildCategorySummaries(products, extra)
  }, [products, serverCategories])

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return categories
    return categories.filter((c) => c.name.toLowerCase().includes(q))
  }, [categories, search])

  const totals = useMemo(() => {
    const totalProducts = products.length
    const totalCategories = categories.length
    const totalStock = products.reduce((acc, p) => acc + (Number(p.stock) || 0), 0)
    const outOfStock = products.filter((p) => (Number(p.stock) || 0) <= 0).length
    return { totalProducts, totalCategories, totalStock, outOfStock }
  }, [products, categories])

  const addCustomCategory = async () => {
    const name = customCategoryName.trim()
    if (!name) return
    try {
      const exists = serverCategories.some((c) => c.name.toLowerCase() === name.toLowerCase())
      if (!exists) {
        await axios.post("http://localhost:3000/categories", { name })
      }
      setCustomCategoryName("")
      refresh()
    } catch {
      alert("Could not save category to json-server.")
    }
  }

  const removeCustomCategory = async (name: string) => {
    const match = serverCategories.find((c) => c.name.toLowerCase() === name.toLowerCase())
    if (!match?.id) return
    if (!confirm(`Delete category "${match.name}"? (Products will not be deleted)`)) return
    try {
      await axios.delete(`http://localhost:3000/categories/${match.id}`)
      refresh()
    } catch {
      alert("Could not delete category from json-server.")
    }
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Categories
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Manage categories and jump straight into filtered products.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={refresh}
              className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Refresh
            </button>
            <Link
              to="/products"
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
            >
              View all products
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total categories</p>
            <p className="text-3xl font-bold mt-2">{totals.totalCategories}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total products</p>
            <p className="text-3xl font-bold mt-2">{totals.totalProducts}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total stock</p>
            <p className="text-3xl font-bold mt-2">{totals.totalStock}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
            <p className="text-sm text-gray-500 dark:text-gray-400">Out of stock</p>
            <p className="text-3xl font-bold mt-2">{totals.outOfStock}</p>
          </div>
        </div>

        {/* Custom category creator */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Add a custom category</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Useful to prepare categories before adding products.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                value={customCategoryName}
                onChange={(e) => setCustomCategoryName(e.target.value)}
                placeholder="e.g. Beauty, Sports, Toys"
                className="flex-1 md:w-80 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
              />
              <button
                onClick={addCustomCategory}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          {serverCategories.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {serverCategories.map((c) => (
                <button
                  key={c.id ?? c.name}
                  onClick={() => removeCustomCategory(c.name)}
                  className="px-3 py-1.5 rounded-full text-sm border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 hover:bg-red-50 dark:hover:bg-red-950/30 hover:border-red-200 dark:hover:border-red-900 transition-colors"
                  title="Remove custom category"
                >
                  {c.name} <span className="ml-1 opacity-70">×</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search + Cards */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Browse categories
            </h3>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search category…"
              className="w-full md:w-80 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
            />
          </div>

          {loading ? (
            <div className="py-10 text-gray-600 dark:text-gray-300">Loading categories…</div>
          ) : error ? (
            <div className="py-6">
              <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                Run json-server with your `db.json` on port 3000.
              </p>
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="py-10 text-gray-600 dark:text-gray-300">
              No categories found.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCategories.map((c) => {
                const isHighlight = highlight && c.name.toLowerCase() === highlight
                return (
                  <div
                    key={c.name}
                    className={[
                      "rounded-2xl p-5 border shadow-sm transition-colors",
                      "bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900",
                      "border-gray-200 dark:border-gray-700",
                      isHighlight ? "ring-2 ring-indigo-500" : "",
                    ].join(" ")}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Category</p>
                        <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                          {c.name}
                        </h4>
                      </div>
                      <span className="px-3 py-1.5 rounded-full text-sm bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300">
                        {c.productCount} products
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mt-4">
                      <div className="rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/60 p-3">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Stock</p>
                        <p className="font-semibold">{c.totalStock}</p>
                      </div>
                      <div className="rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/60 p-3">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Avg price</p>
                        <p className="font-semibold">{formatINR(c.avgPrice)}</p>
                      </div>
                      <div className="rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/60 p-3">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Range</p>
                        <p className="font-semibold text-xs">
                          {formatINR(c.minPrice)}–{formatINR(c.maxPrice)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => navigate(`/products?category=${encodeURIComponent(c.name)}`)}
                        className="flex-1 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
                      >
                        View products
                      </button>
                      <button
                        onClick={() => navigate(`/products?category=${encodeURIComponent(c.name)}&focus=add`)}
                        className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        title="Add a product in this category"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Table */}
        {!loading && !error && categories.length > 0 && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                Category performance
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Tip: click a row to open filtered products
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="border-b border-gray-200 dark:border-gray-700">
                  <tr className="text-sm text-gray-600 dark:text-gray-300">
                    <th className="py-3 pr-4">Category</th>
                    <th className="py-3 pr-4">Products</th>
                    <th className="py-3 pr-4">Stock</th>
                    <th className="py-3 pr-4">Avg price</th>
                    <th className="py-3 pr-4">Price range</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.map((c) => {
                    const isHighlight = highlight && c.name.toLowerCase() === highlight
                    return (
                      <tr
                        key={`row-${c.name}`}
                        onClick={() => navigate(`/products?category=${encodeURIComponent(c.name)}`)}
                        className={[
                          "border-b border-gray-100 dark:border-gray-700/60 cursor-pointer",
                          "hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors",
                          isHighlight ? "bg-indigo-50/60 dark:bg-indigo-950/30" : "",
                        ].join(" ")}
                      >
                        <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">
                          {c.name}
                        </td>
                        <td className="py-3 pr-4 text-gray-700 dark:text-gray-200">
                          {c.productCount}
                        </td>
                        <td className="py-3 pr-4 text-gray-700 dark:text-gray-200">
                          {c.totalStock}
                        </td>
                        <td className="py-3 pr-4 text-gray-700 dark:text-gray-200">
                          {formatINR(c.avgPrice)}
                        </td>
                        <td className="py-3 pr-4 text-gray-700 dark:text-gray-200">
                          {formatINR(c.minPrice)} – {formatINR(c.maxPrice)}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default Categories
