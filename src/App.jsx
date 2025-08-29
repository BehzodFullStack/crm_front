import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Categories from "./pages/Categories"
import Foods from "./pages/Foods"
import Contact from "./pages/Contact"
import BookTable from "./pages/BookTable"
import Comments from "./pages/Comments"
import Login from "./pages/Login"
import AdminPanel from "./pages/AdminPanel"
import Dashboard from "./pages/Dashboard"
import CategoriesAdmin from "./pages/CategoriesAdmin"
import FoodsAdmin from "./pages/FoodsAdmin"
import CommentsAdmin from "./pages/CommentsAdmin"
import BookingsAdmin from "./pages/BookingsAdmin"
import ContactsAdmin from "./pages/ContactsAdmin"

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/foods/:categoryId" element={<Foods />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book-table" element={<BookTable />} />
            <Route path="/comments" element={<Comments />} />
            <Route path="/login" element={<Login />} />

            {/* Admin routes */}
            <Route path="/admin" element={<AdminPanel />}>
              <Route index element={<Dashboard />} />
              <Route path="categories" element={<CategoriesAdmin />} />
              <Route path="foods" element={<FoodsAdmin />} />
              <Route path="comments" element={<CommentsAdmin />} />
              <Route path="bookings" element={<BookingsAdmin />} />
              <Route path="contacts" element={<ContactsAdmin />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
