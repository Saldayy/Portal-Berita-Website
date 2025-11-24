import Footer from "./Footer.jsx";

const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="cursor-pointer no-underline" {...props}>
    {children}
  </a>
);

const formatTanggal = (tgl) => {
  if (!tgl) return "Tanggal tidak tersedia";
  const date = new Date(tgl);
  return isNaN(date.getTime())
    ? "Tanggal tidak valid"
    : date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
};

const fallbackImage = "https://via.placeholder.com/400x250?text=No+Image";

export default function PageLayout({ newsList, mostRead, bola }) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 font-sans relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Layout 2 Kolom: Konten Utama + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Konten Utama - 3 kolom */}
          <div className="lg:col-span-3">
            {/* Headline Utama */}
            {newsList[0] && (
              <div className="mb-8 fade-in">
                <MainHeadline article={newsList[0]} />
              </div>
            )}

            {/* Grid Artikel Utama */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {newsList.slice(1, 5).map((article, index) => (
                article && (
                  <div key={article.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <ArticleCard article={article} />
                  </div>
                )
              ))}
            </div>

            {/* Artikel Lainnya - 3 kolom */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {newsList.slice(5, 8).map((article, index) => (
                article && (
                  <div key={article.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <ArticleCard article={article} compact />
                  </div>
                )
              ))}
            </div>

            {/* Section Kategori */}
            <div className="mb-10">
              <SectionTitle>News</SectionTitle>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {newsList.slice(8, 12).map((article, index) => (
                  article && (
                    <div key={article.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                      <ArticleCard article={article} />
                    </div>
                  )
                ))}
              </div>
            </div>

            {/* BOLA Section */}
            {bola?.length > 0 && (
              <div className="mb-10">
                <SectionTitle>Bola</SectionTitle>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {bola.slice(0, 4).map((article, index) => (
                    article && (
                      <div key={article.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                        <ArticleCard article={article} compact />
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - 1 kolom */}
          <div className="lg:col-span-1">
            <Sidebar mostRead={mostRead || newsList.slice(0, 10)} />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

// Headline Utama (Besar)
const MainHeadline = ({ article }) => (
  <div className="group cursor-pointer">
    <div className="relative overflow-hidden rounded-2xl mb-4 shadow-xl hover:shadow-2xl transition-all duration-500">
      <img
        src={article.image || fallbackImage}
        alt={article.title}
        className="w-full h-[450px] md:h-[550px] object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        {article.category && (
          <span className="inline-block bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-3 shadow-lg">
            {article.category}
          </span>
        )}
        <HeadingLink href={`/berita/${article.id}`}>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-3 group-hover:text-blue-300 transition-colors drop-shadow-lg">
            {article.title}
          </h1>
        </HeadingLink>
        <p className="text-sm md:text-base text-gray-200 line-clamp-2 mb-4 leading-relaxed">
          {article.content?.slice(0, 150)}...
        </p>
        <div className="flex items-center gap-3 text-sm text-gray-300">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {formatTanggal(article.created_at)}
          </span>
          {article.views && (
            <>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {article.views} views
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  </div>
);

// Card Artikel
const ArticleCard = ({ article, compact = false }) => (
  <div className="group cursor-pointer bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:-translate-y-1">
    <div className="relative overflow-hidden">
      <img
        src={article.image || fallbackImage}
        alt={article.title}
        className={`w-full ${compact ? 'h-36' : 'h-52'} object-cover transition-transform duration-700 group-hover:scale-110`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      {article.category && !compact && (
        <div className="absolute top-3 left-3">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            {article.category}
          </span>
        </div>
      )}
    </div>
    <div className={`${compact ? 'p-3' : 'p-5'}`}>
      {article.category && compact && (
        <span className="inline-block text-xs text-blue-600 dark:text-blue-400 font-semibold mb-2">
          {article.category}
        </span>
      )}
      <HeadingLink href={`/berita/${article.id}`}>
        <h3 className={`font-bold text-gray-900 dark:text-white leading-tight mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${compact ? 'text-sm line-clamp-2' : 'text-sm md:text-base line-clamp-2'}`}>
          {article.title}
        </h3>
      </HeadingLink>
      {!compact && (
        <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3 leading-relaxed">
          {article.content?.slice(0, 100)}...
        </p>
      )}
      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-700">
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {formatTanggal(article.created_at)}
        </span>
        {article.views && (
          <>
            <span>•</span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {article.views}
            </span>
          </>
        )}
      </div>
    </div>
  </div>
);

// Sidebar Terpopuler
const Sidebar = ({ mostRead }) => (
  <div className="sticky top-24">
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 mb-6 shadow-lg">
      <div className="flex items-center gap-2 mb-5 pb-3 border-b-2 border-blue-600 dark:border-blue-500">
        <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Terpopuler
        </h3>
      </div>
      <div className="space-y-3">
        {mostRead.slice(0, 10).map((article, index) => (
          article && (
            <div 
              key={article.id} 
              className="flex gap-3 group cursor-pointer p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300 slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex-shrink-0 w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-500 dark:from-blue-500 dark:to-blue-600 text-white rounded-lg flex items-center justify-center text-sm font-bold shadow-md">
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <HeadingLink href={`/berita/${article.id}`}>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                    {article.title}
                  </h4>
                </HeadingLink>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
                  {formatTanggal(article.created_at)}
                </p>
              </div>
            </div>
          )
        ))}
      </div>
    </div>

    {/* Widget Iklan Sidebar */}
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-6 shadow-md">
      <div className="text-xs text-gray-500 dark:text-gray-400 mb-3 text-center font-medium">Advertisement</div>
      <div className="h-64 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-inner">
        <span className="text-gray-400 dark:text-gray-600 text-sm">300x250</span>
      </div>
    </div>
  </div>
);

// Legacy ArticleGrid untuk kompatibilitas
export const ArticleGrid = ({ articles, gridCols = 2, imageHeight = 200 }) => {
  const gridClass = gridCols === 4 
    ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
    : gridCols === 3
    ? "grid grid-cols-1 md:grid-cols-3 gap-4"
    : "grid grid-cols-1 md:grid-cols-2 gap-4";
  
  return (
    <div className={gridClass}>
      {articles.map(
        (i) =>
          i && <ArticleCard key={i.id} article={i} compact={gridCols === 4} />
      )}
    </div>
  );
};

// Legacy MainArticle untuk kompatibilitas
export const MainArticle = ({ article }) => <MainHeadline article={article} />;

const SectionTitle = ({ children }) => (
  <div className="mb-6">
    <div className="flex items-center gap-3 mb-3">
      <div className="h-6 w-1 bg-gradient-to-b from-blue-600 to-blue-400 dark:from-blue-500 dark:to-blue-300 rounded-full"></div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
        {children}
      </h3>
    </div>
    <div className="h-px bg-gradient-to-r from-blue-600 via-blue-400 to-transparent dark:from-blue-500 dark:via-blue-300"></div>
  </div>
);

// Banner component (tidak digunakan di layout baru, tapi tetap ada untuk kompatibilitas)
const Banner = ({ src, alt, link }) => (
  <div className="w-full flex justify-center bg-gray-100 dark:bg-gray-900 py-6 my-6 border-y border-gray-200 dark:border-gray-800 transition-colors duration-300">
    <div className="w-full max-w-7xl px-4 flex justify-center items-center">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 p-2 flex flex-col items-center relative mx-auto rounded-lg border border-gray-200 dark:border-gray-700">
        <span className="absolute right-3 top-2 text-xs text-gray-500 dark:text-gray-400 opacity-70 tracking-wider select-none z-10 font-medium">
          Advertisement
        </span>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded overflow-hidden"
        >
          <img src={src} alt={alt} className="w-full h-auto object-contain" />
        </a>
      </div>
    </div>
  </div>
);
