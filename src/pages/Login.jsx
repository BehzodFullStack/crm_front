"use client"

import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Eye, EyeOff, User, Lock } from "lucide-react"
import Button from "../components/Button"
import Loader from "../components/Loader"
import { useNotification } from "../components/Notification"
import { login } from "../api/auth"

// Login sahifasi komponenti
const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { showNotification, NotificationComponent } = useNotification()

  // Form ma'lumotlarini yangilash
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // Form yuborish
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      showNotification("error", "Xatolik", "Barcha maydonlarni to'ldiring")
      return
    }

    try {
      setLoading(true)
      const response = await login(formData)

      // Token va foydalanuvchi ma'lumotlarini saqlash
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))

      showNotification("success", "Muvaffaqiyat", "Tizimga muvaffaqiyatli kirdingiz")

      // Role bo'yicha yo'naltirish
      if (response.data.user.role === "admin") {
        navigate("/admin")
      } else {
        navigate("/")
      }
    } catch (error) {
      showNotification("error", "Xatolik", error.response?.data?.message || "Login qilishda xatolik yuz berdi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {NotificationComponent}

      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 bg-primary-600 rounded-full flex items-center justify-center">
            <User className="h-6 w-6 text-white" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">Tizimga kirish</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Hisobingizga kirish uchun ma'lumotlaringizni kiriting
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email manzil
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="email@example.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Parol
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="Parolingizni kiriting"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Remember me va Forgot password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                Eslab qolish
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
                Parolni unutdingizmi?
              </a>
            </div>
          </div>

          {/* Submit button */}
          <div>
            <Button type="submit" className="w-full flex justify-center items-center" disabled={loading} size="lg">
              {loading ? (
                <>
                  <Loader size="sm" color="white" className="mr-2" />
                  Kirish...
                </>
              ) : (
                "Kirish"
              )}
            </Button>
          </div>

          {/* Register link */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Hisobingiz yo'qmi?{" "}
              <Link to="/register" className="font-medium text-primary-600 hover:text-primary-500">
                Ro'yxatdan o'ting
              </Link>
            </p>
          </div>
        </form>

        {/* Demo accounts */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-sm font-medium text-blue-800 mb-2">Demo hisoblar:</h3>
          <div className="text-xs text-blue-700 space-y-1">
            <div>Admin: admin@example.com / admin123</div>
            <div>O'qituvchi: teacher@example.com / teacher123</div>
            <div>Talaba: student@example.com / student123</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
