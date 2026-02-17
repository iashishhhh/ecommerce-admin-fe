import { useEffect, useMemo, useState } from "react"
import axios from "axios"
import Layout from "@/component/layout/layout"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { type Product } from "@/utils/catalog"

type Category = { id?: number; name: string }

const Products = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const urlCategory = (searchParams.get("category") ?? "").trim()
  const focus = (searchParams.get("focus") ?? "").trim()

  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState(urlCategory)
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  const [newProduct, setNewProduct] = useState<Product>({
    name: "",
    category: "",
    price: 0,
    stock: 0,
    image: ""
  })

  // Fetch Products
  const fetchAll = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        axios.get("http://localhost:3000/products"),
        axios.get("http://localhost:3000/categories"),
      ])
      setProducts(prodRes.data)
      setCategories(catRes.data ?? [])
      setLoading(false)
    } catch (error) {
      console.error("Error fetching products:", error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAll()
  }, [])

  // Sync from URL → state
  useEffect(() => {
    setCategoryFilter(urlCategory)
  }, [urlCategory])

  // Optional: open modal when coming from Categories “+ Add”
  useEffect(() => {
    if (focus === "add") setShowModal(true)
    if (focus === "add" && urlCategory) {
      setNewProduct((p) => ({ ...p, category: urlCategory }))
    }
  }, [focus])

  // Delete Product
  // const handleDelete = async (id: number) => {
  //   await axios.delete("http://localhost:3000/products/" + id)
  //   fetchAll()
  // }

  // Handle Input Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]:
        e.target.name === "price" || e.target.name === "stock"
          ? Number(e.target.value)
          : e.target.value
    })
  }

  // Add Product
  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.category || !newProduct.image) {
      alert("Please fill all fields")
      return
    }

    await axios.post("http://localhost:3000/products", newProduct)

    // Ensure category exists in json-server
    const catName = newProduct.category.trim()
    const exists = categories.some((c) => (c.name ?? "").toLowerCase() === catName.toLowerCase())
    if (catName && !exists) {
      await axios.post("http://localhost:3000/categories", { name: catName })
    }

    setShowModal(false)
    setNewProduct({
      name: "",
      category: "",
      price: 0,
      stock: 0,
      image: ""
    })

    fetchAll()
  }

  const categoryNames = useMemo(
    () => categories.map((c) => c.name).filter(Boolean),
    [categories]
  )

  const filteredProducts = useMemo(() => {
    const q = search.toLowerCase()
    return products.filter((p) => {
      const okSearch = p.name.toLowerCase().includes(q)
      const okCategory = !categoryFilter || p.category === categoryFilter
      return okSearch && okCategory
    })
  }, [products, search, categoryFilter])

  const applyCategoryToUrl = (cat: string) => {
    const next = new URLSearchParams(searchParams)
    if (cat) next.set("category", cat)
    else next.delete("category")
    next.delete("focus")
    setSearchParams(next)
  }

  return (
    <Layout>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow border border-gray-200 dark:border-gray-700 transition-colors">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Products</h2>
            <div className="flex flex-wrap items-center gap-2 mt-2 text-sm">
              <Link to="/categories" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                ← Categories
              </Link>
              {categoryFilter && (
                <>
                  <span className="text-gray-500 dark:text-gray-400">/</span>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300">
                    {categoryFilter}
                  </span>
                  <button
                    onClick={() => applyCategoryToUrl("")}
                    className="text-gray-600 dark:text-gray-300 hover:underline"
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            + Add Product
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Search product…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg w-full md:w-80 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
          />
          <select
            value={categoryFilter}
            onChange={(e) => applyCategoryToUrl(e.target.value)}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg w-full md:w-72 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
          >
            <option value="">All categories</option>
            {categoryNames.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            onClick={() => navigate(`/categories?highlight=${encodeURIComponent(categoryFilter || "")}`)}
            disabled={!categoryFilter}
            className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            View category details
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-10 text-gray-500 dark:text-gray-300">
            Loading products...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
    <div
  key={product.id}
  className="group bg-white dark:bg-gray-900 rounded-xl overflow-hidden 
             border border-gray-200 dark:border-gray-700 
             hover:shadow-xl transition-all duration-300"
>
  {/* Image Section */}
  <div className="relative h-72  dark:bg-gray-800 overflow-hidden">
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-full object-contain p-6 
                 group-hover:scale-105 transition duration-500"
    />

    {/* Gradient Overlay */}
    <div className="absolute inset-x-0 bottom-0 h-24 
                    bg-gradient-to-t from-black/50 to-transparent"></div>

    {/* Price inside image */}
    <span className="absolute bottom-4 right-4 text-white font-semibold text-lg">
      ₹{product.price}
    </span>
  </div>

  {/* Content */}
  <div className="p-4">
    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
      {product.name}
    </h3>

    <p
      onClick={() => applyCategoryToUrl(product.category)}
      className="text-sm text-gray-500 dark:text-gray-400 cursor-pointer hover:underline"
    >
      {product.category}
    </p>

    {/* Add to Bag Button */}
    <button
      className="w-full mt-4 bg-gray-100 dark:bg-gray-800 
                 text-gray-800 dark:text-gray-200 
                 py-2 rounded-lg 
                 hover:bg-gray-200 dark:hover:bg-gray-700 
                 transition"
    >
      Add to bag
    </button>
  </div>
</div>


            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-96 border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Add Product</h3>

            <input
              name="name"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
            />

            <select
              name="category"
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct((p) => ({
                  ...p,
                  category: e.target.value,
                }))
              }
              className="w-full mb-3 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
            >
              <option value="">Select category</option>
              {categoryNames.map((c) => (
                <option key={`modal-${c}`} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <input
              name="price"
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
            />

            <input
              name="stock"
              type="number"
              placeholder="Stock"
              value={newProduct.stock}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
            />

            <input
              name="image"
              placeholder="Image URL"
              value={newProduct.image}
              onChange={handleChange}
              className="w-full mb-4 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProduct}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default Products
