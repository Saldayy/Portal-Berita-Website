import React, { useEffect, useState } from "react";
import axios from "axios";
export default function KelolaArtikel({ onEdit }) {
  const [articles, setArticles] = useState([]);

 
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/articles") 
      .then((res) => setArticles(res.data))
      .catch((err) => console.error("Gagal ambil artikel:", err));
  }, []);


  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus artikel ini?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/articles/${id}`);
      setArticles(articles.filter((article) => article.id !== id));
    } catch (err) {
      console.error("Gagal menghapus artikel:", err);
    }
  };


  return (
    <div className="p-4">
      <div className="bg-[#232B3E] rounded-xl p-6 mb-8">
        <div className="flex items-center mb-6">
          <span className="mr-3 flex items-center">
            <img
              alt="Kelola Artikel"
              src="https://img.icons8.com/ios-filled/32/ffffff/news.png"
              width={28}
              height={28}
              className="opacity-80"
            />
          </span>
          <h2 className="text-2xl font-bold text-white text-left">
            Kelola Artikel
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          {articles.map((art) => (
            <div
              key={art.id}
              className="bg-[#3a4150] rounded-lg px-6 py-5 flex flex-col md:flex-row md:items-center justify-between"
            >
              <div className="text-left">
                <div className="text-lg md:text-xl font-bold text-white text-left">
                  {art.title}
                </div>
                <div className="text-sm text-[#b6c6e3] mt-1 text-left">
                  Kategori ID: {art.category_id} &bull; Views: belum ditampilkan
                </div>
              </div>
              <div className="flex gap-3 mt-4 md:mt-0">
                <button
                  className="px-5 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  onClick={() => onEdit(art)}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(art.id)}
                  className="px-5 py-2 rounded bg-red-600 hover:bg-red-700 text-white font-semibold"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
