import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function MoneyPage() {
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
           Money
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/_S04efueKAE7mjYK7gpyvxJnmyQ=/159x699:1428x1546/1200x800/data/photo/2025/06/22/6857b425728e6.png"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                  BSU 2025 Belum Cair? Ini 3 Penyebab dan Cara Cek Statusnya
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
                Program Bantuan Subsidi Upah (BSU) 2025 mulai dicairkan secara bertahap. Namun, tidak sedikit pekerja yang mengeluhkan belum menerima dana bantuan tersebut (BSU tidak cair) hingga awal Juli ini.
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/TXhh0uA9vISJdZ0wUmeetVFJsKo=/80x53:720x480/1200x800/data/photo/2025/04/14/67fc59b9f0e69.jpeg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                    Jelang Masa Negosiasi Berakhir, RI Harap Dapat Tarif Impor Lebih Rendah dari Vietnam
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                 Wakil Ketua Dewan Ekonomi Nasional (DEN) Mari Elka Pangestu mengatakan, Indonesia masih berharap akan mendapat hasil negosiasi tarif impor dengan Amerika Serikat (AS) yang lebih rendah daripada yang sudah ditetapkan terhadap Vietnam.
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
                  src="https://asset.kompas.com/crops/sZTIV1i-Q0gZVKnLBoJdmxBveww=/0x0:500x333/1200x800/data/photo/2025/05/04/681762ae6b20c.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Warren Buffett Tak Tertarik Investasi Emas, Ini 3 Sebabnya
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/43GMSgC7W7T7L1dKP_edHBlH2iA=/110x17:875x527/1200x800/data/photo/2025/03/20/67dc22d9d5512.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    AS Cabut Pembatasan Ekspor Software Chip ke China
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/OiGmOL6fOmEgEFDFyDmF0dB2F2k=/0x0:0x0/1200x800/data/photo/2025/07/03/686652dcaa821.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Airlangga Targetkan Tarif AS untuk RI Lebih Rendah dari Vietnam
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/diX1_e-6TeSC_GcLKyujbNbzxSw=/0x0:402x268/1200x800/data/photo/2025/04/24/6809f5f4bea8c.jpg"
                  alt="Harga Emas Hari Ini Sabtu 31 Mei 2025"
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Harga Emas Hari Ini Sabtu 31 Mei 2025 Kompak Naik, Emas Antam Tembus Rp 1,95 Juta per Gram
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/I39BGq8CLQvJs13xGhUuxQeju1k=/0x0:0x0/1200x800/data/photo/2025/02/04/67a1f9d8debf4.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Kas Negara Diklaim Aman, Elpiji 3 Kg Satu Harga Mulai 2026 Jalan Terus

                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/6e11uIU-gKwpy9VUgUI9M4IS3zc=/0x0:0x0/1200x800/data/photo/2025/07/03/686661e9cad75.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Ekspor Naik, Indonesia dan Australia Bahas Ulang IA-CEPA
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
                    src="https://asset.kompas.com/crops/H_s-nEQbAxk6cRM1XCiWrHo5eZA=/0x0:0x0/1200x800/data/photo/2025/07/15/6875b8095c43f.jpg"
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
                     Mantan Bos Gojek Nadiem Makarim Diperiksa Kejagung, Ini Respons Manajemen GoTo
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                   Direktur Public Affairs & Communications PT GoTo Gojek Tokopedia Tbk (GOTO) Ade Mulya buka suara soal diperiksanya kembali mantan bos Gojek Nadiem Makarim oleh Kejaksaan Agung (Kejagung) dalam kasus dugaan korupsi pengadaan laptop berbasis Chromebook.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/c6SwyqpOLgMEh4fnWw3ARkqF-v4=/0x0:0x0/1200x800/data/photo/2025/07/15/687604c24e09a.jpg"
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
                         Kementerian BUMN Sebut Kebijakan Efisiensi Sudah Mulai Dilonggarakan
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/0lBAmKXj-1H04kCxcj6bZZhUJMk=/179x705:1424x1536/1200x800/data/photo/2025/02/24/67bc678040c98.png"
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
                          Gaji ke-13 ASN dan Pensiunan Cair Mulai 2 Juni 2025, Ini Rinciannya
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/VSysysv4Wq4Z3hjZgoTm0bGlOww=/0x0:2953x1969/1200x800/data/photo/2025/06/09/684648b72c75a.jpg"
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
                          Institusi Politik Ekstraktif: Missing Link dalam Agenda Reindustrialisasi Indonesia
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/-W_8r37LVIq36VpuyE128cq-oq4=/0x0:750x500/1200x800/data/photo/2025/07/08/686ca7e56fddb.jpg"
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
                          DJP Buka Peluang Marketplace Luar Negeri Pungut Pajak ke Pedagang Online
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
                        src="https://asset.kompas.com/crops/vtTnZKztGplbvBXILs4_3rBDWRk=/0x0:4500x3000/1200x800/data/photo/2019/07/01/4196213879.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Harga Naik-Turun Tajam, Perdagangan ASPI dan MFIN Disetop Sementara
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/XV7_uJ0jXSsJNSV9Zqj-i8xWe1w=/0x0:0x0/1200x800/data/photo/2025/06/03/683f2814e450d.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Pendanaan Awal Kopdes Merah Disalurkan Lewat KUR, Per Unit Dapat Rp 3 Miliar
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/qW3hEMKzlcOGmpipfEcC7JG3CI8=/589x0:5159x3046/1200x800/data/photo/2025/07/15/6875f7a68e6f7.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Bunga Pinjaman Untuk Kopdes Merah Putih 6 Persen
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/FTcGG2PuH0avMP4g1rmSQkaiekQ=/0x0:0x0/1200x800/data/photo/2025/06/03/683ebf27a2dc2.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         RS Asing Boleh Buka Cabang di RI, Menkes: Supaya Rakyat Dapat Layanan Setara Luar Negeri
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/qW3hEMKzlcOGmpipfEcC7JG3CI8=/589x0:5159x3046/1200x800/data/photo/2025/07/15/6875f7a68e6f7.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Zulhas: Kopdes Merah Putih Sudah Bisa Dibiayai Himbara dan LPDB
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/7menZUk7aUtLDHMpivDghEPuRYs=/0x156:3001x2156/1200x800/data/photo/2025/05/20/682c829c8977e.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         3,4 Juta KPM di Jateng Bakal Terima Bansos Senilai Rp 12,3 Triliun
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/WCTOm1TK7goBs5J9Rj0l4oU0CbE=/100x67:900x600/1200x800/data/photo/2024/03/15/65f3f0493df45.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Emiten Prajogo Pangestu Barito Renewables Energy (BREN) Paling Berpotensi Masuk Indeks MSCI
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/tYpzw2Wja3UIpVbGMlYDykMCuhw=/0x263:1280x1116/1200x800/data/photo/2025/05/08/681bb0c6c9b23.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Kemenkeu Pastikan Aturan Pendanaan Kopdes Merah Putih Segera Terbit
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
                        src="https://asset.kompas.com/crops/7Uflkr4V5z7ka1A2WnOXsUaxPSQ=/0x0:5000x3333/1200x800/data/photo/2025/07/08/686c9b02d2843.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                        Sri Mulyani Klaim APBN 2024 Efisien, Defisit Turun dan Inflasi Terkendali <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Menteri Keuangan Sri Mulyani Indrawati menyebut Anggaran Pendapatan dan Belanja Negara (APBN) 2024 memainkan peran penting sebagai penyangga di tengah gejolak global.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/7Py0C0zyET2wrGnLIdG3GAJlhiQ=/0x0:750x500/1200x800/data/photo/2024/07/05/6687845a5708a.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           BPS Tunda Rilis Data Kemiskinan dan Ketimpangan Semester I 2025
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/brQb3OGutcX6-Iay6gqtZm5FNn8=/0x0:879x586/1200x800/data/photo/2025/06/03/683ebd6d811fc.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Chip AI Nvidia Kembali Mengarah ke China, Tunggu Lampu Hijau AS
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/EolVwUS1G1Cbt1PwTvePP866Y5s=/103x476:967x1052/1200x800/data/photo/2025/07/15/6875e5705831a.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           MA Larang Ekspor Pasir Laut, Menteri Kelautan: Tunggu Dulu Bapak Presiden...
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/JSTViSocumnMallvXpeCpVc0APg=/0x0:0x0/1200x800/data/photo/2025/07/15/6875e5a2b39cb.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                            OJK Bakal Terbitkan Aturan Influencer Keuangan, Akui Banyak yang Bermasalah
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

          {/* Top MORE TOP STORIES Section */}
           <div className="w-full flex justify-center py-10">
          {/* agar sejajar dengan Nusaraya, gunakan lebar dan padding yang sama */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-xl font-bold text-white mb-4">MORE UPDATE NEWS</h2>
              <div className="grid grid-cols-3 gap-6">
                {/* Main Highlight */}
                <div className="col-span-2">
                  <img
                    src="https://asset.kompas.com/crops/6VPhtk3ck2YAV1fh9UtYbeEnXB0=/295x0:1105x540/1200x800/data/photo/2025/07/15/6875e53ecba2d.png"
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
                     Kapan BSU Batch 4 Cair? Ini Tanda Lolos dan Cara Cek Pencairannya
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                   Kapan BSU batch 4 cair? Pantauan Kompas.com, BSU batch 4 sebesar Rp 600.000 sudah mulai cair sejak Senin, 14 Juli 2025.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/EY1gMviXbtQ5R-MO1HHwTDh22gc=/0x0:1000x667/1200x800/data/photo/2023/10/03/651bd7f211921.jpg"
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
                          BCA dan BNP Paribas Rilis Reksadana Syariah Dollar AS
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/t6rxTybpKg8k3FPH0-oqwp0mhPw=/192x128:1728x1152/1200x800/data/photo/2025/01/03/6777b5098d67f.jpg"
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
                         Saham Perbankan Sempat Rontok, Seperti Apa Prospeknya?
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/H9NCtxfwfyp3OikGxKkwJpYislc=/1x0:2560x1706/1200x800/data/photo/2024/09/09/66dec6122d67a.jpg"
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
                         Berapa Gaji Komcad SPPI?
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/jRl9UFqd4Nyny0grgNkUl5uU7Pk=/2x0:2252x1500/1200x800/data/photo/2025/07/15/687623a9d068f.jpg"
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
                          Pelindo: Arus Peti Kemas Ekspor Impor Semester I-2025 Tumbuh 13,64 Persen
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
                        src="https://asset.kompas.com/crops/aUEt4A-3y1-D7Dt7fP788xh78B8=/0x0:0x0/1200x800/data/photo/2025/07/15/68761318b980b.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Menteri Trenggono Sebut Tarif Trump Berimbas Pada Sektor Perikanan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/oGkja1GXSoBa2GG_No1VpZPryZs=/0x0:0x0/1200x800/data/photo/2025/07/04/68677ffc46f90.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Impor Migas dari AS Berpotensi Batal Jika Tarif Trump untuk RI Tidak Turun
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/k1OxKNeeDUoZ52tOVp4F2DMzb5U=/4x54:1280x905/1200x800/data/photo/2023/02/20/63f33601c1ff2.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         IHSG Ditutup Menguat di Atas Level 7.100, BBRI, PGEO, dan MBMA "Top Gainers"
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/0rlt7VkZ1kuv0POA_0UB428YdP4=/0x0:780x520/1200x800/data/photo/2025/07/15/68760a975663f.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Mudahkan Seller Baru, Lazada Buat Program 90 Hari Pertama dengan Insentif Menarik dan Dukungan AI
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/K0h4VuQVxhQECCU2XWpad2UFbQY=/403x437:3629x2587/1200x800/data/photo/2025/07/15/68761b7f84820.jpeg"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         212 Merek Beras Oplosan Beredar, Pengawasan Lemah, Siapa Tanggung Jawab?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/-209UbmU4BMAWRv2Yb584QSV0RI=/0x0:1280x853/1200x800/data/photo/2025/07/15/6876195466e84.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Semester I-2025, KAI Gunakan 49,2 Persen Kuota BBM Subsidi untuk Layanan Penumpang dan Barang
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/aqxLS3ZnDbFy0naD_1g9b8mn9P4=/114x71:966x639/1200x800/data/photo/2025/03/18/67d9029809110.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Pabrik Tekstil Baru di Brebes Serap 8.000 Pekerja, Siap Produksi untuk H&M
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/-yVrdSrDq7cvXMK0UecjZRg59A8=/27x99:657x519/1200x800/data/photo/2025/07/14/6874ee93e531f.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Sri Mulyani Ajak DPR Anggap SBN Bukan Beban Utang Negara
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
                        src="https://asset.kompas.com/crops/oGkja1GXSoBa2GG_No1VpZPryZs=/0x0:0x0/1200x800/data/photo/2025/07/04/68677ffc46f90.jpeg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         RI Disarankan Kerja Sama Nuklir dengan Kanada Ketimbang AS, Begini Respons Wamen ESDM <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Wakil Menteri Energi dan Sumber Daya Mineral (ESDM) Yuliot Tanjung merespons usulan agar Indonesia bekerja sama dengan Kanada dan Korea Selatan untuk pengembangan nuklir.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/Fzwk9WctQlKL73d_Nijz1d3kJAo=/76x323:3301x2473/1200x800/data/photo/2025/02/26/67bee11904513.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           DHL-BCA Kolaborasi Kurangi Jejak Karbon Logistik
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/CGoWSYaLkx6AAefOFFMupXtChrw=/22x0:467x297/1200x800/data/photo/2025/07/15/6875b386c44db.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           BSU Tahap 4 2025 Kapan Cair? Ini Jadwal dan Cara Ceknya
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/m9ahIB6pdQ7ephJCA1l4xFEj5Hc=/0x0:849x566/1200x800/data/photo/2025/05/03/6815a04bbd074.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Peluang Besar di Abu Dhabi-Dubai buat Tenaga Kerja Terampil RI, 113 Perusahaan Menanti
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/A9Eo-orMSJZCTPUtgNMuSJKI9W4=/0x0:1200x800/1200x800/data/photo/2025/03/26/67e426acae4ef.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Simak Daftar Kurs Rupiah 5 Bank Besar di Indonesia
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
                    src="https://asset.kompas.com/crops/KAEcYPS_JYGMKd6nREgTUNwYXAY=/89x0:1013x617/1200x800/data/photo/2025/01/11/6781ae047f233.png"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Pelaporan Coretax Tak Semudah Bayangan, UMKM Paling Sulit Adaptasi
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/VOP0Set2yR811D2Tewd2BYPBUN4=/0x0:780x520/1200x800/data/photo/2024/11/14/67358cc324207.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Ekonomi Ditargetkan Tumbuh 8 Persen, Bisakah Sektor UMKM Jadi Pendorong?
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/4mwP_rzlPVof4FAlihjk-WNr_-0=/101x67:899x599/1200x800/data/photo/2018/11/16/22186272562.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Pengawasan TKDN Proyek Hulu Migas Bernilai Jumbo Didorong Lebih Ketat
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/Bb427z6AiqspY55wxuzTVNnOG9o=/297x367:5154x3605/1200x800/data/photo/2025/07/13/68736fb8def61.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Mulai Rp 1 Juta, Begini Cara Beli SBR014 secara Online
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