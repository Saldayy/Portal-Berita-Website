import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function TrenPage() {
  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", fontFamily: "sans-serif" }}>
      {/* Konten utama, judul sejajar banner */}
      <div className="w-full flex justify-center pt-10">
        <div className="w-[1200px] text-left">
          <h1
            className="font-bold uppercase text-left"
            style={{
              fontSize: 36,
              letterSpacing: 0,
              marginBottom: 36,
              marginTop: 0,
              lineHeight: 1.05,
              paddingLeft: 42,
            }}
          >
           Tren
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/XR2_4Z_7Pf0Wxtjh2ElyvHbpj20=/159x699:1428x1546/1200x800/data/photo/2025/06/09/6846c165b1899.png"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                  2 Cara Cek Penerima BSU 2025 untuk Dapatkan Dana Rp 600.000
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
                Pemerintah menggulirkan program penyaluran Bantuan Subsidi Upah atau BSU 2025.
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/bXmYEIt4qYilPyjilz5LaoYstDI=/0x0:6036x4024/1200x800/data/photo/2025/05/30/6838fcf29810e.jpg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                    Didiagnosis Hipertensi, 6 Pasien Ini Ungkap Makanan yang Sering Dikonsumsi Sebelumnya
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                  Hipertensi atau tekanan darah tinggi merupakan kondisi ketika tekanan darah dalam arteri melebihi batas normal.
                </div>
                <div className="text-[#5ef015] text-[14px] mb-1">
                  <span className="text-xs text-gray-500">31 Mei 2025</span>
                </div>
              </div>
              {/* 2 column row DIHAPUS */}
            </div>

            {/* Side small news right */}
            <div
              className="col-span-2 grid grid-cols-2 gap-5"
              style={{ rowGap: "0px" }} // Semakin kecil, semakin "naik"
            >
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/b2AN_J0pEeanfSbsj2AsLR10jvo=/159x699:1428x1546/1200x800/data/photo/2025/06/11/684906e96aa29.png"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Untung Rugi Update OS HP Menurut Pakar IT, Pahami Sebelum Bertindak
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/bRVyVXtihs1v8dPhD87PYbVNhaw=/0x0:1200x800/1200x800/data/photo/2025/01/16/67890b56cb80d.png"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Haruskah Ganti KTP dan KK Saat Pindah ke Rumah Kontrakan? Ini Penjelasan Dukcapil
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/qgK_sGEKOYGKrC8j3EwXlpRUaj4=/152x478:1896x1640/1200x800/data/photo/2025/03/03/67c4f69f12d2d.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    5 Perguruan Tinggi dengan Jurusan Filsafat Terbaik di Indonesia 2025
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/29V7ed9DskmEJ4_AHQPS8bP_AvE=/1x0:2000x1333/1200x800/data/photo/2025/05/30/68391a70e9b06.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Warganet Keluhkan Nyeri Haid yang Menyiksa hingga Ulu Hati, Dokter Beri Saran Ini
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/Q1G3_VIc1y-bw7K90__bV6n5kHE=/0x2:800x535/1200x800/data/photo/2023/10/16/652c992d9cee9.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Apa Saja Barang yang Ditawarkan dalam Lelang KPK 11 Juni 2025?
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/lHZdV7n1KHovVOaMPBSD4iA_qdY=/0x0:1000x667/1200x800/data/photo/2024/07/22/669df8c90cbcb.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Google Peringatkan Pengguna Gmail untuk Update Akun, Apa Alasannya?
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
            </div>
          </div>

          {/* Top MORE TOP STORIES Section */}
          <div className="w-full flex justify-center py-10">
            {/* agar sejajar dengan Nusaraya, gunakan lebar dan padding yang sama */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-xl font-bold text-white mb-4">MORE TOP STORIES</h2>
              <div className="grid grid-cols-3 gap-6">
                {/* Main Highlight */}
                <div className="col-span-2">
                  <img
                    src="https://asset.kompas.com/crops/F-yqZjpCEjEmbuYOpIl6ZUGDRKk=/0x0:2000x1333/1200x800/data/photo/2025/06/07/68440e8c7c62f.jpg"
                    alt=""
                    className="w-full h-auto object-cover mb-4"
                  />
                  <a
                    href="#"
                    tabIndex={-1}
                    className="group w-fit"
                    style={{ textDecoration: "none", cursor: "pointer" }}
                  >
                    <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:underline transition-all duration-150">
                      Elon Musk Hapus Komentar Pedas soal Trump, Salah Satunya soal Pemakzulan
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                   "Saya menyesali beberapa unggahan saya tentang Presiden @realDonaldTrump minggu lalu. Itu keterlaluan," tulis Musk di media sosial X.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/IJ22x5ydX4aVvsiGwBGdixDLAkI=/0x0:1500x1000/1200x800/data/photo/2025/06/12/684a533b545e5.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         14 Perguruan Tinggi dengan Jurusan Hubungan Internasional Terbaik di Indonesia
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/GIVolyZwere8rMlnbnZzMBJ6y7E=/0x0:0x0/750x500/data/photo/2025/02/20/67b6c328e7256.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                          Alasan Mahfud MD Sebut Usulan Pemakzulan Gibran Sah, Kuat, dan Elegan
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/qmduj8Jm2ozSSTZlJ9djgoFm490=/0x0:5833x3889/1200x800/data/photo/2025/05/13/68232822ba3e2.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                          Minuman yang Berpotensi Tinggi Sebabkan Sakit Ginjal Menurut Dokter Penyakit Dalam
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/njWdFo_u53Zd82mINJuWGZcU8hs=/0x30:915x487/1200x800/data/photo/2025/06/12/684a4b3053582.png"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                          Minibus Anak Sekolah Tersapu Banjir di Afrika Selatan, 3 Selamat karena Berpegangan Pohon
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                </div>

                {/* Middle MORE STORIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-4 gap-6">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/kjYgpZhjb0cbJdC14g70TLYcMBs=/45x0:720x450/1200x800/data/photo/2025/06/12/684a37300d1aa.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Link dan Cara Update Rekening BSU 2025 agar Bantuan Bisa Dicairkan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/6CrfnuaLTPE9ItACp-eadsRVkag=/0x35:1402x970/1200x800/data/photo/2025/06/11/68493fdfbaf2f.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Kisah Thea Melawan Kanker Saluran Empedu Stadium 4, Berawal Gatal di Telapak Tangan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/kucC-vsIlmy-AjSxjcY5fcSiI94=/78x52:702x468/1200x800/data/photo/2025/02/16/67b1ee60272c4.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Mengapa Serangan Jantung Bisa Terjadi Tiba-tiba hingga Sebabkan Kematian?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/FetsmwdEUkCiDt6BptJf7Wkbanw=/0x0:999x666/1200x800/data/photo/2018/06/11/950670932.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         3 Tahapan Penerimaan Bantuan Subsidi Upah (BSU) Juni 2025
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/UKQcmVWzH5qZIhHh6KcuxX_b31s=/159x699:1428x1546/1200x800/data/photo/2025/06/12/684a1c5e7052b.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Kapan Waktu yang Tepat untuk Update OS Ponsel?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/fMU79zArDF9UPu4aF8P5mV1a9gM=/118x0:848x487/1200x800/data/photo/2025/06/12/684a2c7d50b11.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Uzbekistan Lolos Piala Dunia untuk Pertama Kalinya sejak Merdeka, Dapat Hadiah Mobil Listrik
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Mb50-um-YVTGJh5xuk_GyxpDQ_A=/205x478:1843x1570/1200x800/data/photo/2025/01/08/677e2b6cd8002.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Daftar 6 PTN yang Masih Buka Jalur Mandiri hingga Juli 2025
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/xPCRdzZoXPSbIxAPf0AaPXG27_o=/20x0:692x336/1200x800/data/photo/2024/12/27/676e8ad195a7d.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Status Hubungan Anak Tiri di KK Diisi Apa? Simak Ketentuannya Biar Tak Keliru
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                  </div>
                </div>

                {/* Bottom MORE STROIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-3 gap-6">
                    {/* Main news left */}
                    <div className="col-span-1 row-span-2">
                      <img
                        src="https://asset.kompas.com/crops/aQi0rRMfG4sFVDY8i32pY_J1xFk=/0x0:0x0/750x500/data/photo/2025/06/11/68496c440ebf1.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                        Ayah Penyanyi Cilik FP Ditangkap Kasus Judol, Apa Saja yang Perlu Diketahui? <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                      Setelah ditangkap, JS menjalani penahanan di Mapolresta Banyuwangi dan telah ditetapkan sebagai tersangka.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/lfIe8J8S2JZA8kpSlzRhSHmKdqs=/0x0:1995x1330/1200x800/data/photo/2025/06/09/68461afb21339.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Mulai dari Los Angeles, Protes Kebijakan Imigrasi Trump Meluas ke Kota-Kota Ini
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/lERb4CUizxAJG630zHohcZcDV64=/0x0:1200x800/1200x800/data/photo/2024/12/25/676be2b7c9fc6.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Resmi, Rincian Tarif Listrik Golongan Subsidi dan Non-subsidi per 9 Juni 2025
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">9 Juni 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/CBBoleWiDHlzjEWnSyZUSQcF2LA=/159x699:1428x1546/1200x800/data/photo/2025/04/18/68020eccaa259.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Dokter Ungkap Makanan dan Minuman yang Bisa Merusak Ginjal, Apa Saja?
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/QECDWRX_vYEiursL1J3qzyLsQGI=/0x584:5760x3464/1200x800/data/photo/2025/06/07/6843cab52050c.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Dokter Ungkap Kelompok Orang yang Sebaiknya Tak Jalan Kaki Terlalu Lama
                            </h4>
                          </HeadingLink>
                          <span className="text-xs text-gray-500">27 Mei 2025</span>
                        </div>
                        <div>
                          {/* Tambahan slot jika ingin menambah berita lagi */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Top More Update News Section */}
           <div className="w-full flex justify-center py-10">
          {/* agar sejajar dengan Nusaraya, gunakan lebar dan padding yang sama */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-xl font-bold text-white mb-4">MORE UPDATE NEWS</h2>
              <div className="grid grid-cols-3 gap-6">
                {/* Main Highlight */}
                <div className="col-span-2">
                  <img
                    src="https://asset.kompas.com/crops/V5A7_6oAgwpYM-OuVkFFF9EO4yo=/15x5:750x495/1200x800/data/photo/2024/10/05/6700bfa68a454.jpg"
                    alt=""
                    className="w-full h-auto object-cover mb-4"
                  />
                  <a
                    href="#"
                    tabIndex={-1}
                    className="group w-fit"
                    style={{ textDecoration: "none", cursor: "pointer" }}
                  >
                    <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:underline transition-all duration-150">
                      Dokter Ungkap Makanan Apa Saja yang Bisa Bantu Turunkan Kolesterol
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                   Kolesterol tinggi kerap disebut sebagai “silent killer” karena seringkali tidak menimbulkan gejala, namun diam-diam meningkatkan risiko penyakit jantung, stroke, hingga gangguan ginjal.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/TPjCFe3-1lCiOqW9q7Fb25RAosA=/0x0:750x500/1200x800/data/photo/2024/06/22/6676a6ada1a7d.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                          Soal Usulan Cegah Tawuran Pelajar dengan Kompetisi Bela Diri, Ini Pendapat Psikolog
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/PEhKSLkzunVOMxrXbwwheIOVumg=/41x0:1024x655/1200x800/data/photo/2025/06/13/684bbaee17e53.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         Kenapa Israel Serang Iran Lagi?
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/ISYTSlAHMtI5HbaHI-1zbk53TY0=/0x0:2000x1333/1200x800/data/photo/2025/05/26/6834587aeb179.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         Warga AS Gelar Aksi "No Kings" untuk Tentang Trump, Apa Itu?
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/WRZXatMrlx0ffUjrhZtvYFVh4cY=/50x0:1013x642/1200x800/data/photo/2025/06/13/684ba06996fea.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                          5 Tokoh Penting Iran Meninggal akibat Serangan Israel, Ada Petinggi Militer-Ilmuwan Nuklir
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                </div>

                {/* Middle MORE STORIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-4 gap-6">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/X28ApHfSEnUOAC-SpNIn2_lmsyQ=/252x6:1280x691/1200x800/data/photo/2024/10/02/66fcdec42d4e0.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Hantam Israel, Ini Spesifikasi Rudal Hipersonik Fattah Milik Iran
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/E6wy_YKp39l3xC9MA_cYg8W_Skc=/0x342:7192x5137/1200x800/data/photo/2025/06/18/6852347b34a2e.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Dokter Ungkap Cara untuk Menjaga Kebugaran dan Awet Muda sejak Usia 20-an
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/zQjCn_G7SGJeBczWJoKvjcaEGE0=/134x29:689x399/1200x800/data/photo/2025/06/18/6852467b5c9ec.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Ramai soal Tarif Parkir Motor 1 Malam di Stasiun Yogyakarta Capai Rp 25.000, Apa Kata KAI?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/7QKEb9aChVairuxEYxgBPbvbfuE=/0x0:961x641/1200x800/data/photo/2025/06/17/68513de7af817.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Gunung Lewotobi dan Ile Lewotolok Erupsi Hampir Bersamaan, Kebetulan atau Saling Terkait? Ini Penjelasan PVMBG
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/SYTWAw_9j-rVLu7QBJlh1p0Bk9E=/159x699:1428x1546/1200x800/data/photo/2025/06/17/68515d30b71c0.png"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Warganet Keluhkan Penipuan Modus QRIS, Ketahui Beda QR Bayar dan QR Transfer
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/-G_HVGUYAlLiLPQC2KhiAgIKsR8=/0x0:6000x4000/1200x800/data/photo/2025/06/18/68521504752ed.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Ramai soal Kebiasaan Menggigit Kuku hingga Terluka Saat Sedang Stres, Apakah Normal?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/NzVR7UnQ1FqGg-2XQRNM44yIMNU=/377x423:3475x2488/1200x800/data/photo/2025/03/11/67cf7957ce69f.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         FBI Tawarkan Hadiah Rp 408 Juta untuk Informasi Tahanan Kabur
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/FcQTGT_1QsUNG1vLW0KXRIFbsmI=/78x83:693x493/1200x800/data/photo/2024/08/01/66aad71609ecd.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Rusia Ungkap Agenda Pertemuan Putin-Prabowo Esok dan 4 Dokumen yang Akan Diteken
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                  </div>
                </div>

                {/* Bottom MORE STROIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-3 gap-6">
                    {/* Main news left */}
                    <div className="col-span-1 row-span-2">
                      <img
                        src="https://asset.kompas.com/crops/ZFH3fNXolLBGr7Le2ajTnK-0rBI=/6x74:1345x967/1200x800/data/photo/2025/06/17/685116d1d049c.png"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         Situs Ini Diduga Jual dan Sewakan 8 Pulau di Indonesia, Ini Respons Kementerian ATR/BPN<br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Situs Private Island Online terpantau masih aktif menawarkan pulau-pulau di dunia untuk dijual atau disewakan, termasuk beberapa dari Indonesia.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/GwbTweN8-KBd1W0dJAfmtvKpjyU=/0x0:2000x1333/1200x800/data/photo/2025/06/16/684f2d5500745.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           "Berlebihan jika Kita Menganggap Ketegangan Iran-Israel sebagai Awal Perang Dunia"
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/2fBVvESoor-U8RZMy6Fqj1mA8IY=/1x0:1024x682/1200x800/data/photo/2025/06/17/6850d94a6b672.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Garda Revolusi Iran Klaim Kuasai Langit Israel, Serang dengan Rudal Hipersonik Fattah
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/SiEJrTOjVeryLYlQsy5zMqPw7ds=/0x167:2000x1500/1200x800/data/photo/2025/04/28/680f359f01b35.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Peneliti Temukan Cikal Bakal Obat Kanker Payudara, Bagaimana Cara Kerjanya?
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/KxNOFMPcKNQnH9PzzvM5NcpTQAc=/0x0:750x500/1200x800/data/photo/2023/08/10/64d3cc532eae8.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              3 Kriteria Penduduk yang Bisa Cetak Ulang KTP di Luar Domisili, Siapa Saja?
                            </h4>
                          </HeadingLink>
                          <span className="text-xs text-gray-500">27 Mei 2025</span>
                        </div>
                        <div>
                          {/* Tambahan slot jika ingin menambah berita lagi */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
 
            {/* Bola Section */}
          <div className="w-full flex justify-center py-10">
            {/* Tambahkan style agar paddingLeft sama dengan MORE TOP STORIES */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-2xl font-bold mb-6 text-white">MORE TO EXPLORE</h2>
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <img
                    src="https://asset.kompas.com/crops/YSr1rWDwKbkQ_XW6o3_BiAV-x74=/0x0:452x301/1200x800/data/photo/2025/01/09/677f8aa76e21e.png"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Studi Ungkap Obat yang Mampu Turunkan Kolesterol Jahat 30 Persen Lebih, Apa Itu? 
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/Gzt0A1dAD6tfx9LzHHlrQSfTCQU=/0x0:1634x1089/1200x800/data/photo/2023/04/03/642a8811d817c.png"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     5 Kasus Sengketa Pulau yang Pernah Terjadi di Dunia, Salah Satunya di Indonesia
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/oVtrg9FV1wU8utqcgspMbc12YZk=/0x0:0x0/1200x800/data/photo/2025/03/07/67caef1c77358.jpeg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Gagal Ikut "March to Gaza", Zaskia Adya Mecca: Seolah-olah Kami Tahanan
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/IR-Vg8WjvZzSyOm0n4_WcIX1fG4=/0x0:996x664/1200x800/data/photo/2025/03/19/67da27c3320c7.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Sering Diabaikan, Ini 5 Kebiasaan Sehari-hari yang Menyebabkan Gula Darah Tinggi
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">24 Mei 2025</span>
                </div>
               
              </div>
            </div>
          </div>
          
        </div>
        
      </div>
       {/* Footer */}
      <Footer />
    </div>

  );
}