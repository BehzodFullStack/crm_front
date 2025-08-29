"use client"

// Kurs/ovqat uchun kartochka komponenti
const Card = ({ title, description, image, price, category, onClick, className = "", children }) => {
  return (
    <div
      className={`
        bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300
        overflow-hidden cursor-pointer transform hover:-translate-y-1
        ${className}
      `}
      onClick={onClick}
    >
      {/* Rasm qismi */}
      {image && (
        <div className="h-48 overflow-hidden">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}

      {/* Matn qismi */}
      <div className="p-6">
        {category && (
          <span className="inline-block bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full mb-2">
            {category}
          </span>
        )}

        {title && <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">{title}</h3>}

        {description && <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>}

        {price && (
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary-600">{price} so'm</span>
          </div>
        )}

        {children}
      </div>
    </div>
  )
}

export default Card
