import api from "./auth"

// To'lovlar bilan bog'liq API funksiyalari

// Barcha to'lovlarni olish
export const getPayments = async (params = {}) => {
  try {
    const response = await api.get("/payments", { params })
    return response.data
  } catch (error) {
    throw error
  }
}

// Bitta to'lovni olish
export const getPayment = async (id) => {
  try {
    const response = await api.get(`/payments/${id}`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Yangi to'lov yaratish
export const createPayment = async (paymentData) => {
  try {
    const response = await api.post("/payments", paymentData)
    return response.data
  } catch (error) {
    throw error
  }
}

// To'lovni yangilash
export const updatePayment = async (id, paymentData) => {
  try {
    const response = await api.put(`/payments/${id}`, paymentData)
    return response.data
  } catch (error) {
    throw error
  }
}

// To'lovni o'chirish
export const deletePayment = async (id) => {
  try {
    const response = await api.delete(`/payments/${id}`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Talaba to'lovlari
export const getStudentPayments = async (studentId, params = {}) => {
  try {
    const response = await api.get(`/payments/student/${studentId}`, { params })
    return response.data
  } catch (error) {
    throw error
  }
}

// Kurs to'lovlari
export const getCoursePayments = async (courseId, params = {}) => {
  try {
    const response = await api.get(`/payments/course/${courseId}`, { params })
    return response.data
  } catch (error) {
    throw error
  }
}

// To'lov statistikasi
export const getPaymentStats = async (params = {}) => {
  try {
    const response = await api.get("/payments/stats", { params })
    return response.data
  } catch (error) {
    throw error
  }
}
