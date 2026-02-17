import Layout from "../component/layout/layout"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js"
import { Line, Bar } from "react-chartjs-2"
import { useEffect, useState } from "react"
import axios from "axios"
interface Order {
  id: number
  customer: string
  amount: number
  status: string
  date: string   
}


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const Dashboard = () => {

const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    axios
      .get("http://localhost:3000/orders") // <-- JSON SERVER API
      .then((res) => {
        setOrders(res.data)
      })
      .catch((err) => {
        console.log("Error fetching orders:", err)
      })
  }, [])

const getStatusStyle = (status: string) => {
    if (status === "Completed") {
      return "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300"
    }
    if (status === "Pending") {
      return "bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-300"
    }
    return "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300"
  }
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]

const monthlyRevenue = new Array(6).fill(0)

orders.forEach((order) => {
  if (order.status === "Completed") {
    const month = new Date(order.date).getMonth()
    
    if (month < 6) {
      monthlyRevenue[month] += order.amount
    }
  }
})
const revenueData = {
  labels: months,
  datasets: [
    {
      label: "Revenue 2025",
      data: monthlyRevenue,
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.2)",
      tension: 0.4,
    },
  ],
}

  const ordersData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Orders",
        data: [120, 190, 300, 250, 220, 310, 280],
        backgroundColor: "#10b981",
      },
    ],
  }

  return (
    <Layout>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h3 className="text-gray-500 dark:text-gray-400 text-sm">Total Revenue</h3>
          <p className="text-3xl font-bold mt-2 text-gray-900 dark:text-gray-100">
            $25,400
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h3 className="text-gray-500 dark:text-gray-400 text-sm">Orders</h3>
          <p className="text-3xl font-bold mt-2 text-gray-900 dark:text-gray-100">
            {orders.length} 
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h3 className="text-gray-500 dark:text-gray-400 text-sm">Products</h3>
          <p className="text-3xl font-bold mt-2 text-gray-900 dark:text-gray-100">
            320
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h3 className="text-gray-500 dark:text-gray-400 text-sm">Customers</h3>
          <p className="text-3xl font-bold mt-2 text-gray-900 dark:text-gray-100">
            980
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Revenue Overview
          </h2>
          <Line data={revenueData} />
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Weekly Orders
          </h2>
          <Bar data={ordersData} />
        </div>
      </div>

      {/* =============================== */}
      {/* 🔥 RECENT ORDERS FROM JSON SERVER */}
      {/* =============================== */}

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
          Recent Orders
        </h2>

        <table className="w-full text-left">
          <thead className="border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="py-3">Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-200 dark:border-gray-700"
              >
                <td className="py-3">#{order.id}</td>
                <td>{order.customer}</td>
                <td>${order.amount}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </Layout>
  )
}

export default Dashboard
