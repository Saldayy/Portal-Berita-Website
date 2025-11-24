import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function EdukasiPage() {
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
           Edukasi
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/Q88tf_YQcfHMQY3gKBDghbnH7Og=/0x47:1024x730/1200x800/data/photo/2025/07/03/6866808975157.jpg"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                  Apa Saja 7 Kebiasaan Anak Indonesia Hebat yang Diluncurkan Menteri Pendidikan?
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
               Menteri Pendidikan Dasar dan Menengah (Mendikdasmen) menekankan, program 7 Kebiasaan Anak Indonesia Hebat harus ditanamkan 4 pusat pendidikan, bukan hanya di sekolah saja.
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/mxSuQM69o26znE3VRHbNF3Ka1QE=/205x478:1843x1570/1200x800/data/photo/2025/04/08/67f4cdfa19488.jpg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                    Pendaftaran Sekolah Kedinasan 2025 Masih Buka, IPDN dan STAN Terfavorit
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                 Pendaftaran sekolah kedinasan 2025 kini memasuki hari keempat belas dan masih dibuka.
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
                  src="https://asset.kompas.com/crops/bnORs5QI_L0G8rhId6Bnt7eAdo4=/0x0:0x0/1200x800/data/photo/2025/07/15/68761962e9d99.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Ikatan Pendidik: 1.000 Guru P1 PPPK Tahun 2021 Belum Dapat Penempatan
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/UazD-dU93GngRTpT7ilXvkUQLwQ=/0x0:1278x852/1200x800/data/photo/2025/07/02/6864fb5110383.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Nilai Sosial Hingga Magis Pacu Jalur:Tradisi Riau yang Mendunia
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/u96YGj7YBBvYSQnEDd1DLWF4Fik=/0x0:1200x800/1200x800/data/photo/2024/06/11/6667e66f9a1bb.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    139 Sekolah Swasta di Jateng Gratiskan Biaya untuk Siswa Miskin, Ini Cara Daftarnya
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/tYZ43ESn0jwm3sb136zGmIq8LAg=/0x12:983x667/1200x800/data/photo/2021/09/07/61376d3a4d18f.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Catat! Hujan Meteor Delta Aquarid Akan Terjadi Juli 2025
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/UZ5hs8VMWN0HXb06W1H2MlGtABc=/0x31:3334x2254/1200x800/data/photo/2025/07/07/686b83f7f0db7.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Mengenal BRICS: Arti dan Potensi bagi Indonesia?
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/afybQFTGyAEdyPqlN0Se-TUsOxI=/0x0:0x0/1200x800/data/photo/2025/01/06/677b7b2b2ad13.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Banyak Anak Belum Dapat Hak Pendidikan, Mendikdasmen Sebut Program Satu Desa Satu TK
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
                    src="https://asset.kompas.com/crops/Z7Ft6qCiY80gdeSPoexHzt0uj5M=/0x0:0x0/1200x800/data/photo/2024/11/26/674588b1852c6.jpg"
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
                      Cerita Guru Rahayu, Mengajar Anak Berkebutuhan Khusus dengan Segala Keterbatasan
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  Bekerja sebagai guru adalah pekerjaan yang tidak mudah untuk dijalani dan penuh dengan tantangan yang harus dihadapi. Inilah yang dihadapi oleh Rahayu Sulistyani saat mengajar di sekolah inklusi di SD Bosowa Bina Insani, Bogor.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/fnJgqTpFD4wuLgUDIBcH73s4fNM=/15x0:1230x810/1200x800/data/photo/2024/09/19/66ebd0ad86143.png"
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
                         Kisah Rafa Kusuma, Dalang Cilik Down Syndrome Berbakat Asal Yogyakarta
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/gO432gevZqZWI3GrYDU1oLXRAg8=/0x39:1748x1204/1200x800/data/photo/2025/01/17/678a07737dd53.png"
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
                          Hasil Seleksi Administrasi Beasiswa PDDI 2025 Diumumkan, Ini Cara Ceknya
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/gDo2SOkBh7IfPo-pRhlDf26EwwA=/148x0:1123x650/1200x800/data/photo/2025/07/07/686b631adcdda.jpg"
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
                          Beasiswa DAAD 2025 Masih Buka, Kuliah S2-S3 ke Jerman Tanpa Batas Usia
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/cG36JkGGcl_Utvon5gIM8yhhbrs=/0x43:700x393/1200x800/data/photo/2025/07/14/6874b1234c179.jpg"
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
                          Ada Tes Literasi-Numerasi di MPLS 2025, Mendikdasmen: Sifatnya Sederhana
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
                        src="https://asset.kompas.com/crops/I3-Mmxduta5jgaDwuTJJ3OvFBbY=/0x0:0x0/1200x800/data/photo/2025/07/14/68745ce559222.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Akses Jalan ke Sekolah Sengaja Ditutup Warga, Ini Kata Kemendikdasmen
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Bks5f5WA1Rq2BPF-qORf07UEkEo=/29x18:1093x727/1200x800/data/photo/2025/06/25/685b628b49f86.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Benarkah UI Jadi Kampus dengan Pendaftar Terbanyak di SNBT 2025?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/uKi4etVQpDOHAxLdRoPnvmIuHcE=/88x190:4032x2819/1200x800/data/photo/2025/07/15/68763778435c5.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Wisuda UT Wilayah II 2025, Mendorong Pendidikan Tinggi Jarak Jauh dan Digitalisasi
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/AzqG_uD6NzuNYEPkw-PhhU-H-YU=/51x0:1032x654/1200x800/data/photo/2025/06/30/68623c500e960.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Pengumuman Penmaba UNJ 2025, Cek Rincian Uang Pangkal Semua Jurusan S1
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/QzJrzkucrOqds1TzqiSZ2VXCLmg=/0x0:594x396/1200x800/data/photo/2025/06/27/685e399215c00.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Profil Irwan Mussry Suami Maia Estianty, Tak Lulus Kuliah tetapi Jadi CEO Distributor Jam Tangan Mewah
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/37Li33BV-i1yY3pSYBstOKs4h-Y=/25x0:835x540/1200x800/data/photo/2025/07/14/687409393dd0f.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Kampus Swasta Paling Berprestasi 2025, Cek Biayanya Kuliahnya
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/PfPd6tiSBVBQPVCAwZ7INvV1Kfk=/265x364:1650x1288/1200x800/data/photo/2025/07/15/68760a5f5da5d.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Cerita Riko, Driver Ojol yang Diterima di IPB University lewat Jalur Talenta
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/6binsPHf1NmjIxIBdZsdeTtCf7A=/1x0:2000x1333/1200x800/data/photo/2025/07/11/68711a601cfac.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          6 PTN yang Masih Buka Jalur Mandiri 2025 sampai Juli: Unnes, UM, UNJ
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
                        src="https://asset.kompas.com/crops/lriyn0cA5X_IdOvJzM4KMr6L5v8=/3x19:1307x888/1200x800/data/photo/2025/07/15/6875f42659b30.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                        Profil Politeknik Paling Berprestasi se-Indonesia, Pendaftaran Masih Buka<br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                      Politeknik Elektronika Negeri Surabaya (PENS) meraih predikat politeknik paling berprestasi versi Pusat Prestasi Nasional (Puspresnas).
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/bDfop7aM2DEW3HSxJOQ4a_GBNRI=/35x0:671x424/1200x800/data/photo/2025/07/13/68731dcf498d9.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Pengumuman OSN 2025 SMA, Cek Nama Peserta yang Lolos ke Provinsi
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/vR0Ogx0KErk4fgeNWK9mvmpvf64=/327x0:2487x1440/1200x800/data/photo/2025/07/15/6875ef1b8b6a0.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Rayakan 75 Tahun Kardinal Suharyo, Atma Jaya Luncurkan Buku "Litani Sahaja"
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/sK7ImDVJxQcph2_iYAuN5V3S35w=/159x699:1428x1546/750x500/data/photo/2025/06/15/684e1cae5c1b2.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Cek 11 SMA Paling Berprestasi di Jakarta Versi Puspresnas
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/4BbBFYJfiGaOwodnqLuCLrDEpR8=/0x0:934x623/1200x800/data/photo/2020/06/20/5eede16f9b02b.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                            Cerita dari Sejumlah Sekolah yang Tak Dapat Murid Baru, MPLS Tetap Digelar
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
                    src="https://asset.kompas.com/crops/H68Pfv8AAfVl6LUj-ILoPQM6r00=/0x0:864x576/1200x800/data/photo/2025/07/14/6874bffea16cf.jpeg"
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
                      Profil SMA Trensains, Sekolah Paling Berprestasi 2025 di Indonesia Versi Puspresnas
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  SMA Trensains Muhammadiyah Sragen menduduki peringkat pertama sekolah paling berprestasi jenjang SMA se-Indonesia dengan perolehan medali sebanyak 1105.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/gO432gevZqZWI3GrYDU1oLXRAg8=/0x39:1748x1204/1200x800/data/photo/2025/01/17/678a07737dd53.png"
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
                          Hasil Seleksi Administrasi Beasiswa PDDI 2025 Diumumkan, Ini Cara Ceknya
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/YAptI2XJ5BQWwu2IFtxt4JpkcPs=/0x0:0x0/1200x800/data/photo/2025/07/14/687529a0b088b.jpg"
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
                         Cerita Orangtua Antar Anak Masuk Sekolah Rakyat: Bersyukur Meski Berat Melepas
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/BEl8TLCf0qlGtKz_YNLzBGVCJSo=/0x0:0x0/1200x800/data/photo/2025/07/14/6874e92f94703.jpg"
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
                         Sekolah yang Hanya Dapat 1 Murid Tetap Laksanakan MPLS 2025
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Ut1s7C0d7bdx2aNsjUrGrhBKjCw=/0x439:737x931/1200x800/data/photo/2025/07/14/68750074ce053.jpg"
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
                          Antar Anak Hari Pertama Masuk Sekolah 2025, Nawaruci Telat Masuk Kerja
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
                        src="https://asset.kompas.com/crops/7sfu6cjm4IqJrdlotfwavzeHAyg=/92x463:1954x1704/1200x800/data/photo/2025/01/10/6780c68a11f19.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Tukin Dosen ASN Mulai Dicairkan untuk 31.066 Orang, Cek Besarannya
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/OQl9NSmt4EJpp1SKPl13jS_G9Z0=/0x6:996x670/1200x800/data/photo/2024/02/20/65d4a7c49efeb.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Siswa SMA/SMK di Sulbar Wajib Baca 20 Buku, Syarat Lulus dari Gubernur
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/TIs7da4jEJ47VJRvCJLiMuTU2o0=/0x0:0x0/1200x800/data/photo/2025/07/14/68748d4272326.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Gerakan Ayah Antar Anak di Hari Pertama Sekolah Dibuat Agar "Fatherless" Berkurang
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/SNg6UwrsHpGoRT2RM8weLZL9J1U=/0x0:0x0/1200x800/data/photo/2025/07/14/68749f4592a6c.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Sekolah Rakyat di Kabupaten Bogor Resmi Buka, 100 Siswa Tinggal di Asrama
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/QYAtA38jdVIiRD5KDU6XshsR4vc=/484x0:3979x2330/1200x800/data/photo/2025/07/14/6874b6023c9d9.jpeg"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Kipin Classroom Dorong Pemerataan Pembelajaran Digital Berbasis Chromebook untuk Daerah 3T
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/QFjfm1GShT3a7co3uZThGi8Ac28=/0x0:0x0/1200x800/data/photo/2025/07/14/68748c6a5cbca.jpg"
                        alt="a"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Wamendikdasmen Larang Ada Tugas Merepotkan Orangtua Murid di MPLS 2025
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/kneevYLFhu0Ew5Jlk9y3V-JX5dE=/188x0:1200x675/1200x800/data/photo/2025/07/14/687472f50f333.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Mengapa Orangtua Harus Antar Anak saat MPLS? Ini Kata Mendikdasmen
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/sISIJzKaIqpgzMtikGrXZkLKhhE=/0x0:0x0/1200x800/data/photo/2025/07/14/68747fd0ac9b1.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Sekolah Rakyat Mulai Aktif Hari Ini, Siswa Dapat Banyak Fasilitas, Apa Saja?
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
                        src="https://asset.kompas.com/crops/SzzmUCcmYrEYb4FMxbICfKfkyTg=/54x0:921x578/1200x800/data/photo/2025/07/14/68749c792e11e.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         SMA Ini Peringkat Satu Sekolah Paling Berprestasi 2025 Versi Puspresnas<br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       SMA Trensains Muhammadiyah Sragen mengumumkan keberhasilannya meraih peringkat satu sekolah menengah atas dengan prestasi terbanyak berdasarkan Pusat Prestasi Nasional (Puspresnas).
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/pXC_PIXCyg3LlkAPRkQtMToSSKA=/194x0:1634x960/1200x800/data/photo/2024/11/21/673f2918b16ba.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Penerima Bansos Terjerat Judol, Pakar UGM Sebut Negara Gagal Lindungi Rakyat
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/GhqU8NUejQLxGm64bx5klGg6F1k=/0x0:0x0/1200x800/data/photo/2025/07/14/687494ccf0e30.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Siswa Sekolah Rakyat Masuk Hari Ini: Dapat Laptop, Menginap di Asrama
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/QFjfm1GShT3a7co3uZThGi8Ac28=/0x0:0x0/1200x800/data/photo/2025/07/14/68748c6a5cbca.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Lirik Lagu Jingle MPLS 2025, Dibuat Langsung oleh Mendikdasmen
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/PRntavawdxMh6v6b-mHTBAlh9JE=/0x0:1200x800/1200x800/data/photo/2025/04/04/67ef90df37f86.jpeg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              UM Undip 2025 Gelombang 2 Dibuka, Daftar Pakai Nilai UTBK SNBT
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
                    src="https://asset.kompas.com/crops/Wq7ju796q0_PZGAfrtd08hF2Kwg=/205x478:1843x1570/1200x800/data/photo/2025/07/14/68748ae4cd217.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Kisah Huda, Ayah yang Rela Tidak Masuk Kerja demi Antar Anak Hari Pertama Sekolah
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/gDo2SOkBh7IfPo-pRhlDf26EwwA=/148x0:1123x650/1200x800/data/photo/2025/07/07/686b631adcdda.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Beasiswa DAAD 2025 Masih Buka, Kuliah S2-S3 ke Jerman Tanpa Batas Usia
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/p97TpirVWPxN5Q6S9OH0TcMi09Q=/0x58:1600x1125/1200x800/data/photo/2023/07/16/64b35b4885c78.jpeg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     10 Contoh Yel-yel untuk MPLS 2025, Guru dan Siswa Bisa Coba
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/Hq-Agw1WGwdtWolyap727HsXaVU=/0x0:0x0/1200x800/data/photo/2025/07/13/68737c40c2cdd.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Perjuangan Irene, Siswi Sekolah Rakyat di Pulau Timor Bantu Mama Jual Tenun dan Gorengan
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