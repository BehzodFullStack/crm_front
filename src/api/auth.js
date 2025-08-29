import axios from "axios"

// API base URL
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api"

// Axios instance yaratish
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor - har bir so'rovga token qo'shish
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor - 401 xatolikda logout qilish
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  },
)

// Login funksiyasi
export const login = async (credentials) => {
  try {
    const response = await api.post("/auth/login", credentials)
    return response.data
  } catch (error) {
    throw error
  }
}

// Register funksiyasi
export const register = async (userData) => {
  try {
    const response = await api.post("/auth/register", userData)
    return response.data
  } catch (error) {
    throw error
  }
}

// Logout funksiyasi
export const logout = async () => {
  try {
    await api.post("/auth/logout")
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  } catch (error) {
    // Token o'chirib tashlash
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    throw error
  }
}

// Foydalanuvchi ma'lumotlarini olish
export const getCurrentUser = async () => {
  try {
    const response = await api.get("/auth/me")
    return response.data
  } catch (error) {
    throw error
  }
}

// Parolni yangilash
export const changePassword = async (passwordData) => {
  try {
    const response = await api.put("/auth/change-password", passwordData)
    return response.data
  } catch (error) {
    throw error
  }
}

// Parolni tiklash so'rovi
export const forgotPassword = async (email) => {
  try {
    const response = await api.post("/auth/forgot-password", { email })
    return response.data
  } catch (error) {
    throw error
  }
}

// Parolni tiklash
export const resetPassword = async (token, newPassword) => {
  try {
    const response = await api.post("/auth/reset-password", {
      token,
      password: newPassword,
    })
    return response.data
  } catch (error) {
    throw error
  }
}

export default api
