import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { updatePassword } from "../../services/authService"

const ResetPassword = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [password, setPassword] = useState("")

const handleReset = async () => {
  if (!id) return alert("Invalid link")

  await updatePassword(Number(id), password)
  // alert("Password updated successfully")
  navigate("/")
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-96 p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">
          Reset Password
        </h2>

        <input
          type="password"
          placeholder="Enter new password"
          className="w-full mb-4 px-4 py-2 border rounded-lg"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleReset}
          className="w-full bg-purple-600 text-white py-2 rounded-lg"
        >
          Update Password
        </button>
      </div>
    </div>
  )
}

export default ResetPassword
