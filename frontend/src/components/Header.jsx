import { FaSearch } from "react-icons/fa"
import image2 from "../assets/image 2.png" // Import gambar PNG dari assets
import { useNavigate } from "react-router-dom" // Tambahkan ini
import { useState } from "react"
import { useTheme } from "../contexts/ThemeContext.jsx"

const navLinks = [
  "Beranda",
  "News",
  "Nusaraya",
  "Tekno",
  "Otomotif",
  "Bola",
  "Tren",
  "Lestari",
  "Health",
  "Money",
  "Properti",
  "Edukasi",
  "Travel",
]

export default function Header() {
  const navigate = useNavigate()
  const [search, setSearch] = useState("")
  const { theme, toggleTheme, isDark } = useTheme()

  // Helper untuk path masing-masing menu
  const getPath = (link) => {
    if (link === "Beranda") return "/"
    if (link === "News") return "/news"
    if (link === "Nusaraya") return "/nusaraya"
    if (link === "Tekno") return "/tekno"
    if (link === "Otomotif") return "/otomotif"
    if (link === "Bola") return "/bola"
    if (link === "Tren") return "/tren"
    if (link === "Lestari") return "/lestari"
    if (link === "Health") return "/health"
    if (link === "Money") return "/money"
    if (link === "Properti") return "/properti"
    if (link === "Edukasi") return "/edukasi"
    if (link === "Travel") return "/travel"
    return "/"
  }

  return (
    <header className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md w-full font-sans relative shadow-lg dark:shadow-xl border-b border-gray-200/50 dark:border-gray-800/50 transition-all duration-300 sticky top-0 z-50">
      {/* Atas: Logo dan Search */}
      <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-8 pt-5 pb-5 w-full max-w-[1500px] mx-auto relative z-10 gap-4">
        <div className="flex items-center group">
          <img
            src={image2}
            alt="Logo"
            className="h-14 md:h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300 cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>
        <div className="flex-1 flex justify-center max-w-2xl w-full gap-3">
          <form
            className="relative w-full"
            onSubmit={(e) => {
              e.preventDefault()
              if (search.trim())
                navigate(`/search?q=${encodeURIComponent(search)}`)
            }}
          >
            <input
              type="text"
              placeholder="Cari tokoh, topik atau peristiwa"
              className="w-full rounded-full bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 px-6 py-3.5 pl-6 pr-12 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-blue-400/50 focus:bg-white dark:focus:bg-gray-800 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-md"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button 
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all duration-300 group"
            >
              <FaSearch className="text-gray-600 dark:text-gray-300 text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
            </button>
          </form>
          {/* Theme Toggle Button */}
          <button
            onClick={() => {
              console.log('Button clicked! Current theme:', theme, 'isDark:', isDark);
              toggleTheme();
            }}
            className="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition-all duration-300 flex items-center justify-center hover:scale-105 hover:shadow-md active:scale-95"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            type="button"
          >
            <svg 
              className="w-6 h-6" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Circle terbelah vertikal - kiri putih, kanan hitam */}
              {/* Semicircle kiri (terisi) */}
              <path 
                d="M 12 4 A 6 6 0 0 0 12 16 A 6 6 0 0 0 6 10 A 6 6 0 0 1 12 4 Z" 
                fill={isDark ? "#ffffff" : "#000000"}
              />
              {/* Semicircle kanan (kosong/hanya stroke) */}
              <path 
                d="M 12 4 A 6 6 0 0 1 18 10 A 6 6 0 0 1 12 16 Z" 
                fill="none"
                stroke={isDark ? "#ffffff" : "#000000"}
                strokeWidth="1.5"
              />
              {/* Outline circle penuh */}
              <circle 
                cx="12" 
                cy="10" 
                r="6" 
                fill="none"
                stroke={isDark ? "#ffffff" : "#000000"}
                strokeWidth="1.5"
              />
              {/* Garis vertikal di tengah */}
              <line 
                x1="12" 
                y1="4" 
                x2="12" 
                y2="16" 
                stroke={isDark ? "#ffffff" : "#000000"}
                strokeWidth="1.5"
              />
              {/* Garis horizontal ke kanan */}
              <line 
                x1="12" 
                y1="10" 
                x2="18" 
                y2="10" 
                stroke={isDark ? "#ffffff" : "#000000"}
                strokeWidth="1.5"
              />
              {/* Sinar matahari (3 garis diagonal) */}
              <line 
                x1="18" 
                y1="7" 
                x2="20" 
                y2="5" 
                stroke={isDark ? "#ffffff" : "#000000"}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line 
                x1="18" 
                y1="13" 
                x2="20" 
                y2="15" 
                stroke={isDark ? "#ffffff" : "#000000"}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Huruf A di bawah */}
              <text 
                x="12" 
                y="20" 
                fontSize="7" 
                fill={isDark ? "#ffffff" : "#000000"}
                textAnchor="middle" 
                fontWeight="bold"
                fontFamily="Arial, sans-serif"
              >
                A
              </text>
            </svg>
          </button>
        </div>
      </div>

      {/* Garis pemisah */}
      <div className="border-b border-gray-200 dark:border-gray-800 w-full" />

      {/* Baris menu horizontal */}
      <div className="flex items-center justify-center w-full px-4 py-3.5 max-w-[1500px] mx-auto relative z-10 overflow-x-auto bg-gradient-to-r from-gray-50/50 via-white to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-900/50">
        <div className="flex flex-row items-center gap-3 md:gap-5 justify-center min-w-max">
          {navLinks.map((link) => (
            <button
              key={link}
              className="bg-transparent border-none cursor-pointer text-xs md:text-sm font-semibold px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 relative group whitespace-nowrap rounded-lg hover:bg-blue-50/50 dark:hover:bg-blue-900/20"
              tabIndex={0}
              onClick={() => navigate(getPath(link))}
            >
              {link}
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Garis bawah */}
      <div className="border-b border-gray-200 dark:border-gray-800 w-full" />
    </header>
  )
}
