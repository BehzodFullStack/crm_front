"use client"

// Qayta ishlatiladigan tugma komponenti
const Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  type = "button",
  className = "",
  ...props
}) => {
  // Variant bo'yicha stil tanlash
  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return "bg-primary-600 hover:bg-primary-700 text-white"
      case "secondary":
        return "bg-gray-200 hover:bg-gray-300 text-gray-800"
      case "success":
        return "bg-success-600 hover:bg-success-700 text-white"
      case "danger":
        return "bg-red-600 hover:bg-red-700 text-white"
      case "outline":
        return "border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white"
      default:
        return "bg-primary-600 hover:bg-primary-700 text-white"
    }
  }

  // O'lcham bo'yicha stil tanlash
  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "px-3 py-1.5 text-sm"
      case "md":
        return "px-4 py-2 text-base"
      case "lg":
        return "px-6 py-3 text-lg"
      default:
        return "px-4 py-2 text-base"
    }
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${getVariantClasses()}
        ${getSizeClasses()}
        font-medium rounded-lg transition-all duration-200 
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
