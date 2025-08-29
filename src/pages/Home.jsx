"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, BookOpen, Users, Award, TrendingUp } from "lucide-react"
import Button from "../components/Button"
import Card from "../components/Card"
import Loader from "../components/Loader"
import { getCourses } from "../api/courses"

// Bosh sahifa komponenti
const Home = () => {
  const [popularCourses, setPopularCourses] = useState([])
  const [loading, setLoading] = useState(true)

  // Mashhur kurslarni yuklash
  useEffect(() => {
    const fetchPopularCourses = async () => {
      try {
        setLoading(true)
        const response = await getCourses({ limit: 6, popular: true })
        setPopularCourses(response.data || [])
      } catch (error) {
        console.error("Mashhur kurslarni yuklashda xatolik:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPopularCourses()
  }, [])

  // Statistika ma'lumotlari
  const stats = [
    {
      icon: Users,
      title: "1000+",
      description: "Faol talabalar",
      color: "text-blue-600",
    },
    {
      icon: BookOpen,
      title: "50+",
      description: "Turli kurslar",
      color: "text-green-600",
    },
    {
      icon: Award,
      title: "95%",
      description: "Muvaffaqiyat darajasi",
      color: "text-yellow-600",
    },
    {
      icon: TrendingUp,
      title: "5 yil",
      description: "Tajriba",
      color: "text-purple-600",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Kelajagingizni
                <span className="block text-yellow-300">Biz bilan quring</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Zamonaviy o'quv markazi orqali yangi ko'nikmalarni o'rganing va professional rivojlanishingizni
                ta'minlang.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/categories">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    Kurslarni ko'rish
                    <ArrowRight size={20} className="ml-2" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary-600 bg-transparent"
                  >
                    Aloqa
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src="/modern-classroom-learning.png"
                alt="O'quvchilar zamonaviy sinfda"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistika */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4`}>
                    <Icon size={32} className={stat.color} />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.title}</h3>
                  <p className="text-gray-600">{stat.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mashhur kurslar */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mashhur kurslar</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Eng ko'p tanlanayotgan va samarali kurslarimiz bilan tanishing
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularCourses.map((course) => (
                <Card
                  key={course.id}
                  title={course.title}
                  description={course.description}
                  image={course.image || `/placeholder.svg?height=300&width=400&query=${course.title}`}
                  price={course.price}
                  category={course.category}
                  onClick={() => {
                    /* Kurs sahifasiga o'tish */
                  }}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/categories">
              <Button size="lg">
                Barcha kurslarni ko'rish
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Nima uchun bizni tanlash kerak */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nima uchun bizni tanlash kerak?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen size={32} className="text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sifatli ta'lim</h3>
              <p className="text-gray-600">
                Tajribali o'qituvchilar va zamonaviy o'quv dasturlari orqali yuqori sifatli ta'lim olasiz.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-success-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Kichik guruhlar</h3>
              <p className="text-gray-600">
                Har bir talabaga individual yondashuv va maksimal e'tibor berish uchun kichik guruhlar.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sertifikat</h3>
              <p className="text-gray-600">Kursni muvaffaqiyatli tugatganingizdan so'ng rasmiy sertifikat olasiz.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
