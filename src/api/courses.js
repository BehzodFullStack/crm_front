import api from "./auth"

// Kurslar bilan bog'liq API funksiyalari

// Barcha kurslarni olish
export const getCourses = async (params = {}) => {
  try {
    const response = await api.get("/courses", { params })
    return response.data
  } catch (error) {
    throw error
  }
}

// Bitta kursni olish
export const getCourse = async (id) => {
  try {
    const response = await api.get(`/courses/${id}`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Yangi kurs yaratish
export const createCourse = async (courseData) => {
  try {
    const response = await api.post("/courses", courseData)
    return response.data
  } catch (error) {
    throw error
  }
}

// Kursni yangilash
export const updateCourse = async (id, courseData) => {
  try {
    const response = await api.put(`/courses/${id}`, courseData)
    return response.data
  } catch (error) {
    throw error
  }
}

// Kursni o'chirish
export const deleteCourse = async (id) => {
  try {
    const response = await api.delete(`/courses/${id}`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Kategoriya bo'yicha kurslar
export const getCoursesByCategory = async (categoryId, params = {}) => {
  try {
    const response = await api.get(`/courses/category/${categoryId}`, { params })
    return response.data
  } catch (error) {
    throw error
  }
}

// Mashhur kurslar
export const getPopularCourses = async (limit = 6) => {
  try {
    const response = await api.get("/courses/popular", {
      params: { limit },
    })
    return response.data
  } catch (error) {
    throw error
  }
}

// Kurs qidirish
export const searchCourses = async (query, params = {}) => {
  try {
    const response = await api.get("/courses/search", {
      params: { q: query, ...params },
    })
    return response.data
  } catch (error) {
    throw error
  }
}

// Kursga yozilish
export const enrollCourse = async (courseId) => {
  try {
    const response = await api.post(`/courses/${courseId}/enroll`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Kursdan chiqish
export const unenrollCourse = async (courseId) => {
  try {
    const response = await api.delete(`/courses/${courseId}/enroll`)
    return response.data
  } catch (error) {
    throw error
  }
}
