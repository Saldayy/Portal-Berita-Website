import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function OtomotifPage() {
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
           Otomotif
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/HDahdcC_koPTIWhm5FEieZkTYi0=/0x0:4920x3280/1200x800/data/photo/2025/05/21/682df4e788075.jpg"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                 Mengapa Mobil Listrik di AS Turun, Sementara Indonesia Justru Naik?
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
              Masyarakat AS dinilai masih belum sepenuhnya siap beralih ke kendaraan listrik berbasis baterai atau battery electric vehicle (BEV).
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/Y9qSH6HI1tpMqf_tQGfYNYnVPC0=/0x0:1280x853/1200x800/data/photo/2025/03/23/67df64241c0a9.jpg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                   Harga Mobil Listrik Juni 2025, MG4 EV dan Chery J6 Naik
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                Terpantau pada Juni 2025, PT MG Motor Indonesia dan PT Chery Sales Indonesia menaikkan harga untuk salah satu mobil listrik andalannya, yakni MG4 EV dan Chery J6.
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
                  src="https://asset.kompas.com/crops/o0HvTGdau59_PQz4SjZVUecml3M=/187x101:931x597/1200x800/data/photo/2025/06/08/6845b7914e9e4.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Diskon Tarif Tol Berakhir Hari Ini Pukul 24.00 WIB, Cek Rinciannya
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/w6TLSMP3qebOzhqvWKRE3KReDN4=/0x0:0x0/1200x800/data/photo/2025/05/31/683a77f719e9e.jpeg"
                  alt=" Targetkan Surabaya Bebas Premanisme dan Jukir Liar"
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Targetkan Surabaya Bebas Premanisme dan Jukir Liar, Eri Minta Orang Tua Lebih Perhatikan Anak
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/N2MPL7wxehuK0KFeRX0pvuearGs=/0x291:1280x1144/1200x800/data/photo/2025/05/28/68373b5e04d1a.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Adu Harga Mobil Hybrid Juni 2025, Ada Tiga Pendatang Baru
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/HTm_z-bo2iZ05MGtbvYtRmmjOHs=/86x640:6651x5016/1200x800/data/photo/2025/02/25/67bde40e388c7.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Mengenal Peran Road Captain, Sweeper, dan Marshal Saat Touring Motor
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/rt6LNXfxyhME5rjXGklbCZFqftc=/798x0:5862x3376/1200x800/data/photo/2025/06/09/68469c33f3f2b.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Volkswagen Selenggarakan Penyerahan Perdana ID. Buzz untuk Konsumen di Surabaya
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/TvPglFSuFsSbMPNXiUIFIVt61hw=/0x47:1280x901/1200x800/data/photo/2024/05/21/664c626897adf.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Total 6.134 Kendaraan Terdeteksi Langgar Dimensi dan Muatan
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
                    src="https://asset.kompas.com/crops/MMOcieOoLkY3B-ZWmsFCWlWEGOE=/0x272:3243x2434/1200x800/data/photo/2025/04/23/6808605ff2f9d.jpeg"
                    alt="Mobil listrik terbaru"
                    className="w-full h-auto object-cover mb-4"
                  />
                  <a
                    href="#"
                    tabIndex={-1}
                    className="group w-fit"
                    style={{ textDecoration: "none", cursor: "pointer" }}
                  >
                    <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:underline transition-all duration-150">
                      Penjualan Mobil Listrik Nasional Tembus Rekor Baru di 2025
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                    Industri otomotif Indonesia mencatat penjualan mobil listrik tertinggi sepanjang sejarah, dipicu inovasi teknologi dan insentif pemerintah.
                  </p>
                  <span className="text-xs text-gray-500">9 Juni 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/AiPIjlVyQv0gVwcilnKHUafY2Lo=/0x230:4032x2918/750x500/data/photo/2025/05/17/682788a6b3d53.jpg"
                        alt="Royal Enfield Otomotif"
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                          Test Ride Royal Enfield Classic 350: Motor Retro dengan Teknologi Modern
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">8 Juni 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/2MhyNP0YqmwKfyovUYHIMLc5qFA=/129x0:1101x648/1200x800/data/photo/2025/06/09/6846b1f3ed0b9.jpg"
                        alt="Yamaha Freego Otomotif"
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                          Yamaha Freego 2025 Resmi Meluncur, Fitur Lebih Lengkap untuk Harian
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">8 Juni 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/M6lTFalWXik9LOMrya7tRnI-UdE=/0x575:1440x1535/1200x800/data/photo/2025/05/10/681ef00a9d895.jpg"
                        alt="MotoGP Otomotif"
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                        Klasemen MotoGP 2025, Mobil Matik CVT di Tanjakan
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">7 Juni 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/t7inhK9aq_7hX8eeHQZTHeRUCjk=/0x0:4534x3023/1200x800/data/photo/2024/12/12/675ada6e782fe.jpg"
                        alt="Lelang Mobil Otomotif"
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                          Tips Lelang Mobil Bekas: Cara Dapat Kendaraan Berkualitas Harga Miring
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">7 Juni 2025</span>
                    </div>
                  </div>
                </div>

                {/* Middle MORE STORIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-4 gap-6">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/45NRN_9IXOFkwfJ230qsSKjV7Ko=/0x0:0x0/1200x800/data/photo/2025/05/27/6835a301c37cb.jpg"
                        alt="ODOL Otomotif"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Polri Tertibkan Truk ODOL, Komitmen Keselamatan Jalan Raya
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">6 Juni 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/R3ZKWR81dt78-YQymPlAjxhLB8o=/0x0:0x0/1200x800/data/photo/2025/04/07/67f34b85095b3.jpeg"
                        alt="Jalan One Way"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Uji Coba One Way di Bekasi: Pengendara Diminta Tertib
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">6 Juni 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/X5mwZ9Om_7GS_TCKZ-EeZzZHRII=/0x0:3060x2040/1200x800/data/photo/2025/06/01/683c28b310548.jpeg"
                        alt="Komunitas Otomotif"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Komunitas Otomotif Gelar Touring Nusantara 2025
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">5 Juni 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/U-M0uiDt_NrkGs9RXsNCskoy18Y=/0x16:1046x714/1200x800/data/photo/2025/02/22/67b9051382ed8.jpg"
                        alt="Aksesoris Otomotif"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Tren Aksesoris Otomotif 2025: Kustomisasi dan Keamanan Makin Diminati
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">5 Juni 2025</span>
                    </div>
                  </div>
                </div>

                {/* Bottom MORE STORIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-3 gap-6">
                    {/* Main news left */}
                    <div className="col-span-1 row-span-2">
                      <img
                        src="https://static.promediateknologi.id/crop/0x0:0x0/0x0/webp/photo/p2/58/2025/02/13/Screenshot_20250213_211120_Drive-1694434533.jpg"
                        alt="Event Otomotif Nasional"
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                          Event Otomotif Nasional 2025 Hadirkan Mobil Konsep Masa Depan
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                        Inovasi terbaru dari pabrikan Indonesia dan internasional ramaikan event otomotif terbesar tahun ini.
                      </p>
                      <span className="text-xs text-gray-500">4 Juni 2025</span>
                    </div>
                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://bisik.b-cdn.net/1744537425520-0348dff499342377.webp?blur=0"
                          alt="Balapan Otomotif"
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Balapan Nasional: Pembalap Muda Indonesia Unjuk Gigi di Sirkuit Mandalika
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">4 Juni 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://astradigitaldigiroomuat.blob.core.windows.net/storage-uat-001/35.%20Simulasi%20Kredit%20dan%20Cicilan%20Toyota%20Veloz%202023%201.jpg"
                          alt="Simulasi Kredit Otomotif"
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Simulasi Kredit Mobil: Pilihan Paket dan Syarat Pengajuan 2025
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">3 Juni 2025</span>
                      </div>
                    </div>
                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://momotor.id/news/wp-content/uploads/2024/09/harga-motor-yamaha-r15m-model-2025.jpg"
                          alt="Review Motor Otomotif"
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Review Motor Sport 2025: Performa dan Fitur Semakin Mumpuni
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">3 Juni 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/WpLMkUC9tvM7cg0fIGhS_YuFzys=/69x0:1414x897/1200x800/data/photo/2019/06/17/3005019326.jpg"
                            alt="Teknologi Otomotif"
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Teknologi Hiburan Canggih Kini Hadir di Mobil Keluarga
                            </h4>
                          </HeadingLink>
                          <span className="text-xs text-gray-500">2 Juni 2025</span>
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
                    src="https://asset.kompas.com/crops/YZf7sJjD4uhF2QLGutd4vBeRSQM=/162x347:1234x1062/1200x800/data/photo/2025/02/25/67bcdd37d62a1.jpeg"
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
                      Ini Komponen Mobil yang Perlu Dicek Setiap Bulan
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                   Sebagian besar kota di Kalimantan Timur menunjukkan kualitas udara yang baik, dengan AQI di bawah 50, yang menandakan bahwa kualitas udara tidak berdampak buruk pada kesehatan manusia.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/WpTAlrvmWf2xwzwORGnliJOWahA=/0x0:767x511/1200x800/data/photo/2024/11/16/6737d3c3b6bca.png"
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
                         Harga Stabil Honda Jazz Bekas: Apa Rahasianya?
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/NvmmCmO-eor1AXxmDeqlOFPW1ag=/0x0:780x520/1200x800/data/photo/2024/07/25/66a250316ca6e.jpg"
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
                         Kendala Penjualan Mobil Listrik Bekas di Indonesia
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/7ieOPcpkQcNDVqiN8x6zIjFTKAA=/0x408:1080x1128/1200x800/data/photo/2025/02/28/67c1081c22ba2.jpg"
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
                         Pengalaman Buruk Penumpang Bus: Kecoa dan Kurangnya Respon
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/NWbq9F_97wAqlDZ7D6T5sRE3sTQ=/0x0:1000x667/1200x800/data/photo/2025/03/18/67d92b9152966.jpg"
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
                          Kelebihan Produksi, Geely Stop Bangun Pabrik Baru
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
                        src="https://asset.kompas.com/crops/2R7Kdz_ID7h0BYqIo2ygkQL1aFE=/0x213:4032x2901/1200x800/data/photo/2025/06/03/683e874f7f77f.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Jajal Tipis Mobil Listrik Polytron G3+
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/JFvRhVUuu39bz41WfiJDVVfEQMk=/82x0:1468x924/1200x800/data/photo/2025/06/10/684726b746add.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Gambar Paten Skuter Listrik Baru TVS, Lebih Murah dari iQube
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/phxtdQ9IBXVlB94i774px2uZQb4=/523x186:2870x1751/1200x800/data/photo/2025/06/09/6846eb7827701.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Inovasi Terbaru: HR-V e:HEV Hybrid Resmi Diluncurkan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/OOPqoR99qD2FwLBFcEpc_Q_QRuA=/0x0:2559x1706/1200x800/data/photo/2025/05/01/68135f56f2aa9.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Bukan Cuma Fronx, Suzuki Siap Sematkan ADAS ke Model Lain
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/tMFYWdL6Y8UtZHcgPutLvi9zRAM=/0x19:696x483/1200x800/data/photo/2024/09/20/66ec9df16e9c5.jpeg"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Honda Beat Karbu Jadi Primadona Baru, Harga Bekas Tembus Rp 8 Juta
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/fyjTp7Vof2NN3vVwX_-3bChZyAY=/0x15:3914x2624/1200x800/data/photo/2025/05/19/682a96b82c394.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Kebiasaan yang Bikin CVT Mobil Cepat Rusak
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/m1l4zbfkZNQDFIHUG6QKTdpymS4=/331x130:1264x753/1200x800/data/photo/2024/12/04/675002fe37e29.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Kontribusi Chery Indonesia dalam Penjualan Global 1 Juta Unit
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/YZeq89NRG_BQbZjooqRpWQ5vtTk=/0x0:4160x2773/1200x800/data/photo/2025/06/09/684670e1991d5.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         DFSK Super Cab dan SERES 3 Raih Penghargaan di IIMS Surabaya 2024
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
                        src="https://asset.kompas.com/crops/eIzAV6isYScOZyPvJRPfDBd246I=/0x0:998x665/1200x800/data/photo/2025/04/24/680a22a654ea9.jpg"
                        alt="Apa Itu Hipoglikemia? Kenali Penyebab Gula Darah Rendah Menurut Ahli"
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         Biaya dan Cara Pesan Stiker RFID untuk Akses Bayar Tol Otomatis<br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                        Pemilik kendaraan bisa memesan stiker Radio Frequency Identification (RFID) untuk akses pembayaran tol otomatis secara mandiri, melalui aplikasi dengan lebih mudah dan cepat.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/tTjoxauFuiVU0cWqBHyR5PDZmOE=/25x0:1105x720/1200x800/data/photo/2024/08/28/66ced2a35109e.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Kesalahan Umum Saat Menyalip Motor di Jalan Raya
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/JgHiOQGoDCZMGXA7Wr84KLCENRw=/1268x401:3544x1919/1200x800/data/photo/2025/04/21/680620a156cbd.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Program Pemutihan Pajak Kendaraan yang Berakhir Bulan Ini
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/Nxd-nUieIauUSx3l5BzegBSanxk=/0x0:693x462/1200x800/data/photo/2024/10/05/6700d003ae888.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Tips Mengecek Nomor Rangka dan Mesin agar Tak Tertipu Motor Curian
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/KWbsUGD-JB45bXmU5If5L1EWW9Y=/84x0:894x540/1200x800/data/photo/2025/06/07/6843a64160a1b.png"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Honda Civic Type R Edisi Terakhir Meluncur di Eropa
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
 
            {/* More To Explore Section */}
          <div className="w-full flex justify-center py-10">
            {/* Tambahkan style agar paddingLeft sama dengan MORE TOP STORIES */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-2xl font-bold mb-6 text-white">MORE TO EXPLORE</h2>
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <img
                    src="https://asset.kompas.com/crops/8DS-4UcXNvVvq8SAuaxYcs7udbw=/0x0:2903x1935/1200x800/data/photo/2025/06/07/6843ad11cb266.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                    Diskon Mobil Listrik dan Hybrid per Juni 2025
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/mmncVtdEL-kCfUG3MzP6UxExw6A=/7x393:4091x3116/1200x800/data/photo/2025/06/06/68430740d3ba5.jpeg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                    Diskon Tarif Tol Dongkrak Lonjakan Kendaraan ke Trans-Jawa
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/7AHHbdR2A1XKCRaMF8-p4S32qdg=/142x0:1154x675/1200x800/data/photo/2025/02/10/67a9b3e0e2cf1.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Simak Jadwal dan Lokasi Pelayanan SIM Keliling di Jakarta Hari Ini
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/LVQNt4z98rHde9YF2-pw0yoShNI=/261x205:1541x1058/1200x800/data/photo/2024/03/01/65e156a29ea98.jpeg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Pagi Ini Pelayanan Samsat di Jawa Tengah Tetap Buka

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