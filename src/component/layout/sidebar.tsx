import { Link } from "react-router-dom"
import { useState } from "react"

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="md:hidden p-4 bg-white dark:bg-gray-800 border-b dark:border-gray-700">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 dark:text-gray-300 focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Overlay (Mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed md:static top-0 left-0 h-full z-50
          w-64 bg-white dark:bg-gray-800 shadow-lg p-5
          border-r border-gray-200 dark:border-gray-700
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-8">
          Admin Panel
        </h2>

        <ul className="space-y-4">
          <li>
            <Link
              to="/dashboard"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/categories"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Categories
            </Link>
          </li>
          <li>
            <Link
              to="/orders"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Orders
            </Link>
          </li>
        </ul>
      </div>
    </>
  )
}

export default Sidebar
