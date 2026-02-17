import { useState } from "react"
import { getUserByEmail } from "../../services/authService"
import { useNavigate } from "react-router-dom"

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const navigate = useNavigate()

const handleForgot = async () => {
  const users = await getUserByEmail(email)

  if (users.length === 0) {
    // alert("Email not found")
    return
  }

  const user = users[0]

  navigate("/reset-password/" + user.id)
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 ">
      <div className="w-96 p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">
          Forgot Password
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full mb-4 px-4 py-2 border rounded-lg"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleForgot}
          className="w-full bg-purple-600 text-white py-2 rounded-lg"
        >
          Send Reset Link
        </button>
      </div>
    </div>
  )
}

export default ForgotPassword
