// Spinner loader komponenti
const Loader = ({ size = "md", color = "primary", className = "" }) => {
  // O'lcham bo'yicha stil tanlash
  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "w-4 h-4"
      case "md":
        return "w-8 h-8"
      case "lg":
        return "w-12 h-12"
      case "xl":
        return "w-16 h-16"
      default:
        return "w-8 h-8"
    }
  }

  // Rang bo'yicha stil tanlash
  const getColorClasses = () => {
    switch (color) {
      case "primary":
        return "border-primary-600"
      case "white":
        return "border-white"
      case "gray":
        return "border-gray-600"
      default:
        return "border-primary-600"
    }
  }

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div
        className={`
          ${getSizeClasses()}
          ${getColorClasses()}
          border-4 border-t-transparent rounded-full animate-spin
        `}
      ></div>
    </div>
  )
}

// Sahifa loader komponenti
export const PageLoader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Loader size="xl" />
        <p className="mt-4 text-gray-600">Yuklanmoqda...</p>
      </div>
    </div>
  )
}

export default Loader
