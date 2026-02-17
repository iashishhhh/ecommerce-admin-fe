import { useState } from "react"
// import { registerUser } from "../../services/authService"
import { useNavigate, Link } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { registerUser } from "@/features/auth/authThunks"

const Register = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  })

  const navigate = useNavigate()

  const dispatch = useAppDispatch()
  const { loading, error } = useAppSelector((state) => state.auth)
  

  const handleRegister = async () => {
    // await registerUser(user)
    dispatch(registerUser(user))
    navigate("/")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 w-96 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-gray-100">
          Create your account
        </h2>

        <input
          placeholder="Full Name"
          className="w-full mb-4 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white py-2 rounded-lg transition-colors"
        >
          Create Account
        </button>

        <p className="text-center mt-4 text-sm text-gray-700 dark:text-gray-300">
          Already have an account?{" "}
          <Link to="/" className="text-purple-600 dark:text-purple-400">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register

