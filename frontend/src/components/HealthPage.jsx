import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function HealthPage() {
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
           Health
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/bgFtrh-XGWy7ZcOMcct1OrIE6GY=/1x0:2000x1333/1200x800/data/photo/2025/05/08/681c8b1bb5aca.jpg"
                alt="Foden main headline"
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                  TBC Bisa Serang Otak dan Organ Vital, Vaksin BCG Tak Cukup Lindungi Dewasa
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
                Tuberkulosis (TBC) masih menjadi ancaman serius di Indonesia, tak hanya menyerang paru-paru, tapi juga bisa merusak otak dan organ tubuh lain.
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/oO_QcKdK7KXLPh_oItwmNGH2wsY=/1x0:2000x1333/1200x800/data/photo/2025/05/12/6821abd5aaeb6.jpg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                    BCG Tak Lagi Cukup, Vaksin TBC Baru Disiapkan untuk Hadang Ancaman TBC Dewasa
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                  Meski vaksin BCG sudah diberikan sejak bayi untuk mencegah tuberkulosis (TBC), ternyata perlindungan itu tidak cukup untuk melindungi orang dewasa dari infeksi aktif TBC.
                </div>
                <div className="text-[#5ef015] text-[14px] mb-1">
                  <span className="text-xs text-gray-500">31 Mei 2025</span>
                </div>
              </div>
            </div>

            {/* Side small news right */}
            <div
              className="col-span-2 grid grid-cols-2 gap-5"
              style={{ rowGap: "0px" }} // Semakin kecil, semakin "naik"
            >
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/3MuWfmRXMx_pTWJpnEBdN1Rlq1M=/1x0:2000x1333/1200x800/data/photo/2025/06/29/6860c3d246176.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                  Ibu Hamil dan Lansia, Ini Kelompok yang Rentan Alami Komplikasi akibat DBD
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/7s5ROUtGAZ0cWjo5ipgp7I9nHmc=/0x0:1000x667/1200x800/data/photo/2022/10/18/634da2ee6fbb5.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Virus DBD Hanya Ditularkan Nyamuk, Tapi Risiko Kematian Meningkat Jika Salah Deteksi
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/wiwbqYYN2sYH07vNz-dDSjNpLR4=/0x0:5184x3456/1200x800/data/photo/2024/12/24/676ac96fb45f5.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Kopi: Serum Awet Muda di Cangkir
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/QECDWRX_vYEiursL1J3qzyLsQGI=/0x584:5760x3464/1200x800/data/photo/2025/06/07/6843cab52050c.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Tak Perlu Olahraga Berat, Aktivitas Fisik Kecil pun Bisa Jaga Kesehatan
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/qt67uwOsaKaJpajBtiXfzsK6uog=/1x0:2000x1333/1200x800/data/photo/2025/04/05/67f0f555450f2.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Waspadai Kanker Kolorektal di Usia Muda, Pakar Sebut Gaya Hidup Tidak Sehat Sebagai Pemicu
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/5lNRnhTerZ2Fn_iiRX0u7Wfsomc=/0x0:980x653/1200x800/data/photo/2019/07/11/1934086321.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Jessie J Alami Kanker Payudara dan Jalani Mastektomi, Kenali Apa Ini...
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
                    src="https://asset.kompas.com/crops/JH5znJTen5PCSE0WF8FF71TOyC0=/0x0:1914x1276/1200x800/data/photo/2022/06/22/62b2811a455ed.jpg"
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
                      Pakar IPB Sebut Ini Kriteria Target Gigitan Nyamuk
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  Pernahkah kamu berada di sebuah ruangan dan merasa heran karena nyamuk hanya menggigit orang tertentu, sementara yang lain dibiarkan begitu saja?
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/XZmxdbnDUnrtJRPsQ0FuZ202PMc=/97x65:1000x667/1200x800/data/photo/2023/05/15/6461f163f3bad.jpg"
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
                         Apakah Tidur Siang Baik untuk Kesehatan? Ini Kata Studi…
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/hWPrZWL1XarbbMFDT0TpK_vMJr0=/43x0:643x400/1200x800/data/photo/2025/06/28/685f5c04b0162.jpg"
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
                          Pakar IPB Peringatkan Risiko Kanker dari Penggunaan Kertas Bekas untuk Ikan Pindang
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/fdRd4cvzJadWYcO9s23rH98JZns=/0x2:1000x669/1200x800/data/photo/2021/10/02/6158163576f61.jpg"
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
                          Miliuner India Sunjay Kapur Meninggal Usai Diduga Menelan Lebah
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/VhhWpIoANEIizC64KLMM9KlPRZ0=/0x0:549x275/1200x800/data/photo/2025/06/27/685e81364b629.jpg"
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
                          Kisah Sukses Pria 102 Tahun Berhasil Lawan Kanker dan Tetap Bugar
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
                        src="https://asset.kompas.com/crops/sTx2IIcFmmPTiDCVOfw_sx2XvtI=/0x5:543x367/1200x800/data/photo/2025/06/27/685e7992e879b.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Ibu Mita The Virgin Meninggal karena Sakit Apa? Ini Penjelasannya
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/_Pd0cUv_E34JizPl0yNk4Nw8WwU=/2x1:740x493/1200x800/data/photo/2025/05/24/68314334527c1.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Libur Sekolah, Psikolog Ingatkan Orangtua Batasi Gawai dan Ajak Anak Aktivitas Bermakna
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/uKOoLPLgjFoDBWe2ofe-F-PcEBw=/0x37:1000x704/1200x800/data/photo/2024/02/23/65d84c3b6f48b.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Tren Jalan Kaki 6-6-6 Dorong Gaya Hidup Sehat, Efektif Turunkan Risiko Penyakit Jantung
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/wrFUvgnYjKHX99VzwB3S1OSRW6k=/89x37:1224x794/1200x800/data/photo/2025/04/02/67ed463a76cad.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         3 Bulan Lebih Terisolasi dari Bantuan Medis, Warga Gaza Akhirnya Dapat Bantuan WHO
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/irYV0th0emdu7RNjMPpnHG1Oruc=/2x0:1000x665/1200x800/data/photo/2022/10/21/63525026ade75.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Cukup Jalan Cepat atau Berkebun, Ini Cara Efektif Tangkal Dampak Duduk Seharian
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/8CTYMqLjg5PeSQAFQCdR7lL6VRw=/0x0:1000x667/1200x800/data/photo/2022/05/16/6281f18c22eee.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Bahaya Kanker Pankreas Mengintai Tanpa Gejala, Waspadai Tanda Ini di Toilet
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/irYV0th0emdu7RNjMPpnHG1Oruc=/2x0:1000x665/1200x800/data/photo/2022/10/21/63525026ade75.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Cukup Jalan Cepat atau Berkebun, Ini Cara Efektif Tangkal Dampak Duduk Seharian
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/a5dlGPJOUF3UWlDkUeCsHmXXmD8=/505x263:5497x3591/1200x800/data/photo/2025/06/24/685aa466550b1.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Studi: Tidur Siang Terlalu Lama Bisa Tingkatkan Risiko Kematian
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
                        src="https://asset.kompas.com/crops/c87WotDXkD5FVXCxcnf3hZp5kxs=/61x41:551x367/1200x800/data/photo/2023/11/01/65425b5b4fb95.jpeg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                       Manfaat Kunyit Menurut Studi Baru, Bisa Turunkan Kolesterol dan Tensi <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                      Melansir Eating Well pada Selasa (24/6/2025), rempah berwarna emas yang selama ini dikenal karena manfaat antiinflamasi, kini menunjukkan potensi lebih besar dalam dunia medis.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/_WnyZ_OnCNgAqo3hNacjfIIzEbs=/0x0:1999x1333/1200x800/data/photo/2025/04/09/67f6678787260.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Kemdiktisaintek Tegaskan Komitmen Tangani Mahasiswa Retaker UKMPPD Secara Adil dan Akuntabel
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/QzHv6grDBjFuvFUuUVrzDayofLk=/35x0:564x353/1200x800/data/photo/2025/06/23/6858fdd06f043.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Studi Ungkap Risiko Psikologis jika Jam Malam Anak di Surabaya Diterapkan Secara Kaku
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/Lxk1fj9NyAcFxqxrZSNgW5Xw-CY=/0x0:1000x667/1200x800/data/photo/2022/07/05/62c334bf4e015.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Toxic Masculinity: Ketika Pria Tidak Bercerita, tapi Banyak di Antaranya Alami Gangguan Jiwa
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/kyG9BOD4Lc1V1ivf_onFEToVnOY=/0x537:3995x3201/1200x800/data/photo/2022/02/06/61ff778232cd1.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                           Dari Adik Hrithik Roshan: Junk Food Bisa Picu Penyakit Perlemakan Hati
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
                    src="https://asset.kompas.com/crops/vgcUf53eNLQbC_lWdw0LZHq_YqQ=/19x257:469x557/1200x800/data/photo/2025/06/30/6861e6e524daf.jpg"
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
                      Wanita Usia 100 Tahun Selamat dari Kanker Payudara dengan Lumpektomi, Apa Itu?
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  Seorang wanita yang bernama Layne Horwich sukses lawan kanker payudara dengan melakukan lumpektomi, tanpa memerlukan kemoterapi dan radiasi lanjutan.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/9cXj7DCz7iWR90A430_T7x9R1hk=/0x16:5922x3964/1200x800/data/photo/2025/06/03/683e9e113a253.jpg"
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
                          Setiap 25 Menit Perempuan Indonesia Meninggal karena Kanker Serviks, Ketahui Ini Gejalanya…
                           </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/IIm7vNouCmVFDLzp19ijp-Ic7P0=/0x0:740x493/1200x800/data/photo/2024/11/04/672873da5cc6f.jpg"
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
                         Studi: Gangguan Penglihatan Bisa Prediksi Risiko Demensia 12 Tahun Sebelum Diagnosis
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/y9LqdU0uno_Gns3ewU6U2ichgl8=/195x43:687x371/1200x800/data/photo/2025/06/30/6861b946f38b8.jpg"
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
                        Kisah Wanita yang Didiagnosis Kanker Payudara di Usia 100 Tahun
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/w22gFVcmW8omJSi3lT1pSw-0WaU=/0x0:791x527/1200x800/data/photo/2023/08/24/64e6e12a83546.png"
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
                          Racun Kalajengking Amazon Bisa Hancurkan Sel Kanker Payudara? Ini Penjelasan Ilmiahnya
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
                        src="https://asset.kompas.com/crops/UCFYkjne7hojEMtA6EtiwUACoaA=/0x12:983x668/1200x800/data/photo/2025/06/25/685bc1c5c0cd2.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Bobby Sherman Meninggal Dunia karena Kanker Ginjal, Waspadai Gejala Ringan yang Kerap Diabaikan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/w-UKYeJWIdBbNTDM3BXNGRItQNI=/118x235:1061x863/1200x800/data/photo/2025/06/25/685b4ac14c5bc.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          John Tarkpor Meninggal di Usia 38 Tahun karena Flu, Ini Bahaya Nyata Influenza
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/ced7a6IedAI1s9zXvq_oWJldxVo=/0x0:500x333/1200x800/data/photo/2025/05/24/683157675d23b.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Kasus Hepatitis A di Eropa Meningkat Tajam, Otoritas Kesehatan Peringatkan Ancaman Serius
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/pG3auFzMD_xPEYknKMXuPz5TVPU=/1x0:2000x1333/1200x800/data/photo/2025/06/03/683e85d9476b9.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Dokter: Pap Smear Tahunan dan Vaksin HPV Wajib untuk Cegah Kanker Serviks
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/t87YBspc1wuUhYhwfX4NbAv-YQg=/32x39:585x408/1200x800/data/photo/2023/02/18/63f0bd6c1de18.jpeg"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Kisah Sukses Adik Bintang Bollywood Hrithik Roshan Lawan Perlemakan Hati
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/x8UC2LZSM045CKYvjwmf_jDTQe4=/0x0:2000x1333/1200x800/data/photo/2025/06/24/685a561fe5b3e.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Gejala Demensia Bisa Muncul di Usia Muda, Ini Tanda-tanda yang Sering Diabaikan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/uSE0WOqmsK4eupL0ctm-D_5kpRc=/0x6:5822x3887/1200x800/data/photo/2025/02/04/67a195084682a.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Studi Ungkap Hanya 27 Persen Burnout Disebabkan oleh Tekanan Kerja
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/X7PAmyANCI5b9Xdu0hVfxG803UI=/0x0:5750x3833/1200x800/data/photo/2022/06/24/62b5010d89fbe.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Hari Bidan Nasional: Mengenal Perjuangan dan Peran Bidan dalam Menjaga Kesehatan Ibu dan Anak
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
                        src="https://asset.kompas.com/crops/6lsX-AkEMD8W8Jv88CYgFOCPiOg=/20x39:742x520/1200x800/data/photo/2025/06/05/68415b18a73b0.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         Ini Tanggapan Dirut BPJS Kesehatan Soal 7,3 Juta Peserta PBI JKN Dinonaktifkan <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                        Direktur Utama (Dirut) BPJS Kesehatan Ali Ghufron Mukti menanggapi sebanyak 7,3 juta peserta Penerima Bantuan Iuran (PBI) Jaminan Kesehatan Nasional (JKN) dinonaktifkan.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/4nEN2wYMTnsOfgS78meE5DGGPy0=/0x0:740x493/1200x800/data/photo/2024/09/17/66e8b9aa1a6b6.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Kenali Tanda Burnout yang Sering Dianggap Sekadar Lelah
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/22S8Zox1ayl9XKi1SWf2d_AHKG0=/0x134:800x668/1200x800/data/photo/2022/05/17/628385982a55b.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Kasus Hipertensi dan Obesitas Ditemukan Tinggi di Kalangan Anak Sekolah India
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/ByESfTwqI52uojNYnoT3wid7KcU=/0x0:5184x3456/1200x800/data/photo/2024/11/17/6739cda1294d3.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Nyeri Dada Tak Kunjung Reda Meski Sudah Berobat, Bisa Jadi Angina Refrakter
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/IKrz3f_g_-LPICzhezaG6k0Vtcw=/33x71:1205x852/1200x800/data/photo/2025/01/24/6793191236e84.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Hipertensi Disebut Silent Killer, Ketahui Ini Macam Komplikasinya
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
 
            
          <div className="w-full flex justify-center py-10">
            {/* Tambahkan style agar paddingLeft sama dengan MORE TOP STORIES */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-2xl font-bold mb-6 text-white">MORE TO EXPLORE</h2>
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <img
                    src="https://asset.kompas.com/crops/-_Or47ESaw1_xVx_ocejvXNvi6k=/2x0:1000x665/1200x800/data/photo/2022/08/30/630dc5bf6d6cc.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Nyeri Dada Kronis Bisa Jadi Angina Refrakter, Ini Gejalanya
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/kKe0VV13p8O3GhKUcU9vYYouZUw=/0x1:1000x668/1200x800/data/photo/2024/04/02/660bce0f0e6d1.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Nyeri Dada Berulang Bisa Jadi Tanda Gangguan Jantung, Ini Penjelasannya
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/29LnoLRNDGaF3aVcNJJiANChdE4=/159x699:1428x1546/1200x800/data/photo/2025/01/07/677cd9d65ec5b.png"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Apa Pentingnya Penderita ISK Konsumsi Antibiotik Sesuai Resep Dokter?
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/asFQ4HERbAwvljl4-wCPLfpiMA8=/0x28:1000x695/1200x800/data/photo/2022/10/25/63574db4352fe.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Jangan Anggap Lelah Biasa, Ini Bedanya dengan Burnout yang Mengubah Otak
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