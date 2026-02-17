import { useState } from "react"
// import { loginUser } from "@/services/authService"
import { useNavigate, Link } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { loginUser } from "@/features/auth/authThunks"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const navigate = useNavigate()

  const dispatch = useAppDispatch()
  const { loading, error } = useAppSelector((state) => state.auth)

  const validate = () => {
    let newErrors: { email?: string; password?: string } = {}

    if (!email) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter valid email address"
    }

    if (!password) {
      newErrors.password = "Password is required"
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = async () => {
    if (!validate()) return

    dispatch(loginUser({ email, password }))
    // const res = await loginUser(email, password)

    // if (res.length > 0) {
    //   localStorage.setItem("user", JSON.stringify(res[0]))
    //   navigate("/dashboard")
    // } else {
    //   alert("Invalid credentials")
    // }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 ">
      <div className=" w-96 p-8 rounded-xl shadow-lg gap-2">
        <h2 className="text-2xl font-bold text-center mb-6">
          Sign in to your account
        </h2>

        {/* Email */}
        <input
          type="email"
          placeholder="Email address"
          className="w-full mb-1 px-4 py-2 border rounded-lg"
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-3">{errors.email}</p>
        )}

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-1 px-4 py-2 border rounded-lg mt-3"
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mb-3">{errors.password}</p>
        )}

        <div className="flex justify-between text-sm mb-4">
          <Link to="/forgot" className="text-purple-600">
            Forgot password?
          </Link>
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
        >
          Sign in
        </button>

        <p className="text-center mt-4 text-sm">
          Not a member?{" "}
          <Link to="/register" className="text-purple-600">
            Create account
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
