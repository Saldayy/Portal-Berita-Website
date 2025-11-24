import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function PropertiPage() {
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
           Properti
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/BBhiLXaahO-oQ7CW_ZDjr33QsXQ=/171x39:725x409/1200x800/data/photo/2025/07/15/68761a5f5ad0b.jpg"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                  Berapa Ukuran Toren Air yang Tepat untuk Rumah Tangga?
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
              Saat hendak membeli toren air, masyarakat mungkin pernah kebingungan tentang ukuran yang tepat digunakan di rumah.
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/0VGmDbsaVRkaE9yBcXHCsu87a7Q=/0x215:2576x1932/1200x800/data/photo/2025/07/10/686f7be123d1a.jpg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                    Rumah Flat Menteng Lebih Manusiawi Ketimbang Apartemen Jangkung
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                  Rumah flat dengan harga dibawah Rp 1 miliar di Menteng, Jakarta Pusat, tengah menjadi sorotan.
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
                  src="https://asset.kompas.com/crops/cFxt-d-jwdMb_kv6_38aOykOJy8=/0x0:0x0/1200x800/data/photo/2025/07/10/686fcbdaddb0e.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    IAI: Flat Menteng Preseden Positif Rumah Perkotaan
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/fA4J0qr0IjLrzy1M4V7rfsBREfQ=/200x0:1280x720/1200x800/data/photo/2024/11/08/672dee3883eef.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Ganti Rugi Tanah Proyek Tanggul Cisadane Belum Dibayar, Warga Mengadu ke DPR
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/ZWNe7OY4FXBs2kb1soEDpm-Kik0=/0x0:498x332/1200x800/data/photo/2019/12/18/5df9bf89b0e20.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Jakarta Barat Berpotensi Jadi Pusat Pendidikan Kelas Dunia
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/KMaptb5GbVKaK1BJOcYUgUW7oRk=/0x0:780x520/1200x800/data/photo/2025/07/15/6876127558656.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Dukungan PIK2 untuk Pendidikan, SDN Salembaran dan Tanjung Burung Kabupaten Tangerang Kini Punya Fasilitas Baru
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/rP6CPuALKbhRSYk9bkG3yU2dcm8=/178x0:1620x961/1200x800/data/photo/2024/01/04/6596157f89ddb.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Jika Utara Jakarta Disulap Jadi "Gold Coast", PDRB Bisa Naik 27 Persen
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/cBq5DWAWjl016qxCCvmC1IFte-k=/0x0:780x520/1200x800/data/photo/2023/09/25/65115a1678ed2.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Perumahan Terjangkau di Kabupaten Kampar, Mulai Rp 117 Juta Saja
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
                    src="https://asset.kompas.com/crops/NM_hn3nGt8Rk_afEknYkbb26mAc=/0x50:600x450/1200x800/data/photo/2021/07/23/60fa3b2a5741f.jpg"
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
                      Cari Rumah Subsidi di Kota Dumai? Ini Pilihannya Mulai Rp 130 Juta
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                   Kota Dumai di Riau sedang menarik perhatian dari para calon pemilik rumah.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/6vxmmd_gmx6TczcYccyhCHPxRpU=/0x0:0x0/1200x800/data/photo/2025/07/15/6875df183700d.jpg"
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
                         Istana Élysée, Rumah Bangsawan Terindah Venue Makan Malam Privat Prabowo dan Macron
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/tXNoO7YL4yJ-VevFx5H-hBnELis=/0x0:544x363/1200x800/data/photo/2025/07/15/6875cb098cf83.jpg"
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
                          Bangunan Pengaman Pantai Raha di Muna Akan Bertambah 1,6 Kilometer
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/GwfRIJxzLV6YJK_TURLXt2nueMM=/0x5:743x500/1200x800/data/photo/2025/04/22/680799d391c4d.jpg"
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
                          Tahap Pengambilan PIN SPMB Jatim 2025 Resmi Dibuka, Ini Syarat dan Jadwalnya
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Pt7iYO9KNwps402CfZfsQBueDBE=/38x0:704x444/1200x800/data/photo/2024/07/30/66a8d190e78c4.jpeg"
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
                          Anggota DPR Fraksi PKB Pertanyakan Program Rusun Pesantren Dihapus Kementerian PKP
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
                        src="https://asset.kompas.com/crops/NrO3hojOcGXWXT0pR7-yCTGZg3M=/0x1:700x468/1200x800/data/photo/2023/08/30/64eecd6ad0b85.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Menolak Terpuruk di Bisnis Ritel, Sinarmas Land Tata Ulang Mal
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/ZE8JZ6b1n_zAMfVlWBfM9MismnQ=/312x108:1608x972/1200x800/data/photo/2025/07/14/687515a3e39d6.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Penyaluran KUR Perumahan Ditargetkan Tembus Rp 130 Triliun
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/YdfssYAMC8xPNFPFwAnSmAES3ws=/102x0:1268x777/1200x800/data/photo/2024/04/03/660d57fe8e30f.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Pilihan Menarik, Rumah di Kota Pekanbaru Mulai Rp 123 Juta
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/1J1uwXSNzSK1WxQc_2nxeBn7To0=/0x226:2480x1879/1200x800/data/photo/2024/09/30/66fa1ce451ec6.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Berapa Biaya Ganti Sertifikat Tanah Lama Jadi Elektronik?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/zTJuXGkmQgxfIZYORFqcGywhkMk=/4x3:1536x1024/1200x800/data/photo/2025/07/09/686e9ff3e03d2.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Selain Jakarta, Ini Kota-kota di Indonesia yang Punya Gedung Tinggi
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/2G7FDNm6VwtNc3vd-tfJJNxQpeE=/0x0:0x0/1200x800/data/photo/2025/02/21/67b7c247c5217.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Apa Bedanya Kantah dan Kanwil BPN?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/k9vhl3rqPL3t1iSY9J7UesqlJS0=/0x80:5000x3413/1200x800/data/photo/2025/06/29/68614de843fee.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Setelah Heboh, Ara Klarifikasi Rumah 18 Meter Persegi, Baru "Test the Water"
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/XjFQLwS0Kh7b2pb_qEehGmdlBeY=/0x79:1368x763/1200x800/data/photo/2023/11/27/65640b8cd8625.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Rekomendasi Rumah Murah di Kabupaten Toba Samosir, Mulai Rp 130 Juta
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
                        src="https://asset.kompas.com/crops/cJka_1BkYmdaNTWqYIzPG-v9skc=/0x35:1653x1137/1200x800/data/photo/2025/07/15/687598c69ce16.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                        Tahun 2026 Serpong Punya Hotel Baru, Tersambung Langsung ke Mal <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Lanskap akan Serpong semakin lengkap dengan kehadiran Harris Hotel & Convention Serpong yang dijadwalkan beroperasi pada Januari 2026.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/dtrNcvTfQht6Q8WzHHharaFFfUo=/17x13:856x572/1200x800/data/photo/2023/12/02/656ae2917b44a.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Pilihan Ekonomis, Rumah di Kota Pematangsiantar Harga Mulai Rp 140 Juta
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/UmwyJZ1Zy8qHviY-GHx5tmnlWAU=/1x0:2560x1706/1200x800/data/photo/2025/07/10/686f05c6a72cd.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Nusron Bakal Tertibkan Bali dan Pulau Kecil Lain dari Cengkeraman WNA
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/ekMnADPH-Jova4PeM2kWmepxSEw=/0x0:0x0/1200x800/data/photo/2025/07/02/686537523bdb9.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Resmi Naik, Berikut Tarif Baru Tol Waru-Juanda
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/zoZI1fIwa7P7CRpHjOFG_CilNDk=/0x94:1500x844/1200x800/data/photo/2023/11/27/65640b8c71c60.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                            Tersedia Rumah Subsidi di Kota Gunungsitoli, Harga Rp 150 Jutaan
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
                    src="https://asset.kompas.com/crops/lXYlCExw1mnTOZnmRoJ3hBDoIVA=/0x0:750x500/1200x800/data/photo/2023/10/23/6535cbc601db8.jpeg"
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
                      Pilihan Menarik Rumah Subsidi di Lhokseumawe, Harga Mulai Rp 120 Juta
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  Kota Lhokseumawe di Aceh sedang menarik perhatian para calon pemilik rumah.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/07YOaBMfFJH35MI6PzTQZa3pJGM=/219x0:933x476/1200x800/data/photo/2025/06/21/685632f5aa7d2.png"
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
                          Ada PGW, ASG, Astra, Mori, Ini Pemilik 10 Gedung Tertinggi Indonesia
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/_8cGulGNXJk_6Ze4jEaH5wjduPE=/0x0:1599x1066/1200x800/data/photo/2025/07/13/6873b33507b13.jpg"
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
                         Mengedepankan Konektivitas, Cluster Allurea Asthara Skyfront City Ludes Terjual dan Langsung Buka Penjualan Tahap Kedua
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/0D-8PJKc_5cZcGgFvnKpCFKkPaQ=/195x0:1545x900/1200x800/data/photo/2024/03/20/65fa4faeb1502.jpeg"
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
                         Mulai dari Rp 151 Juta, Cek Rumah Murah di Subulussalam
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/2WdEN8YaWDqtMKfh6xEOY6u6tpw=/1x0:1600x1066/1200x800/data/photo/2025/07/01/6863745ebdb71.jpg"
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
                          Lokasi seperti Apa yang Cocok untuk Bangun Rumah?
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
                        src="https://asset.kompas.com/crops/UFfQDS6FnfVUMecJGkRUgo_9Jo8=/0x83:864x659/1200x800/data/photo/2019/06/29/1960809979.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Pemerintah Bakal Sikat 225 Hektar Kawasan Kumuh, Siapkan Rp 660 Miliar
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/MSlwp3Tne-fLUt5LDkiXAVh56wI=/107x100:1000x695/1200x800/data/photo/2021/09/04/613360483fa51.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Revolusi Desain Outdoor, Pergola Ubah Halaman Jadi Ruang Estetis
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/SQpgLawjndpKOtXpgWoKF6iYQxE=/0x155:1920x1435/1200x800/data/photo/2025/06/27/685e4e4066a0e.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Perhatikan Hal Ini Sebelum Renovasi Rumah
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/E1KKNMDU2Wm9o4J1moEDcI-crW0=/0x0:1000x667/1200x800/data/photo/2023/03/05/6404416546f2b.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Pergola Bisa Sulap Halaman Kosong Rumah Anda Jadi Resor Pribadi
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/S7_KiFs4KTwq84Lrq7US7XF-Gxc=/128x138:1152x820/1200x800/data/photo/2025/07/13/68734db99ac97.jpg"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Ada Pemeliharaan Tol Jagorawi, Atur Waktu Perjalanan Anda
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/03sVr12Mrh26z1bqtqWaE6MBt0Y=/0x19:871x600/1200x800/data/photo/2022/04/19/625e54a846fc0.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Beda Tapi Serupa, Desain Scandinasian dan Japandi yang Memikat Pasar
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/fVKZtrDttIlCxcRm6qdfzbDDY-Y=/0x160:1920x1440/1200x800/data/photo/2022/03/08/622703fcc2673.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Ini Alasan Utama Ratusan Hektar Mal di Jabodetabek Kosong Melompong
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/BZ8BcWD4EDCpFxm6h8ifCsNqi1M=/0x0:1000x667/1200x800/data/photo/2023/08/03/64cb722720189.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Bukan Sekadar Kamar, Ini Kos Impian Gen Z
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
                        src="https://asset.kompas.com/crops/0h5g9mMZn2YIQmugn3D4gHMnwjk=/0x0:1599x1066/1200x800/data/photo/2025/04/06/67f27dd46ed6a.jpeg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         Hari Terakhir Diskon Tarif di 12 Ruas Tol Strategis, Ini Syaratnya<br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Diskon ini hanya berlaku apabila pengguna jalan memenuhi sejumlah syarat, yakni melakukan transaksi dengan saldo kartu uang elektronik yang mencukupi, serta data asal dan golongan kendaraan dapat terbaca oleh sistem.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/UN8SLmiYhhYqb_y1T_EQnp2QJQc=/173x0:1352x786/1200x800/data/photo/2025/07/12/687275499fb71.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Mengintip Teknologi Belanda yang Lindungi PIK 2 dari Banjir Jakarta
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/D3hR6gJ1J-eNnQcgA2ivyEGpC10=/0x29:1000x696/1200x800/data/photo/2023/05/16/6463334ac9a6b.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Menguak Rumah Idaman Gen Z: Kompak, Canggih, dan Ramah Lingkungan
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/gldR1MJXoR2syKHxIjrBVCk5ElU=/0x11:4000x2677/1200x800/data/photo/2025/07/12/687290771e7b1.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Bongkar Mitos AC agar Awet, Dingin Optimal, dan Tagihan Listrik Aman
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/LzGSKqCjYu2JjLYb77jV3tqYp4o=/0x0:1426x950/1200x800/data/photo/2025/06/09/68466cd26b08b.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Kalahkan Amerika, China Penguasa Tanpa Tanding, di Mana Indonesia?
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
                    src="https://asset.kompas.com/crops/a51uydFzNOe6HG-i8wto8CeGF-k=/9x0:886x585/1200x800/data/photo/2025/07/12/687279c791974.png"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Masjid Nurul Yaqin: Bangkit dari Bencana, Berpeluang Raih Penghargaan Dunia
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/Hi2S84VAFkQkxxnNG8tS6ChwmaQ=/0x0:750x500/1200x800/data/photo/2024/10/27/671d84f5cec0f.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Terkuak, Ratusan Hektar Mal di Jabodetabek Kosong, Apa yang Terjadi?
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/qFFWeO8O_cFt10VbudqCzjSG8EE=/0x0:780x520/1200x800/data/photo/2024/10/05/67011c84f1bdd.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Periode Booking Hotel di Bali Makin Pendek, Pertanda Apa?
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/iYe-gffwpcKww5ldSlANHzZ6M9A=/305x0:2825x1680/1200x800/data/photo/2025/07/10/686f645432ffa.png"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Menjulang di Langit Jakarta, Ini 10 Gedung Tertinggi Indonesia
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