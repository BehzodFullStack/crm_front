import { Link } from "react-router-dom"
import { Phone, Mail, MapPin, Facebook, Instagram, Telegram } from "lucide-react"

// Footer komponenti
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo va tavsif */}
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold">EduCRM</span>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              O'quv markazi uchun zamonaviy CRM tizimi. Talabalar, o'qituvchilar va administratorlar uchun qulay va
              samarali platforma.
            </p>

            {/* Ijtimoiy tarmoqlar */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors" aria-label="Telegram">
                <Telegram size={20} />
              </a>
            </div>
          </div>

          {/* Tezkor havolalar */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tezkor havolalar</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Bosh sahifa
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Kategoriyalar
                </Link>
              </li>
              <li>
                <Link to="/book-table" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Stol bron qilish
                </Link>
              </li>
              <li>
                <Link to="/comments" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Izohlar
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Aloqa
                </Link>
              </li>
            </ul>
          </div>

          {/* Aloqa ma'lumotlari */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Aloqa</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-primary-400" />
                <span className="text-gray-300">+998 90 123 45 67</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-primary-400" />
                <span className="text-gray-300">info@educrm.uz</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-primary-400 mt-1" />
                <span className="text-gray-300">Toshkent shahar, Chilonzor tumani, Bunyodkor ko'chasi 1-uy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pastki qism */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 EduCRM. Barcha huquqlar himoyalangan.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                Maxfiylik siyosati
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                Foydalanish shartlari
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
