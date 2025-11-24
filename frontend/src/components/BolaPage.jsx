import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function BolaPage() {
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
           Bola
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/XsCd77br4QZmq7rDQ8uuOfFyG5w=/0x678:3024x2694/1200x800/data/photo/2025/06/09/6846591a91a13.jpeg"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                  Demi Merah Putih, Kisah Perjuangan Anggota Garuda Japan di Negeri Sakura
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
                Ketika cinta pada Tanah Air menyatu dengan semangat merantau, lahirlah sosok seperti Tomi Setiawan, salah satu pengurus Garuda Japan, yang merupakan komunitas suporter timnas Indonesia yang berbasis di Jepang.
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/IFRmRDX6RCfO5MksTd9OAwVKomE=/0x0:4392x2928/1200x800/data/photo/2024/11/15/6737677968921.jpeg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                   Jelang Jepang Vs Indonesia, Moriyasu Puji Skuad Garuda yang Solid
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                Pelatih timnas Jepang, Hajime Moriyasu, memberikan peringatan serius kepada anak-anak asuhnya jelang laga kontra Timnas Indonesia dalam pertandingan terakhir Grup C putaran ketiga Kualifikasi Piala Dunia 2026 zona Asia.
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
                  src="https://asset.kompas.com/crops/308e_5WKLyq2MMkriYi3SEBIdCw=/0x0:3677x2451/1200x800/data/photo/2025/06/05/6841b37099cd8.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Jurnalis Jepang Cermati Kekuatan Timnas Indonesia, Lihat Potensi Samurai Biru Kalah
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/CPz8RZpDojB9fmvuHjaTi_lGDU4=/0x0:1024x683/1200x800/data/photo/2025/06/09/6846331778c70.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Air Mata Cristiano Ronaldo Usai Bawa Portugal Juara UEFA Nations League
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/LxrjuZcCX16kNjH_9ahyzgSgRDo=/0x0:3693x2462/1200x800/data/photo/2025/06/06/68424404acea0.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Jelang Jepang Vs Indonesia, Rizky Ridho Alami Keluhan Hamstring
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/r5oFPoBSbFbKWh9OXc_2GQFg3Bk=/573x275:3895x2489/1200x800/data/photo/2025/06/05/6841b37120574.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Jepang vs Indonesia: Laga Terakhir Krusial untuk Belajar, Bukan Menang
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/OPyIIKTNZeCemY1EhoEg7M37bnw=/214x108:1402x900/1200x800/data/photo/2025/06/09/6846b52b3a2e7.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Apresiasi Patrick Kluivert bagi Joey Pelupessy, Pemain Serba Bisa
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/CAdk_zM3nKer5ZQxw-BzbtviCCg=/0x0:3621x2414/1200x800/data/photo/2024/11/16/67382fe2b0063.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Indonesia Vs Jepang, Karakter Samurai Biru yang Bikin Kluivert dan Pelupessy Waspada
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
            </div>
          </div>

          {/* Top MORE TOP STORIES Section */}
          <div className="w-full flex justify-center py-10">
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-xl font-bold text-white mb-4">MORE TOP STORIES</h2>
              <div className="grid grid-cols-3 gap-6">
                {/* Main Highlight */}
                <div className="col-span-2">
                  <img
                    src="https://asset.kompas.com/crops/xPWAgDvApXUS7JTusR8dhZWyWvc=/0x0:2664x1776/1200x800/data/photo/2025/06/10/6847564f9f68f.jpg"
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
                      Timnas Italia Menang 2-0 Atas Moldova di Laga Terakhir Spalletti
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  Pelatih Timnas Italia Luciano Spalletti mempersembahkan kemenangan 2-0 atas Timnas Moldova pada laga terakhirnya menukangi Gli Azzurri dalam lanjutan Kualifikasi Piala Dunia 2026 zona Eropa.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/5ivx-Nk6vBMoRv_eSJf6utBUAPQ=/0x0:4152x2768/1200x800/data/photo/2025/06/05/68419c10e255f.jpeg"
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
                         Thom Haye Ungkap Rahasia Sukses Pemain Liga 1 Tampil Apik Lawan China
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/CgikyokapuFkpxLNoowoewP5xpE=/0x0:4033x2689/1200x800/data/photo/2024/09/23/66f144ecad3d4.jpeg"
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
                          Ryan Kurnia Keluar, Eksodus Pemain Persib Usai Juara Berlanjut
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/estCRqm4CpyZTfB7fnpDNn5TcPY=/0x0:3693x2462/1200x800/data/photo/2025/06/06/6842cbc2d2d31.jpeg"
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
                        Aksi Beckham Putra, Jawara Lokal yang Membius GBK
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/nQ-vjQwcVEWRKqp6WZ7-3zJKJt8=/1x0:1024x682/1200x800/data/photo/2025/04/05/67f05bc985292.jpg"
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
                          Akhiri Spekulasi, Cristiano Ronaldo Pastikan Bertahan di Al Nassr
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
                        src="https://asset.kompas.com/crops/1bPx2gygiseBhvDrYy_0ypzL2gg=/0x3:1024x686/1200x800/data/photo/2025/05/26/683496e088b55.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Rombak Skuad, Xabi Alonso Siap Coret Tiga Bintang Real Madrid
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/8xAa62sPqrg5VEVnAZra1HQWMu0=/178x0:1528x900/1200x800/data/photo/2025/06/10/6847557e11ad3.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Manchester City Resmi Rekrut Rayan At-Nouri dari Wolves
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/jHyX5IjODIenbG5WQd3691dh5fo=/139x0:866x485/1200x800/data/photo/2025/06/09/68465d91013a8.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Pesan Cristiano Ronaldo untuk Lamine Yamal Usai Portugal Juara UEFA Nations League
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/CPz8RZpDojB9fmvuHjaTi_lGDU4=/0x0:1024x683/1200x800/data/photo/2025/06/09/6846331778c70.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Air Mata Cristiano Ronaldo Usai Bawa Portugal Juara UEFA Nations League
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/R_pT1FRY8COVlQIV6o6vIVEQzeU=/167x0:883x477/1200x800/data/photo/2024/06/30/6680698f69370.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Luciano Spalletti Dipecat Timnas Italia, FIGC Terus Rayu Ranieri
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/UFmuVpYR4L7suBaFTiTsySN1-NI=/0x0:1023x682/1200x800/data/photo/2025/06/09/68460be1b0172.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Cristiano Ronaldo 40 Tahun, Terus Jadi Teror bagi Timnas Spanyol
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/bGuOGDzHm8Kf4QFXBZEYGgZwmCY=/250x0:983x488/1200x800/data/photo/2025/06/08/6845b76cca3c3.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Skor Jerman Vs Perancis: Les Bleus Raih Tempat Ketiga, Mbappe Cetak 50 Gol
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Mp1YCWM5DCzyojhBylWM3YUuAck=/0x0:4896x3264/1200x800/data/photo/2025/03/26/67e31414638dd.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Maarten Paes Terpesona Lagu "Rumah Kita" di Stadion GBK, Diputar Terus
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
                        src="https://asset.kompas.com/crops/o2_XCF04sghYu7sJCIG9nIXdTb0=/0x0:734x490/1200x800/data/photo/2024/11/08/672d362d66ee0.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                       Al Hilal Siap Dapatkan Victor Osimhen Setelah Penuhi Permintaan Napoli <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Tim Liga Arab Saudi, Al-Hilal, kini tengah menunggu persetujuan terakhir dari striker milik Napoli, Victor Osimhen, setelah sepakat untuk membayar seluruh klausul pelepasan dalam kontrak pemain Nigeria tersebut dengan Partenopei.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/DQcdfula14b0QBMehsKgE5fErXc=/0x0:3693x2462/1200x800/data/photo/2025/06/08/6845a96173c65.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Edo Febriansah Hengkang, Persib Sudah Ditinggal 9 Pemain
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/aEPIe1bP3hVQqV-DLAqHNo4O1Gg=/0x0:3693x2462/1200x800/data/photo/2025/06/07/6844217857bb3.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                            Sun Jihai Marah dengan Cara Timnas China Kalah dari Timnas Indonesia
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/5T2dzZLAtcRGfroiUDFBKMGvHz0=/0x87:1874x1336/1200x800/data/photo/2025/06/08/6844f8227f1d2.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Inter Milan Resmi Rekrut Luis Henrique, Usai Dibabat PSG Asuhan Luis Enrique
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/t8l6GtOa7oVgKHFDHlDxcatA2Ls=/0x47:919x660/1200x800/data/photo/2025/06/07/68438d542880c.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                            Cristian Chivu Pelatih Sempurna untuk Inter, Inzaghi Buang Dua Gelar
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
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-xl font-bold text-white mb-4">MORE UPDATE NEWS</h2>
              <div className="grid grid-cols-3 gap-6">
                {/* Main Highlight */}
                <div className="col-span-2">
                  <img
                    src="https://asset.kompas.com/crops/l7WyUiMw2MDPEU0oMrGptEgjuvA=/0x11:682x466/1200x800/data/photo/2024/06/30/66813be9f1584.jpg"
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
                      Spalletti Siap Mundur dari Kursi Pelatih Timnas Italia
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                   Berita yang beredar di Italia menyatakan bahwa pelatih timnas Italia, Luciano Spalletti, telah memutuskan untuk mengundurkan diri dari jabatannya setelah kekalahan telak 0-3 dari Norwegia dalam kualifikasi Piala Dunia.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Fxpj2T44d7M7sEE1qbLwZP4nkFc=/0x25:828x577/1200x800/data/photo/2025/06/08/68459777ab913.jpeg"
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
                          Momen Hangat Pemain Timnas Indonesia dan Kemegahan Osaka Castle
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/ORuF7WQ8IwT2YSDrk2QCd1E8Z64=/0x0:800x533/1200x800/data/photo/2025/06/08/68459b79644ba.jpeg"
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
                         Jepang Vs Indonesia, Ujar Keisuke Honda Soal Laga di Osaka
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/jR-10ygbHWp3qhGFCZUOcwOm4Ng=/0x106:718x585/1200x800/data/photo/2025/05/25/6831fc4a7d67b.jpg"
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
                        Alasan Luka Modric Pilih AC Milan Setelah Hengkang dari Real Madrid
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/2UQP0oOwsqjqibnvgfjosoCB5qc=/0x194:512x536/1200x800/data/photo/2024/05/23/664f0d59bef15.jpeg"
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
                          Gian Piero Gasperini Resmi Jadi Pelatih Roma Hingga 2028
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
                        src="https://asset.kompas.com/crops/lRh2qUJ4__mGH8DezydsehVTA6s=/0x106:1440x1066/1200x800/data/photo/2025/02/19/67b54d6b74a94.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Cristian Chivu Resmi Jadi Pelatih Baru Inter Milan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/dylkK9yH9tTKlxOA95Q8oyNdgcU=/1x0:1024x682/1200x800/data/photo/2025/05/04/6816a1ab2c27c.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Como Tolak Pendekatan Inter, Cesc Fabregas ke Nerazzurri Cuma Fantasi
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/OMbL7hRMG3jHGYmkzgKzPXO5Yqw=/1x0:1024x682/1200x800/data/photo/2025/03/03/67c4e1fbc658e.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Cesc Fabregas Kagum dengan Proyek Ambisius Como, Hapus Rumor ke Inter
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Pvgug7_lUcELRATJyMHWEZD1Y7M=/153x0:814x440/1200x800/data/photo/2025/05/22/682f36ef7a27d.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Inter Milan Incar Rasmus Hojlund dari Manchester United
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/NH1zeA021cglFCP2VaRHXmnkX4s=/1x0:1024x682/1200x800/data/photo/2025/02/24/67bb5d179820d.jpg"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Tinggalkan Real Madrid, Luka Modric Dilirik AC Milan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/5eOWcaQ4hxU3TfDM9wMlR9NztJg=/0x43:682x498/1200x800/data/photo/2025/06/01/683b639c20626.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Simone Inzaghi Tinggalkan Inter Milan, 3 Hari Usai Dibabat PSG 0-5
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/gKsMq6y3aDGWqgUxjf2RiiyKqjE=/0x103:682x558/1200x800/data/photo/2024/12/01/674b54f6c6c85.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Morata Ungkap Masalah Komunikasi AC Milan, Harapan Tinggi buat Allegri
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/RhZWXisjQUWFEatMqjX-i5R0TgA=/0x0:682x455/1200x800/data/photo/2025/05/05/6817e6a32a91a.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Juventus Gagal Dapatkan Conte, Igor Tudor Siap Bertahan Jadi Pelatih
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
                        src="https://asset.kompas.com/crops/nPX2gNwMoKU-_rrqdGIJD2qFU-4=/89x2:802x478/1200x800/data/photo/2025/05/31/683ad9d897399.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         Liga Champions Harus Jadi "Rumah" AC Milan, Allegri Tidak Minta Bonus <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                        Menurut laporan terbaru, Massimiliano Allegri tidak meminta adanya klausul bonus dalam kontraknya jika Milan berhasil lolos ke Liga Champions musim depan.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/P7AfrXPAqDKIMmMRRRL2vW1d06M=/224x0:943x479/1200x800/data/photo/2025/03/16/67d5ca8f19a3e.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Manchester City Siap Bayar Rp1,3 Triliun untuk Tijjani Reijnders
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/G8D2zbQMvlRAsoRpTA588Fd0wlA=/0x177:2189x1636/1200x800/data/photo/2025/05/27/6835aa6bb34db.jpg"
                          alt="Asnawi Mangkualam Berpeluang Jadi Starter Timnas Indonesia Lawan China"
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Asnawi Mangkualam Berpeluang Jadi Starter Timnas Indonesia Lawan China
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/q88z3FMdwKwyNPr9GTDC7aSIrn8=/97x0:833x490/1200x800/data/photo/2025/02/19/67b52042e25c3.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Milan Persilahkan Theo Hernandez Cari Klub Baru Setelah Permintaan Gaji Tidak Realistis
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/AY0qjO-jWN0OwEfyjzlQxjEAPXI=/0x0:643x429/1200x800/data/photo/2025/06/05/6840df53d638c.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Chelsea Resmikan Transfer Liam Delap dari Ipswich Town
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
                    src="https://asset.kompas.com/crops/oNq4t10jHnI1WKj9I0jRc54-Gk0=/226x0:946x480/1200x800/data/photo/2025/06/04/683f8436688f5.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Resmi, Kiper Cadangan Liverpool Caoimhin Kelleher ke Brentford
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/oP-g_Pr7SagmmuyDwcJ7d7pqZQU=/34x0:1024x660/1200x800/data/photo/2025/02/17/67b261d0065a3.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Alasan Bruno Fernandes Menolak Tawaran Raksasa dari Liga Arab Saudi
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/8Fq4w5pqB7MEDSVKhJIlCNrLID4=/31x0:752x481/1200x800/data/photo/2024/10/13/670ae7a262051.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Alasan Penundaan Transfer Martin Zubimendi ke Arsenal
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/1zcLW-vHfZwKVWcZN9FLDQT2XYQ=/1x0:1024x682/1200x800/data/photo/2025/06/03/683e285b8bd4e.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Profil Bryan Mbeumo: Penyerang Dinamis Brentford yang Jadi Incaran MU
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