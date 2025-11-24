import { Route, BrowserRouter as Router, Routes } from "react-router-dom"
import ArticleDetail from "./components/ArticleDetail.jsx"
import CategoryPage from "./components/CategoryPage.jsx"
import Header from "./components/Header.jsx"
import HomePage from "./components/HomePage.jsx"

// Import halaman admin
import AdminDashboard from "../src/Pages/Admin/AdminDashboard.jsx"
import LoginPage from "../src/Pages/Admin/LoginPage.jsx"
import KelolaArtikel from "./Pages/Admin/KelolaArtikel.jsx"
import ProtectedRoute from "./Pages/Admin/ProtectedRoute.jsx"
import TulisArtikel from "./Pages/Admin/TulisArtikel.jsx"

import "./App.css"
import SearchPage from "./components/SearchPage.jsx"
import { ThemeProvider } from "./contexts/ThemeContext.jsx"
import PageTransition from "./components/PageTransition.jsx"

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Router>
          <Routes>
          {/* ADMIN ROUTES */}
          <Route path="/admin" element={<LoginPage />} />
          <Route path="/admin/login" element={<LoginPage />} />
          <Route
            path="/kelola-artikel"
            element={
              <ProtectedRoute>
                <KelolaArtikel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tulis-artikel"
            element={
              <ProtectedRoute>
                <TulisArtikel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* USER ROUTES */}
          <Route
            path="/search"
            element={
              <PageTransition>
                <Header />
                <SearchPage />
              </PageTransition>
            }
          />
          <Route
            path="/"
            element={
              <PageTransition>
                <Header />
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/:category"
            element={
              <PageTransition>
                <Header />
                <CategoryPage />
              </PageTransition>
            }
          />

          <Route
            path="/berita/:id"
            element={
              <PageTransition>
                <Header />
                <ArticleDetail />
              </PageTransition>
            }
          />
          </Routes>
        </Router>
      </div>
    </ThemeProvider>
  )
}

export default App
