"use client"

import { useState, useEffect } from "react"
import { CheckCircle, XCircle, AlertCircle, Info, X } from "lucide-react"

// Notification komponenti
const Notification = ({
  type = "info",
  title,
  message,
  isVisible = false,
  onClose,
  autoClose = true,
  duration = 5000,
}) => {
  const [show, setShow] = useState(isVisible)

  // Auto close funksiyasi
  useEffect(() => {
    if (isVisible && autoClose) {
      const timer = setTimeout(() => {
        setShow(false)
        setTimeout(() => onClose && onClose(), 300)
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [isVisible, autoClose, duration, onClose])

  useEffect(() => {
    setShow(isVisible)
  }, [isVisible])

  // Type bo'yicha icon va rang tanlash
  const getTypeConfig = () => {
    switch (type) {
      case "success":
        return {
          icon: CheckCircle,
          bgColor: "bg-success-50",
          borderColor: "border-success-200",
          iconColor: "text-success-600",
          titleColor: "text-success-800",
          messageColor: "text-success-700",
        }
      case "error":
        return {
          icon: XCircle,
          bgColor: "bg-red-50",
          borderColor: "border-red-200",
          iconColor: "text-red-600",
          titleColor: "text-red-800",
          messageColor: "text-red-700",
        }
      case "warning":
        return {
          icon: AlertCircle,
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
          iconColor: "text-yellow-600",
          titleColor: "text-yellow-800",
          messageColor: "text-yellow-700",
        }
      case "info":
      default:
        return {
          icon: Info,
          bgColor: "bg-blue-50",
          borderColor: "border-blue-200",
          iconColor: "text-blue-600",
          titleColor: "text-blue-800",
          messageColor: "text-blue-700",
        }
    }
  }

  if (!show) return null

  const config = getTypeConfig()
  const Icon = config.icon

  return (
    <div
      className={`
      fixed top-4 right-4 z-50 max-w-sm w-full
      transform transition-all duration-300 ease-in-out
      ${show ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
    `}
    >
      <div
        className={`
        ${config.bgColor} ${config.borderColor}
        border rounded-lg shadow-lg p-4
      `}
      >
        <div className="flex items-start">
          <Icon className={`${config.iconColor} w-5 h-5 mt-0.5 mr-3 flex-shrink-0`} />

          <div className="flex-1 min-w-0">
            {title && <h4 className={`${config.titleColor} font-medium text-sm mb-1`}>{title}</h4>}
            {message && <p className={`${config.messageColor} text-sm`}>{message}</p>}
          </div>

          <button
            onClick={() => {
              setShow(false)
              setTimeout(() => onClose && onClose(), 300)
            }}
            className="ml-3 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

// Notification hook
export const useNotification = () => {
  const [notification, setNotification] = useState(null)

  const showNotification = (type, title, message, options = {}) => {
    setNotification({
      type,
      title,
      message,
      isVisible: true,
      ...options,
    })
  }

  const hideNotification = () => {
    setNotification((prev) => (prev ? { ...prev, isVisible: false } : null))
  }

  const NotificationComponent = notification ? <Notification {...notification} onClose={hideNotification} /> : null

  return {
    showNotification,
    hideNotification,
    NotificationComponent,
  }
}

export default Notification
