import api from "./auth"

// Guruhlar bilan bog'liq API funksiyalari

// Barcha guruhlarni olish
export const getGroups = async (params = {}) => {
  try {
    const response = await api.get("/groups", { params })
    return response.data
  } catch (error) {
    throw error
  }
}

// Bitta guruhni olish
export const getGroup = async (id) => {
  try {
    const response = await api.get(`/groups/${id}`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Yangi guruh yaratish
export const createGroup = async (groupData) => {
  try {
    const response = await api.post("/groups", groupData)
    return response.data
  } catch (error) {
    throw error
  }
}

// Guruhni yangilash
export const updateGroup = async (id, groupData) => {
  try {
    const response = await api.put(`/groups/${id}`, groupData)
    return response.data
  } catch (error) {
    throw error
  }
}

// Guruhni o'chirish
export const deleteGroup = async (id) => {
  try {
    const response = await api.delete(`/groups/${id}`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Guruh a'zolari
export const getGroupMembers = async (groupId) => {
  try {
    const response = await api.get(`/groups/${groupId}/members`)
    return response.data
  } catch (error) {
    throw error
  }
}

// Guruhga a'zo qo'shish
export const addGroupMember = async (groupId, userId) => {
  try {
    const response = await api.post(`/groups/${groupId}/members`, { userId })
    return response.data
  } catch (error) {
    throw error
  }
}

// Guruhdan a'zoni o'chirish
export const removeGroupMember = async (groupId, userId) => {
  try {
    const response = await api.delete(`/groups/${groupId}/members/${userId}`)
    return response.data
  } catch (error) {
    throw error
  }
}
