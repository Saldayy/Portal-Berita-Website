import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function TulisArtikel({ dataEdit }) {
  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState("");
  const [konten, setKonten] = useState("");
  const [gambar, setGambar] = useState("");
  const [kategoriList, setKategoriList] = useState([]);
  const { id } = useParams();

  // Feedback
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch kategori dari backend
  useEffect(() => {
    fetch("http://localhost:3000/api/categories")
      .then((res) => res.json())
      .then((data) => setKategoriList(data))
      .catch((err) => console.error("Error fetching kategori:", err));
  }, []);

  // Set data jika sedang edit
  useEffect(() => {
    if (dataEdit) {
      setJudul(dataEdit.title);
      setKategori(dataEdit.category_id);
      setKonten(dataEdit.content);
      setGambar(dataEdit.image);
    }
  }, [dataEdit]);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!judul || !kategori || !konten || !gambar) {
    setError("Semua field wajib diisi!");
    return;
  }

  const artikelData = {
    title: judul,
    content: konten,
    category_id: parseInt(kategori),
    image: gambar,
  };

  const isEdit = dataEdit && dataEdit.id;
  const endpoint = isEdit
    ? `http://localhost:3000/api/articles/${id}`
    : "http://localhost:3000/api/articles";
  const method = isEdit ? "PUT" : "POST";

  try {
    const response = await fetch(endpoint, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(artikelData),
    });

    if (!response.ok) {
      throw new Error("Gagal menyimpan artikel");
    }

    const data = await response.json();
    console.log("Berhasil:", data);

    setMessage(isEdit ? "Artikel berhasil diupdate." : "Artikel berhasil dibuat.");
    setError("");

    // Reset jika tambah baru
    if (!isEdit) {
      setJudul("");
      setKategori("");
      setKonten("");
      setGambar("");
    }
  } catch (error) {
    console.error("Error:", error.message);
    setError(error.message);
    setMessage("");
  }
};

  return (
    <div className="min-h-screen bg-[#181f2a] p-0 m-0">
      <div className="mx-8 mt-8">
        <div className="bg-[#232b3e] rounded-xl p-8 border border-[#2e374a]">
          {/* Header */}
          <div className="flex items-center mb-6">
            <span className="mr-3 flex items-center">
              <img
                alt="Tulis Artikel"
                src="https://img.icons8.com/color/48/news.png"
                width={32}
                height={32}
                className="opacity-90"
              />
            </span>
            <h2 className="text-2xl font-bold text-white">
              {dataEdit ? "Edit Artikel" : "Tulis Artikel"}
            </h2>
          </div>

          {/* Feedback */}
          {message && (
            <div className="bg-green-600 text-white px-4 py-2 mb-4 rounded">
              {message}
            </div>
          )}
          {error && (
            <div className="bg-red-600 text-white px-4 py-2 mb-4 rounded">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <label className="block text-white font-semibold mb-2 text-left" htmlFor="judulArtikel">
              Judul Artikel
            </label>
            <input
              id="judulArtikel"
              type="text"
              placeholder="Masukkan judul artikel..."
              className="w-full bg-[#404757] text-[#d7e1f5] rounded-md px-4 py-3 mb-5 outline-none border-none placeholder-[#8a95a8]"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
            />

            <label className="block text-white font-semibold mb-2 text-left" htmlFor="kategori">
              Kategori
            </label>
            <select
              id="kategori"
              className="w-full bg-[#404757] text-white rounded-md px-4 py-3 mb-5 outline-none border-none"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
            >
              <option value="">-- Pilih Kategori --</option>
              {kategoriList.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            <label className="block text-white font-semibold mb-2 text-left" htmlFor="kontenArtikel">
              Konten Artikel
            </label>
            <textarea
              id="kontenArtikel"
              rows={8}
              placeholder="Tulis konten artikel di sini..."
              className="w-full bg-[#404757] text-[#d7e1f5] rounded-md px-4 py-3 mb-7 outline-none border-none resize-none placeholder-[#8a95a8]"
              value={konten}
              onChange={(e) => setKonten(e.target.value)}
            />

            <label className="block text-white font-semibold mb-2 text-left" htmlFor="gambar">
              Link Gambar
            </label>
            <input
              id="gambar"
              type="text"
              placeholder="Masukkan link gambar..."
              className="w-full bg-[#404757] text-[#d7e1f5] rounded-md px-4 py-3 mb-5 outline-none border-none placeholder-[#8a95a8]"
              value={gambar}
              onChange={(e) => setGambar(e.target.value)}
            />

            {/* Tombol */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-[#377dff] hover:bg-[#2563eb] text-white px-7 py-2 rounded font-semibold transition focus:outline-none"
              >
                {dataEdit ? "Update Artikel" : "Buat Artikel"}
              </button>
              <button
                type="button"
                className="bg-[#646b74] hover:bg-[#50555c] text-white px-7 py-2 rounded font-semibold transition focus:outline-none"
              >
                Simpan Draft
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
