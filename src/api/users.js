import api from "./auth"

// Foydalanuvchilar bilan bog'liq API funksiyalari

// Barcha foydalanuvchilarni olish
export const getUsers = async (params = {}) => {
  try {
    const response = await api.get("/users", { params })
    return response.data
  } catch (error) {
    throw error
  }
}

// Bitta foydalanuvchini olish
export const getUser = async (id) => {
  try {
    const response = await api.get(`/users/${id}`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Yangi foydalanuvchi yaratish
export const createUser = async (userData) => {
  try {
    const response = await api.post("/users", userData)
    return response.data
  } catch (error) {
    throw error
  }
}

// Foydalanuvchini yangilash
export const updateUser = async (id, userData) => {
  try {
    const response = await api.put(`/users/${id}`, userData)
    return response.data
  } catch (error) {
    throw error
  }
}

// Foydalanuvchini o'chirish
export const deleteUser = async (id) => {
  try {
    const response = await api.delete(`/users/${id}`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Role bo'yicha foydalanuvchilar
export const getUsersByRole = async (role, params = {}) => {
  try {
    const response = await api.get(`/users/role/${role}`, { params })
    return response.data
  } catch (error) {
    throw error
  }
}

// Talabalar ro'yxati
export const getStudents = async (params = {}) => {
  return getUsersByRole("student", params)
}

// O'qituvchilar ro'yxati
export const getTeachers = async (params = {}) => {
  return getUsersByRole("teacher", params)
}

// Adminlar ro'yxati
export const getAdmins = async (params = {}) => {
  return getUsersByRole("admin", params)
}
