import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"
import Footer from "./Footer.jsx"

const formatTanggal = (tgl) => {
  if (!tgl) return "Tanggal tidak tersedia"
  const date = new Date(tgl)
  return isNaN(date.getTime())
    ? "Tanggal tidak valid"
    : date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
}

const fallbackImage = "https://via.placeholder.com/800x400?text=No+Image"

export default function ArticleDetail() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true)
        const response = await axios.get(
          `http://localhost:3000/api/articles/${id}`
        )
        setArticle(response.data)
      } catch (err) {
        console.error("Gagal fetch artikel:", err)
        setError("Artikel tidak ditemukan")
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchArticle()
    }
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Memuat artikel...</p>
        </div>
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <svg className="w-24 h-24 mx-auto text-gray-400 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Artikel tidak ditemukan</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Artikel yang Anda cari tidak tersedia</p>
          <a 
            href="/" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali ke Beranda
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center pb-10 font-sans transition-colors duration-300">
      {/* Konten Artikel */}
      <div className="w-full flex justify-center py-10 mt-8 px-4">
        <article className="w-full max-w-4xl text-left fade-in">
          {/* Category Badge */}
          {article.category && (
            <div className="mb-6 slide-up" style={{ animationDelay: '0.1s' }}>
              <span className="inline-block bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-500 dark:to-blue-400 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-shadow">
                {article.category}
              </span>
            </div>
          )}

          {/* Judul Artikel */}
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white leading-tight mb-6 tracking-tight slide-up" style={{ animationDelay: '0.2s' }}>
            {article.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center text-gray-600 dark:text-gray-400 text-sm mb-8 gap-4 pb-6 border-b-2 border-gray-200 dark:border-gray-800 slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
              <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span className="font-semibold">{article.views || 0}</span>
              <span className="text-xs">views</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
              <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{formatTanggal(article.created_at)}</span>
            </div>
            {article.updated_at &&
              article.updated_at !== article.created_at && (
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span>Diperbarui: {formatTanggal(article.updated_at)}</span>
                </div>
              )}
          </div>

          {/* Gambar Artikel */}
          <div className="mb-10 rounded-2xl overflow-hidden shadow-2xl slide-up" style={{ animationDelay: '0.4s' }}>
            <img
              src={article.image || fallbackImage}
              alt={article.title}
              className="w-full h-[450px] md:h-[550px] object-cover"
            />
          </div>

          {/* Konten Artikel */}
          <div className="prose dark:prose-invert max-w-none slide-up" style={{ animationDelay: '0.5s' }}>
            <div
              className="text-gray-700 dark:text-gray-200 leading-relaxed text-base md:text-lg whitespace-pre-wrap space-y-6"
              style={{
                lineHeight: '1.8',
              }}
              dangerouslySetInnerHTML={{ 
                __html: article.content?.replace(/\n/g, '<br>') || article.content 
              }}
            />
          </div>

          {/* Tombol Kembali */}
          <div className="mt-16 pt-8 border-t-2 border-gray-200 dark:border-gray-800 slide-up" style={{ animationDelay: '0.6s' }}>
            <a
              href="/"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-500 dark:to-blue-600 hover:from-blue-700 hover:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-500 text-white px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 dark:hover:shadow-blue-500/20 group font-semibold"
            >
              <svg
                className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <span>Kembali ke Beranda</span>
            </a>
          </div>
        </article>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
