import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function TravelPage() {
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
           Travel
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/sgGJLqGyPChY8w4O_3PT7xGavz8=/0x0:780x390/1200x800/data/photo/2016/08/31/2145089mukaa780x390.jpg"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                  Jalan Utama Ambles, Butuh 4,5 Jam ke Denpasar lewat Buleleng
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
                Buntut amblesnya jalur utama Denpasar-Gilimanuk, lalu lintas kendaraan untuk sementara dialihkan ke Bali bagian utara.
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/FCzDAgNnJ8WOyiaQmRNxgmQSP-4=/147x0:2844x1798/1200x800/data/photo/2024/08/22/66c7670f849cc.jpg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                    Jalur Denpasar-Gilumanuk Amblas, Damri Dialihkan lewat Singaraja
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                 Operasional DAMRI dari Yogyakarta menuju Denpasar dan rute sebaliknya untuk sementara waktu dialihkan lewat jalur Bali bagian utara, yakni ke arah Singaraja.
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
                  src="https://asset.kompas.com/crops/-vOTwqMAOBmfDk9wqKoe_2nTxMc=/0x0:0x0/1200x800/data/photo/2025/06/20/68555770c41a3.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Rencana Transportasi Jabodetabek: MRT Tembus Tangsel, KRL Lanjut ke Karawang
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/W0gSKfM1AcEoqvHMg5fC4uwSxBs=/0x0:1800x1200/1200x800/data/photo/2025/07/07/686b2c206facc.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Mengapa Pendaki Gunung Rinjani Wajib Menginap di Sembalun?
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/nhbUHimsiLMKdSrZu07Y3Ikk0rc=/0x0:1000x667/1200x800/data/photo/2019/05/13/1656240052.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Pesawat Delay, Apa Saja Kompensasi untuk Penumpang?
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/KxhyEOpic5FPD36H1wiDUIRcuz0=/0x0:0x0/1200x800/data/photo/2025/07/15/6875fd297f1a4.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    DAMRI Luncurkan Bus Trans Sulsel, Ini Detail Rute Koridornya
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/inSdLm1RRGUwjpaioaLepdpSZfE=/144x0:916x515/1200x800/data/photo/2025/06/14/684cdcd540e06.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Usai Kecelakaan Air India, Maskapai Ramai-ramai Cek Sistem Bahan Bakar Boeing
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/TXRSdnONJfr5Wh2xsiW_crbmHy0=/0x0:2559x1706/1200x800/data/photo/2025/07/14/6874f7d606c4b.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Mau Coba Kereta Baru Stainless Steel New Generation? Ini Rute yang Bisa Dipilih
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
                    src="https://asset.kompas.com/crops/l8ON_clDUUF8FMUF7m5F2WsIfc8=/0x0:1599x1066/1200x800/data/photo/2025/07/15/6875f4a4daae6.jpeg"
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
                      Mau Kotor-kotoran atau Momen Romantis? ATV Ubud Punya Jalur Rahasia
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  Ingin menikmati sisi lain Bali yang lebih menantang sekaligus menyegarkan? Ubud punya jawabannya.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/W0gSKfM1AcEoqvHMg5fC4uwSxBs=/0x0:1800x1200/1200x800/data/photo/2025/07/07/686b2c206facc.jpg"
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
                         Aturan Baru, Wisatawan Harus Menginap di Sembalun Sebelum Mendaki Gunung Rinjani
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/KVaK6Ki4SVPzusa5rrnt5knOOkM=/0x0:0x0/1200x800/data/photo/2025/07/01/68638c4fa874b.jpg"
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
                          Resmi Beroperasi, Ini Jadwal dan Cara Beli Tiket KA Uap Baru Klinthing
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/rS43Opltrr26aliCDSW6ZGXRjeE=/0x0:750x500/1200x800/data/photo/2025/07/08/686c9674e1c19.jpg"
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
                          Ubud Masuk 10 Besar Kota Terbaik di Dunia 2025 versi Travel and Leisure, Kalahkan Granada dan Istanbul
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/XYHp-ERZ4_HEvQRBs0CViw0L-Dg=/106x0:604x332/1200x800/data/photo/2025/07/10/686fbf8972509.jpg"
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
                          Suhu Bromo Lima Derajat Celcius, Bawa Barang Ini Agar Tubuh Tetap Hangat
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
                        src="https://asset.kompas.com/crops/FJVftr-2pWBhCPbc7KTvfFW9J1Y=/630x0:4032x2268/1200x800/data/photo/2025/04/04/67ef49f65694f.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Manajemen GBK Resmi Memberhentikan Petugas yang Putar Suara Tak Senonoh
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/NNoeY-Qhd6mXGerDEu9WlqDASok=/201x0:779x385/1200x800/data/photo/2024/03/12/65f03155ed045.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          11 Perilaku Tidak Sopan Saat Liburan ke Luar Negeri, Bisa Coreng Nama Baik Bangsa
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/b_L-sSa2TENQ78F0A6iQlu5-ilQ=/0x0:0x0/1200x800/data/photo/2025/07/08/686d12d456524.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Jalan Amblas di Jalur Denpasar-Gilimanuk Ganggu Sektor Pariwisata hingga Logistik
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/faCLDTofitZOOD5JR2BLRMhI0DQ=/0x0:1920x1280/1200x800/data/photo/2023/05/26/647023d4e4b52.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Bandung Jadi Kota Termacet, Dedi Mulyadi Beberkan Upaya Mengatasinya
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/vG0pvZ-s4XqtfPFGCcR7oen2FZM=/0x0:0x0/1200x800/data/photo/2025/07/14/6874f0857e85c.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Tradisi Jembul Tulakan di Jepara yang Masih Terjaga, Terinspirasi Laku Ratu Kalinyamat
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/dtIL_p1Wf4tOPfKA2Q7H0VPVHsA=/0x177:4032x2865/1200x800/data/photo/2025/07/14/6874c0c47e7f3.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Rasakan Suasana Malam Satu Suro di Sarinah Jakarta, Melambat di Era Serba Cepat
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/P_TLtw7PSSOxZis-2gsax23P4j4=/180x120:1620x1080/1200x800/data/photo/2023/09/08/64fafd41526e6.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Atiek CB Taklukkan Puncak Rinjani di Usia 62 Tahun, Lihat Lokasi Jatuhnya Juliana Marins
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/J-7YPoCvcBar1n-AGCRSVIY1y7U=/0x64:1200x864/1200x800/data/photo/2025/07/14/6874d4a45d2cf.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Speaker GBK Putar Suara Tak Pantas, Pengelola Sebut Akibat Kelalaian Petugas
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
                        src="https://asset.kompas.com/crops/j3n3nsUT7OPkFbPhd_ybujpqv-0=/7x0:1067x707/1200x800/data/photo/2025/05/20/682c19376720b.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                        Rombongan Pendaki Berjubah Putih di Gunung Lawu Diduga Lakukan Ritual Bulan Suro <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Sebuah video yang menampilkan rombongan pendaki berpakaian putih di Gunung Lawu, Jawa Tengah, viral di media sosial.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/17hBahkTUH0A_RGvCYrmoxPhsN8=/0x1:1600x1068/1200x800/data/photo/2024/03/21/65fbfcb6a219d.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Wajah Baru KA Gumarang dan KA Tegal Bahari: Lebih Lega, Lebih Senyap
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/Dog1LYz1dO6JfCx_QMlUg6EQDPY=/0x0:677x451/1200x800/data/photo/2025/06/14/684cdcd4af0b1.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Asosiasi Pilot Tolak Laporan Kecelakaan Air India 171, Investigasi Dianggap Bias
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/m3vVX7LOPGH4vNUWgyj3qa8zxpM=/0x0:1920x1280/1200x800/data/photo/2023/02/15/63ec332b923f4.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           WNI Bisa Ajukan Visa Multientri Schengen Setelah Kunjungan Kedua ke Uni Eropa
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/PbZRraw4TpQOToDUoEKCTLCnoHE=/0x0:852x568/1200x800/data/photo/2025/07/11/68711b9fba854.jpeg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                            Bromo Mulai Dingin, Pengelola Sarankan Hindari Perjalanan Sunrise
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
                    src="https://asset.kompas.com/crops/kXSS4Od79GuX686b5tUEbcaHt64=/0x0:0x0/1200x800/data/photo/2025/07/14/68744e4172ff2.jpg"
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
                      Kereta Uap Baru Klinthing Resmi Beroperasi di Ambarawa, Serasa Kembali ke Masa Lalu
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  "Tentu ini menghadirkan pengalaman yang luar biasa karena baru pertama kali dirilis. Apalagi selain bisa naik kereta api uap, juga bisa menikmati pemandangan di sepanjang perjalanan," ujarnya.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/6Ru9PbRjft5Qpdcu23Kt7_L-bXU=/0x0:777x518/1200x800/data/photo/2025/06/13/684bac275f304.jpg"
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
                          Update Sebab Kecelakaan Air India 171, Saklar Bahan Bakar Tiba-tiba "Cut Off"
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/rJxYzRczXq_XQJm6H9ek-2TJ0-g=/0x0:740x493/1200x800/data/photo/2020/06/12/5ee3287e47e6f.jpg"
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
                         Kasus Tiket Palsu di Wisata Pantai Pangandaran, Diduga Ada Orang Dalam
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/ipQvkXzVQDdaPoNkpFUIi83V6-c=/0x0:0x0/1200x800/data/photo/2025/06/25/685b26ae5668e.jpg"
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
                         Menhut Bantah Isu Penjualan Cagar Alam Pulau Panjang di NTB
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/q7UPeKvqV4qUacvIaTBCzQh02wo=/185x1:968x523/1200x800/data/photo/2025/07/10/686f88ec4aaf6.jpg"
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
                          Tanggal 15 Juli 2025 Masuk Candi Prambanan Gratis, Khusus Ulang Tahun di Bulan Juli!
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
                        src="https://asset.kompas.com/crops/Hmkl4ULsaOMWGnnnEsLz_ODfk4M=/0x0:1280x853/1200x800/data/photo/2025/07/07/686bb9d1e574c.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Ridwan Kamil Protes Delay Super Air Jet, Ini Klarifikasi Bandara Ngurah Rai
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/jb51Dapvm7AFBSLJPwIsm5zobRM=/0x0:1000x667/1200x800/data/photo/2025/04/01/67eb435575247.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Upaya Geopark Kaldera Toba Dapatkan Lagi Green Card UNESCO
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/6dzwrVhXmL1p4R810PQwJBd1Ppo=/320x100:1599x953/1200x800/data/photo/2024/07/23/669f34c7d7c96.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         9 Jenis Pelanggaran di Operasi Patuh Polri 14-27 Juli 2025, Jangan sampai Kena Tilang!
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/DnF3hC55xJ98hgCEgpv0uKClCAo=/0x0:0x0/1200x800/data/photo/2025/07/07/686b9913c8450.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Jalur Denpasar–Gilimanuk Ambles, Kendaraan Besar Dialihkan Lewat Utara Sebulan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/v2Gfay7GksmGqipvq-sCkpPuwyQ=/262x0:3718x2304/1200x800/data/photo/2025/07/13/6873848731226.jpeg"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Camping di Pantai Menganti Kebumen, Tidur di Bawah Bintang hingga Panorama Lautan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/CpgUKPBh_l5zZJZjq4_G0rq_jLg=/403x437:3629x2587/1200x800/data/photo/2025/07/13/6873616966b40.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Refleksi Bulan Suro Mangkunegaran Solo di Tengah Ramainya Sarinah Jakarta
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Fx1UlxyEpjRdo_Y70O8fezmC8wY=/0x0:0x0/1200x800/data/photo/2025/07/13/68735ad2d4250.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Gowes di Malang Kini Jadi Aktivitas Wisata yang Gerakkan Roda Ekonomi
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/CuW91165pFnujvChsh8NwgMjKyo=/0x0:0x0/1200x800/data/photo/2025/07/04/68672beb21b55.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Pacu Jalur Masuk Festival Unggulan 2025, Menpar Janjikan Dukungan Promosi dan Fasilitas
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
                        src="https://asset.kompas.com/crops/GTaWLHL_28XyU1Rg5ejDiHXYgC4=/0x0:0x0/1200x800/data/photo/2025/07/08/686c7dbd00c5f.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         Pesan Tiket Kereta Kini Bisa 30 Menit sebelum Keberangkatan, Ini Cara Lengkapnya! <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Bukan lagi 1 jam, mulai Kamis (10/7/2025) calon penumpang Kereta Api (KA) jarak jauh bisa pesan tiket maksimal 30 menit sebelum keberangkatan.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/yv8Z8Qm_gwCm4JPncH2qi8yCsag=/0x0:0x0/1200x800/data/photo/2025/07/12/6871aed582ce7.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Usai KA Sancaka, Giliran KRL Baru Buatan Cina Dilempar Batu
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/BOAfnX25bBNvMTbxkWdUO69qQgY=/188x0:1200x675/1200x800/data/photo/2025/06/30/6862084b4b148.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Rute Menuju Obelix Sea View dari Malioboro Jogja, Berapa Jam?
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/jaYGr4mBgPHqcxx7xAIgvhCNyhU=/0x0:1013x675/1200x800/data/photo/2025/07/12/687239b2a9551.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Aquabike Championship 2025 Digelar di Jepara, Diikuti 30 Rider
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/X8vrK7QfL-EJNUrWWvXwoat3TuE=/0x0:0x0/1200x800/data/photo/2024/07/28/66a605c6c6f00.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Festival Bunga Bandungan Digelar Hari Ini, Ada Kirab 25 Mobil Hias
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
                    src="https://asset.kompas.com/crops/MS1MaiEiNyn3d1eai01_9uHKy7I=/413x0:3791x2252/1200x800/data/photo/2024/12/31/6773c2881aa5c.jpg"
                    alt="Harga Tiket Masuk 4 Destinasi Wisata Jakarta Selama Libur Lebaran 2025"
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Harga Tiket Masuk 4 Destinasi Wisata Jakarta Selama Libur Lebaran 2025
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/bYgtAEyU4VCosrvkpCPkVh_kEdk=/0x0:750x500/1200x800/data/photo/2024/07/31/66a9294b622e3.jpg"
                    alt="Destinasi Wisata Indoor di Semarang: Seru, Bersejarah, dan Instagramable"
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Destinasi Wisata Indoor di Semarang: Seru, Bersejarah, dan Instagramable
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/6KU2bS9bZyTKl2TpmlO0JLx2jls=/0x0:1200x800/1200x800/data/photo/2025/02/24/67bbd704f2abd.jpg"
                    alt="Menghindari Panas dan Hujan? Ini 11 Destinasi Wisata Indoor Terbaik di Yogyakarta dan Sekitarnya"
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Menghindari Panas dan Hujan? Ini 11 Destinasi Wisata Indoor Terbaik di Yogyakarta dan Sekitarnya
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/U6OUMGEdNUqArf9SKBTMu5Jz3jc=/0x0:749x499/1200x800/data/photo/2024/11/13/6734c15944ee9.jpg"
                    alt="25 Destinasi Wisata di Magelang: Surga Keindahan di Jawa Tengah"
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      25 Destinasi Wisata di Magelang: Surga Keindahan di Jawa Tengah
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